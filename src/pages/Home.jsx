import { Link } from 'react-router-dom';
import { MessageSquare, Image, FileText, Mic, ArrowRight, Sparkles } from 'lucide-react';
import Button from '../components/Button';

const Home = () => {
  const features = [
    {
      icon: MessageSquare,
      title: 'AI Chat',
      description: 'Engage in intelligent conversations with GPT-powered AI assistant',
      color: 'text-blue-600',
      bg: 'bg-blue-100 dark:bg-blue-900',
    },
    {
      icon: Image,
      title: 'Image Generation',
      description: 'Create stunning images from text descriptions using DALL·E',
      color: 'text-purple-600',
      bg: 'bg-purple-100 dark:bg-purple-900',
    },
    {
      icon: FileText,
      title: 'PDF Analysis',
      description: 'Upload, extract, and summarize PDF documents with AI',
      color: 'text-green-600',
      bg: 'bg-green-100 dark:bg-green-900',
    },
    {
      icon: Mic,
      title: 'Voice AI',
      description: 'Speech-to-text transcription and text-to-speech generation',
      color: 'text-red-600',
      bg: 'bg-red-100 dark:bg-red-900',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Sparkles className="w-20 h-20 text-blue-600 animate-pulse" />
          </div>
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Welcome to LoLGPT
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Your all-in-one AI-powered platform for chat, image generation, PDF analysis, and voice processing
          </p>
          <Link to="/dashboard">
            <Button className="inline-flex items-center gap-2 text-base px-6 py-3">
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700"
            >
              <div className={`w-14 h-14 ${feature.bg} rounded-lg flex items-center justify-center mb-4`}>
                <feature.icon className={`w-8 h-8 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
          <h2 className="text-3xl font-bold mb-6 text-center text-gray-900 dark:text-gray-100">
            Why Choose LoLGPT?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
              <p className="text-gray-600 dark:text-gray-400">Frontend-First</p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                No backend required, works entirely in your browser
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">🔒</div>
              <p className="text-gray-600 dark:text-gray-400">Privacy Focused</p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                All data stored locally on your device
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">⚡</div>
              <p className="text-gray-600 dark:text-gray-400">Lightning Fast</p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                Instant access, no signup or login required
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
