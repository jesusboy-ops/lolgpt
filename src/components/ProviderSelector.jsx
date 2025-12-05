import { useState, useEffect } from 'react';
import { Zap, Sparkles } from 'lucide-react';

const ProviderSelector = ({ value, onChange }) => {
  const providers = [
    {
      id: 'openai',
      name: 'OpenAI',
      icon: Sparkles,
      description: 'GPT-3.5, DALL-E (Paid)',
      color: 'text-green-600',
      bg: 'bg-green-50 dark:bg-green-900/20',
      border: 'border-green-600',
    },
    {
      id: 'huggingface',
      name: 'Hugging Face',
      icon: Zap,
      description: 'Mistral, Stable Diffusion (Free)',
      color: 'text-purple-600',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
      border: 'border-purple-600',
    },
  ];

  return (
    <div className="flex gap-2">
      {providers.map((provider) => (
        <button
          key={provider.id}
          onClick={() => onChange(provider.id)}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all ${
            value === provider.id
              ? `${provider.bg} ${provider.border}`
              : 'bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-600'
          }`}
        >
          <provider.icon className={`w-4 h-4 ${value === provider.id ? provider.color : 'text-gray-500'}`} />
          <div className="text-left">
            <div className="text-sm font-medium">{provider.name}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">{provider.description}</div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default ProviderSelector;
