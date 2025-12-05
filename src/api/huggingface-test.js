// Test Hugging Face API connectivity
// Run this in browser console to test

export const testHuggingFaceAPI = async () => {
  const API_KEY = import.meta.env.VITE_HUGGINGFACE_API_KEY;
  
  console.log('Testing Hugging Face API...');
  console.log('API Key:', API_KEY ? `${API_KEY.slice(0, 10)}...` : 'NOT FOUND');
  
  if (!API_KEY) {
    console.error('❌ No API key found!');
    return;
  }
  
  try {
    // Test 1: Simple model query
    console.log('Test 1: Querying GPT-2 model...');
    const response = await fetch('https://api-inference.huggingface.co/models/gpt2', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: 'Hello, how are you?',
        options: { wait_for_model: true },
      }),
    });
    
    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Error response:', errorText);
      try {
        const errorJson = JSON.parse(errorText);
        console.error('Error details:', errorJson);
      } catch (e) {
        // Not JSON
      }
      return;
    }
    
    const data = await response.json();
    console.log('✅ Success! Response:', data);
    
  } catch (error) {
    console.error('❌ Test failed:', error);
    console.error('Error details:', error.message);
  }
};

// Auto-run test
if (typeof window !== 'undefined') {
  window.testHuggingFace = testHuggingFaceAPI;
  console.log('💡 Run window.testHuggingFace() to test the API');
}
