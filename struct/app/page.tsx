'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import ChatSidebar from '@/components/ChatSidebar';
import LessonView from '@/components/LessonView';
import curriculumData from '@/data/curriculum.json';
import { useLearningMode } from '@/context/LearningModeContext';
import { Menu, Sparkles } from 'lucide-react';
import { WalletButton } from '@/components/WalletButton';

export default function Home() {
  const { mode, setMode } = useLearningMode();
  const [currentTopicId, setCurrentTopicId] = useState('topic_1_accounts');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Find current topic data
  // In a real app we'd use a better data structure or lookup
  const currentModule = curriculumData.modules.find(m => 
    m.topics.some(t => t.id === currentTopicId)
  );
  const currentTopic = currentModule?.topics.find(t => t.id === currentTopicId);

  if (!currentTopic) return <div>Topic not found</div>;

  return (
    <main className="flex h-screen w-full overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar 
        modules={curriculumData.modules} 
        currentTopicId={currentTopicId} 
        onSelectTopic={setCurrentTopicId}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content Area - Simplified structure for scroll fix */}
      <div className="flex-1 flex flex-col h-full min-w-0 relative"> 
        {/* Header */}
        <div className={`
           shrink-0 p-4 flex justify-between md:justify-end items-center border-b transition-colors duration-300
           ${mode === 'director' ? 'bg-slate-50 border-gray-200' : 'bg-gray-950 border-green-900'}
        `}>
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="md:hidden p-2 -ml-2 rounded-md hover:bg-black/5 dark:hover:bg-white/5"
          >
            <Menu className={mode === 'director' ? 'text-slate-700' : 'text-slate-300'} />
          </button>

          <div className="flex items-center bg-gray-200 dark:bg-zinc-800 rounded-lg p-0.5">
             <button 
                onClick={() => setMode('director')}
                className={`
                  px-2 md:px-4 py-1 md:py-1.5 rounded-md text-xs md:text-sm font-bold transition-all duration-300
                  ${mode === 'director' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}
                `}
             >
               Director
             </button>
             <button 
                onClick={() => setMode('engineer')}
                className={`
                  px-2 md:px-4 py-1 md:py-1.5 rounded-md text-xs md:text-sm font-bold transition-all duration-300
                  ${mode === 'engineer' ? 'bg-[#1e1e1e] text-orange-500 shadow-sm' : 'text-gray-500 hover:text-gray-700'}
                `}
             >
               Engineer
             </button>
          </div>

          {/* Wallet Connect Button */}
          <div className="hidden lg:block lg:ml-4">
            <WalletButton />
          </div>

          {/* Mobile Chat Toggle */}
          <button 
            onClick={() => setIsChatOpen(true)}
            className={`lg:hidden p-2 rounded-md ${mode === 'director' ? 'text-blue-600 bg-blue-50' : 'text-green-500 bg-green-900/30'}`}
          >
            <Sparkles className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Lesson View - Ensure it takes remaining height and scrolls */}
        <div className="flex-1 min-h-0 flex flex-col">
            <LessonView topic={currentTopic} />
        </div>
      </div>

      {/* AI Assistant Chat */}
      <ChatSidebar isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </main>
  );
}
