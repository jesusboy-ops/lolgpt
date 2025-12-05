import { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, Trash2, Menu, X } from 'lucide-react';
import VoicePlayer from './VoicePlayer';
import Button from '../../components/Button';
import Loader from '../../components/Loader';
import { transcribeAudio, generateSpeech } from '../../api/openai';
import { saveToStore, getAllFromStore, deleteFromStore } from '../../utils/storage';

const VoiceModule = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [textToSpeak, setTextToSpeak] = useState('');
  const [loading, setLoading] = useState(false);
  const [recordings, setRecordings] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  useEffect(() => {
    loadRecordings();
  }, []);

  const loadRecordings = async () => {
    const allRecordings = await getAllFromStore('voices');
    setRecordings(allRecordings.reverse());
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);

        // Transcribe
        setLoading(true);
        try {
          const text = await transcribeAudio(blob);
          setTranscription(text);

          // Save recording
          await saveToStore('voices', {
            audioUrl: url,
            transcription: text,
            type: 'recording',
          });
          loadRecordings();
        } catch (error) {
          console.error('Transcription error:', error);
        } finally {
          setLoading(false);
        }

        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Could not access microphone');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleTextToSpeech = async () => {
    if (!textToSpeak.trim()) return;

    setLoading(true);
    try {
      // Try OpenAI TTS first
      const audioBlob = await generateSpeech(textToSpeak);
      
      if (audioBlob) {
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);

        await saveToStore('voices', {
          audioUrl: url,
          text: textToSpeak,
          type: 'tts',
        });
        loadRecordings();
      } else {
        // Fallback to Web Speech API
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        window.speechSynthesis.speak(utterance);
      }
    } catch (error) {
      console.error('TTS error:', error);
      // Fallback to Web Speech API
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      window.speechSynthesis.speak(utterance);
    } finally {
      setLoading(false);
    }
  };

  const deleteRecording = async (id) => {
    if (confirm('Delete this recording?')) {
      await deleteFromStore('voices', id);
      loadRecordings();
    }
  };

  return (
    <div className="flex h-full gap-4 relative">
      {/* Mobile History Toggle */}
      <button
        onClick={() => setShowHistory(!showHistory)}
        className="lg:hidden fixed bottom-20 right-4 z-20 w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center"
      >
        {showHistory ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Recordings Sidebar */}
      <div className={`
        ${showHistory ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:relative
        fixed inset-y-0 left-0 z-10
        w-64 bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 overflow-y-auto
        transition-transform duration-300 ease-in-out
      `}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">Recordings</h3>
          <button
            onClick={() => setShowHistory(false)}
            className="lg:hidden p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-2">
          {recordings.map((recording) => (
            <div
              key={recording.id}
              className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg group"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                    {recording.type === 'recording' ? 'Recording' : 'TTS'}
                  </p>
                  <p className="text-sm line-clamp-2">
                    {recording.transcription || recording.text}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {new Date(recording.timestamp).toLocaleDateString()}
                  </p>
                </div>
                <button
                  onClick={() => deleteRecording(recording.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Overlay for mobile */}
      {showHistory && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-0"
          onClick={() => setShowHistory(false)}
        />
      )}

      {/* Main Voice Area */}
      <div className="flex-1 bg-white dark:bg-gray-800 rounded-lg p-4 md:p-6 border border-gray-200 dark:border-gray-700 overflow-y-auto">
        <h2 className="text-xl md:text-2xl font-bold mb-6">Voice AI</h2>

        {/* Speech to Text */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Speech to Text</h3>
          <div className="flex flex-col items-center gap-4">
            <button
              onClick={isRecording ? stopRecording : startRecording}
              className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                isRecording
                  ? 'bg-red-600 hover:bg-red-700 animate-pulse'
                  : 'bg-blue-600 hover:bg-blue-700'
              } text-white shadow-lg`}
            >
              {isRecording ? <MicOff className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
            </button>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {isRecording ? 'Recording... Click to stop' : 'Click to start recording'}
            </p>
          </div>

          {loading && (
            <div className="mt-4">
              <Loader text="Transcribing..." />
            </div>
          )}

          {transcription && (
            <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h4 className="font-semibold mb-2">Transcription:</h4>
              <p className="text-gray-700 dark:text-gray-300">{transcription}</p>
            </div>
          )}
        </div>

        {/* Text to Speech */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Text to Speech</h3>
          <div className="flex flex-col sm:flex-row gap-2 mb-4">
            <input
              type="text"
              value={textToSpeak}
              onChange={(e) => setTextToSpeak(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleTextToSpeech()}
              placeholder="Enter text to convert to speech..."
              className="flex-1 input-field"
              disabled={loading}
            />
            <Button onClick={handleTextToSpeech} disabled={loading || !textToSpeak.trim()} className="w-full sm:w-auto">
              <Volume2 className="w-5 h-5 mr-2" />
              Speak
            </Button>
          </div>
        </div>

        {/* Audio Player */}
        {audioUrl && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">Playback</h3>
            <VoicePlayer audioUrl={audioUrl} title="Generated Audio" />
          </div>
        )}
      </div>
    </div>
  );
};

export default VoiceModule;
