// Vercel Serverless Function to proxy Hugging Face API requests
// This avoids CORS issues in production

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    // Get the model path from query or default to gpt2
    const { model = 'gpt2' } = req.query;
    
    // Get authorization header from request
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      res.status(401).json({ error: 'Authorization header required' });
      return;
    }

    // Forward request to Hugging Face
    const hfResponse = await fetch(`https://router.huggingface.co/models/${model}`, {
      method: 'POST',
      headers: {
        'Authorization': authHeader,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(req.body),
    });

    // Get response data
    const contentType = hfResponse.headers.get('content-type');
    
    // Handle different response types
    if (contentType && contentType.includes('application/json')) {
      const data = await hfResponse.json();
      res.status(hfResponse.status).json(data);
    } else if (contentType && contentType.includes('image')) {
      // Handle image responses
      const buffer = await hfResponse.arrayBuffer();
      res.setHeader('Content-Type', contentType);
      res.status(hfResponse.status).send(Buffer.from(buffer));
    } else {
      // Handle text responses
      const text = await hfResponse.text();
      res.status(hfResponse.status).send(text);
    }
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ 
      error: 'Proxy error', 
      message: error.message 
    });
  }
}
