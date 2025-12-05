// OpenAI API integration
// Add your API key here or use environment variables
const API_KEY = import.meta.env.VITE_OPENAI_API_KEY || '';

// Chat completion
export const sendChatMessage = async (messages, onStream = null) => {
  if (!API_KEY) {
    // Simulate response for testing
    return simulateChatResponse(messages[messages.length - 1].content);
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: messages,
        stream: !!onStream,
      }),
    });

    // Check if response is ok
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API Error: ${response.status} ${response.statusText}`);
    }

    if (onStream) {
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n').filter(line => line.trim() !== '');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') continue;
            
            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content || '';
              fullText += content;
              onStream(content);
            } catch (e) {
              console.error('Parse error:', e);
            }
          }
        }
      }
      return fullText;
    } else {
      const data = await response.json();
      
      // Check for API errors
      if (data.error) {
        throw new Error(data.error.message || 'API Error');
      }
      
      // Validate response structure
      if (!data.choices || !Array.isArray(data.choices) || data.choices.length === 0) {
        console.error('Invalid API response:', data);
        throw new Error('Invalid response from API - no choices returned');
      }
      
      const content = data.choices[0]?.message?.content;
      if (!content) {
        console.error('No content in response:', data);
        throw new Error('No content in API response');
      }
      
      return content;
    }
  } catch (error) {
    console.error('Chat API error:', error);
    throw error;
  }
};

// Image generation
export const generateImage = async (prompt, n = 1, size = '1024x1024') => {
  if (!API_KEY) {
    // Simulate response for testing
    return simulateImageResponse(prompt, n);
  }

  try {
    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: 'dall-e-3',
        prompt: prompt,
        n: 1, // DALL-E 3 only supports n=1
        size: size,
      }),
    });

    // Check if response is ok
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    // Validate response structure
    if (!data.data || !Array.isArray(data.data) || data.data.length === 0) {
      console.error('Invalid image API response:', data);
      throw new Error('Invalid response from image API');
    }
    
    return data.data.map(img => img.url);
  } catch (error) {
    console.error('Image API error:', error);
    throw error;
  }
};

// Speech to text (Whisper)
export const transcribeAudio = async (audioBlob) => {
  if (!API_KEY) {
    return 'This is a simulated transcription. Add your OpenAI API key to use real transcription.';
  }

  try {
    const formData = new FormData();
    formData.append('file', audioBlob, 'audio.webm');
    formData.append('model', 'whisper-1');

    const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: formData,
    });

    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error('Transcription API error:', error);
    throw error;
  }
};

// Text to speech
export const generateSpeech = async (text, voice = 'alloy') => {
  if (!API_KEY) {
    return null;
  }

  try {
    const response = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: 'tts-1',
        input: text,
        voice: voice,
      }),
    });

    return await response.blob();
  } catch (error) {
    console.error('TTS API error:', error);
    throw error;
  }
};

// Simulation functions for testing without API key
const simulateChatResponse = (message) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`This is a simulated response to: "${message}". Add your OpenAI API key in src/api/openai.js to use real AI responses.`);
    }, 1000);
  });
};

const simulateImageResponse = (prompt, n) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const placeholders = Array(n).fill(null).map((_, i) => 
        `https://via.placeholder.com/1024x1024/4F46E5/FFFFFF?text=Image+${i + 1}:+${encodeURIComponent(prompt.slice(0, 20))}`
      );
      resolve(placeholders);
    }, 1500);
  });
};
