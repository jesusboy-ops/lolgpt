import { useState } from 'react';
import { MessageSquare, Image, FileText, Mic } from 'lucide-react';
import { useUser } from '../context/UserContext';
import ChatModule from '../modules/Chat/ChatModule';
import ImageModule from '../modules/Image/ImageModule';
import PDFModule from '../modules/PDF/PDFModule';
import VoiceModule from '../modules/Voice/VoiceModule';
import ApiKeyStatus from '../components/ApiKeyStatus';

const Dashboard = () => {
  const { currentTab, setCurrentTab } = useUser();

  const tabs = [
    { id: 'chat', label: 'Chat', icon: MessageSquare, component: ChatModule },
    { id: 'image', label: 'Image', icon: Image, component: ImageModule },
    { id: 'pdf', label: 'PDF', icon: FileText, component: PDFModule },
    { id: 'voice', label: 'Voice', icon: Mic, component: VoiceModule },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === currentTab)?.component || ChatModule;

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      {/* Tab Navigation */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4">
            <div className="flex space-x-1 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setCurrentTab(tab.id)}
                  className={`flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-4 font-medium transition-all whitespace-nowrap ${
                    currentTab === tab.id
                      ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>
            <div className="hidden lg:block">
              <ApiKeyStatus />
            </div>
          </div>
        </div>
      </div>

      {/* Module Content */}
      <div className="flex-1 overflow-hidden bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 h-full">
          <ActiveComponent />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
