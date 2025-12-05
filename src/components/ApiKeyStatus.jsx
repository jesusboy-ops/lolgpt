import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const ApiKeyStatus = () => {
  const [status, setStatus] = useState('checking');
  const [message, setMessage] = useState('');

  useEffect(() => {
    checkApiKey();
  }, []);

  const checkApiKey = async () => {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    
    if (!apiKey) {
      setStatus('missing');
      setMessage('No API key found. Add VITE_OPENAI_API_KEY to .env file');
      return;
    }

    if (!apiKey.startsWith('sk-')) {
      setStatus('invalid');
      setMessage('API key format is invalid. Should start with "sk-"');
      return;
    }

    // Test the API key with a simple request
    try {
      const response = await fetch('https://api.openai.com/v1/models', {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
        },
      });

      if (response.ok) {
        setStatus('valid');
        setMessage('API key is valid and working');
      } else {
        const error = await response.json().catch(() => ({}));
        setStatus('invalid');
        setMessage(error.error?.message || `API key error: ${response.status}`);
      }
    } catch (error) {
      setStatus('error');
      setMessage(`Connection error: ${error.message}`);
    }
  };

  const getIcon = () => {
    switch (status) {
      case 'valid':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'invalid':
      case 'missing':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getColor = () => {
    switch (status) {
      case 'valid':
        return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      case 'invalid':
      case 'missing':
        return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';
      default:
        return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800';
    }
  };

  return (
    <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${getColor()}`}>
      {getIcon()}
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
};

export default ApiKeyStatus;
