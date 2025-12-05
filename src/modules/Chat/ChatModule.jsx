import { useState, useEffect, useRef } from 'react';
import { Send, Download, Trash2, Menu, X } from 'lucide-react';
import ChatMessage from './ChatMessage';
import Button from '../../components/Button';
import Loader from '../../components/Loader';
import ProviderSelector from '../../components/ProviderSelector';
import { sendChatMessage, getProvider, setProvider } from '../../api';
import { saveToStore, getAllFromStore, deleteFromStore } from '../../utils/storage';

const ChatModule = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [provider, setProviderState] = useState(getProvider());
  const messagesEndRef = useRef(null);

  const handleProviderChange = (newProvider) => {
    setProvider(newProvider);
    setProviderState(newProvider);
  };

  useEffect(() => {
    loadChatHistory();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadChatHistory = async () => {
    const history = await getAllFromStore('chats');
    setChatHistory(history);
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      role: 'user',
      content: input,
      timestamp: Date.now(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await sendChatMessage(
        newMessages.map(m => ({ role: m.role, content: m.content }))
      );

      const assistantMessage = {
        role: 'assistant',
        content: response,
        timestamp: Date.now(),
      };

      const updatedMessages = [...newMessages, assistantMessage];
      setMessages(updatedMessages);

      // Save to IndexedDB
      await saveToStore('chats', {
        messages: updatedMessages,
        title: input.slice(0, 50),
      });
      loadChatHistory();
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        role: 'assistant',
        content: `Sorry, there was an error: ${error.message || 'Unknown error'}. Please check your API key and try again.`,
        timestamp: Date.now(),
      };
      setMessages([...newMessages, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    const text = messages.map(m => `${m.role.toUpperCase()}: ${m.content}`).join('\n\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chat-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    if (confirm('Clear current conversation?')) {
      setMessages([]);
    }
  };

  const loadChat = (chat) => {
    setMessages(chat.messages);
  };

  const deleteChat = async (id) => {
    if (confirm('Delete this chat?')) {
      await deleteFromStore('chats', id);
      loadChatHistory();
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

      {/* Chat History Sidebar */}
      <div className={`
        ${showHistory ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:relative
        fixed inset-y-0 left-0 z-10
        w-64 bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 overflow-y-auto
        transition-transform duration-300 ease-in-out
        lg:block
      `}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">Chat History</h3>
          <button
            onClick={() => setShowHistory(false)}
            className="lg:hidden p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-2">
          {chatHistory.map((chat) => (
            <div
              key={chat.id}
              className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer group"
            >
              <div onClick={() => { loadChat(chat); setShowHistory(false); }} className="flex-1">
                <p className="text-sm font-medium truncate">{chat.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {new Date(chat.timestamp).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteChat(chat.id);
                }}
                className="opacity-0 group-hover:opacity-100 transition-opacity mt-2"
              >
                <Trash2 className="w-4 h-4 text-red-500" />
              </button>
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

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">AI Chat</h2>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={handleExport} disabled={messages.length === 0}>
                <Download className="w-4 h-4" />
              </Button>
              <Button variant="danger" onClick={handleClear} disabled={messages.length === 0}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <ProviderSelector value={provider} onChange={handleProviderChange} />
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6">
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
              <p>Start a conversation with AI</p>
            </div>
          ) : (
            <>
              {messages.map((msg, idx) => (
                <ChatMessage key={idx} message={msg} />
              ))}
              {loading && (
                <div className="flex justify-center py-4">
                  <Loader text="Thinking..." />
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="flex-1 input-field"
              disabled={loading}
            />
            <Button onClick={handleSend} disabled={loading || !input.trim()}>
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatModule;
