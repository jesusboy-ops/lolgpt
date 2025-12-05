// Unified API wrapper - supports multiple providers
import * as openai from './openai';
import * as huggingface from './huggingface';

// Get current provider from localStorage
const getProvider = () => {
  return localStorage.getItem('ai_provider') || 'openai';
};

export const setProvider = (provider) => {
  localStorage.setItem('ai_provider', provider);
};

// Chat completion
export const sendChatMessage = async (messages, onStream = null) => {
  const provider = getProvider();
  
  if (provider === 'huggingface') {
    return huggingface.sendChatMessageHF(messages);
  } else {
    return openai.sendChatMessage(messages, onStream);
  }
};

// Image generation
export const generateImage = async (prompt, n = 1, size = '1024x1024') => {
  const provider = getProvider();
  
  if (provider === 'huggingface') {
    return huggingface.generateImageHF(prompt);
  } else {
    return openai.generateImage(prompt, n, size);
  }
};

// Text summarization
export const summarizeText = async (text) => {
  const provider = getProvider();
  
  if (provider === 'huggingface') {
    return huggingface.summarizeTextHF(text);
  } else {
    // Use OpenAI chat for summarization
    const messages = [
      { role: 'user', content: `Please provide a concise summary of the following text:\n\n${text.slice(0, 10000)}` }
    ];
    return openai.sendChatMessage(messages);
  }
};

// Audio transcription (OpenAI only for now)
export const transcribeAudio = async (audioBlob) => {
  return openai.transcribeAudio(audioBlob);
};

// Text to speech (OpenAI only for now)
export const generateSpeech = async (text, voice = 'alloy') => {
  return openai.generateSpeech(text, voice);
};

// Get current provider
export { getProvider };
