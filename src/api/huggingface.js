// Hugging Face API integration (Free Alternative)
// Get your free API key at: https://huggingface.co/settings/tokens

const HF_API_KEY = import.meta.env.VITE_HUGGINGFACE_API_KEY || '';

// Use the new Hugging Face router endpoint
const HF_BASE_URL = import.meta.env.DEV 
  ? '/api/huggingface/models'  // Use Vite proxy in development
  : 'https://router.huggingface.co/models';  // New endpoint for production

// Debug: Check if API key is loaded
if (HF_API_KEY) {
  console.log('✅ Hugging Face API key loaded:', HF_API_KEY.slice(0, 10) + '...');
  console.log('📡 Using API endpoint:', HF_BASE_URL);
} else {
  console.warn('⚠️ Hugging Face API key not found');
}

// Chat completion using Hugging Face models
export const sendChatMessageHF = async (messages) => {
  // Extract the last user message
  const lastMessage = messages[messages.length - 1]?.content || '';
  
  if (!HF_API_KEY) {
    return simulateChatResponse(lastMessage);
  }

  // Simple prompt for GPT-2
  const prompt = lastMessage;

  try {
    // Using a more reliable model: GPT-2 (always available, no warm-up needed)
    const modelEndpoint = import.meta.env.DEV 
      ? `${HF_BASE_URL}/gpt2`
      : `/api/huggingface-proxy?model=gpt2`;
    
    const response = await fetch(modelEndpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HF_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_length: 200,
          temperature: 0.7,
          top_p: 0.95,
          return_full_text: false,
        },
        options: {
          wait_for_model: true, // Wait if model is loading
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      
      // Handle model loading error
      if (error.error && error.error.includes('loading')) {
        throw new Error('Model is loading. Please wait 20 seconds and try again.');
      }
      
      throw new Error(error.error || `HF API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    // Handle different response formats
    if (Array.isArray(data) && data.length > 0) {
      if (data[0]?.generated_text) {
        return data[0].generated_text.trim();
      }
    } else if (data.generated_text) {
      return data.generated_text.trim();
    } else if (typeof data === 'string') {
      return data.trim();
    }
    
    console.error('Unexpected HF response format:', data);
    throw new Error('Invalid response format from Hugging Face API');
  } catch (error) {
    console.error('Hugging Face Chat API error:', error);
    
    // Provide helpful error message
    if (error.message.includes('Failed to fetch')) {
      throw new Error('Network error. Check your internet connection or try again.');
    }
    
    throw error;
  }
};

// Image generation using Stable Diffusion
export const generateImageHF = async (prompt) => {
  if (!HF_API_KEY) {
    return simulateImageResponse(prompt);
  }

  try {
    const modelEndpoint = import.meta.env.DEV 
      ? `${HF_BASE_URL}/stabilityai/stable-diffusion-2-1`
      : `/api/huggingface-proxy?model=stabilityai/stable-diffusion-2-1`;
    
    const response = await fetch(modelEndpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HF_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: prompt,
        options: {
          wait_for_model: true, // Wait if model is loading
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      
      // Handle model loading error
      if (error.error && error.error.includes('loading')) {
        throw new Error('Model is loading. Please wait 30 seconds and try again.');
      }
      
      throw new Error(error.error || `HF API Error: ${response.status} ${response.statusText}`);
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    return [url];
  } catch (error) {
    console.error('Hugging Face Image API error:', error);
    
    // Provide helpful error message
    if (error.message.includes('Failed to fetch')) {
      throw new Error('Network error. Check your internet connection or try again.');
    }
    
    throw error;
  }
};

// Text summarization for PDFs
export const summarizeTextHF = async (text) => {
  if (!HF_API_KEY) {
    return 'This is a simulated summary. Add your Hugging Face API key to use real summarization.';
  }

  try {
    // Truncate text if too long (HF has limits)
    const truncatedText = text.slice(0, 5000);
    
    const modelEndpoint = import.meta.env.DEV 
      ? `${HF_BASE_URL}/facebook/bart-large-cnn`
      : `/api/huggingface-proxy?model=facebook/bart-large-cnn`;
    
    const response = await fetch(modelEndpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HF_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: truncatedText,
        parameters: {
          max_length: 500,
          min_length: 100,
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || `HF API Error: ${response.status}`);
    }

    const data = await response.json();
    
    if (Array.isArray(data) && data[0]?.summary_text) {
      return data[0].summary_text;
    } else if (data.summary_text) {
      return data.summary_text;
    } else {
      throw new Error('Invalid response from Hugging Face API');
    }
  } catch (error) {
    console.error('Hugging Face Summarization API error:', error);
    throw error;
  }
};

// Simulation functions for testing without API key
const simulateChatResponse = (message) => {
  return `This is a simulated response to: "${message}". Add your Hugging Face API key (free at https://huggingface.co/settings/tokens) to use real AI responses.`;
};

const simulateImageResponse = (prompt) => {
  return [`https://via.placeholder.com/512x512/9333EA/FFFFFF?text=${encodeURIComponent(prompt.slice(0, 20))}`];
};
