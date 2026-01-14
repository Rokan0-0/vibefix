'use client';

import React from 'react';
import { Box, ChevronRight, X, Check } from 'lucide-react';
import { useLearningMode } from '@/context/LearningModeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { WalletButton } from './WalletButton';
import { useProgress } from '@/context/ProgressContext';

// Mock types for now, eventually import from a types file
interface Topic {
  id: string;
  title: string;
}

interface Module {
  id: string;
  title: string;
  topics: Topic[];
}

interface SidebarProps {
  modules: Module[];
  currentTopicId: string;
  onSelectTopic: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ modules, currentTopicId, onSelectTopic, isOpen, onClose }: SidebarProps) {
  const { mode } = useLearningMode();
  const { isTopicComplete, getModuleProgress } = useProgress();

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="md:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Container - Mobile Drawer + Desktop Sidebar */}
      <div 
        className={`
          fixed md:relative z-50 h-screen w-72 md:w-64 border-r flex flex-col transition-all duration-300 transform
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
          ${mode === 'director' ? 'bg-white border-gray-200 text-slate-800' : 'bg-[#252526] border-zinc-800 text-slate-300'}
        `}
      >
        <div className="p-6 border-b border-inherit flex justify-between items-center">
          <div className="flex-1">
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Box className="w-6 h-6" />
              <span className="tracking-tighter">STRUCT</span>
            </h1>
            <div className="text-xs opacity-60 mt-1 uppercase tracking-widest">
              {mode === 'director' ? 'Director Mode' : 'Engineer__Mode'}
            </div>
          </div>
          
          {/* Wallet Button - Always visible in sidebar */}
          <div className="lg:hidden">
            <WalletButton />
          </div>
          
          {/* Close button for mobile */}
          {onClose && (
            <button onClick={onClose} className="lg:hidden p-1 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded ml-2">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {modules.map((module) => {
            const topicIds = module.topics.map(t => t.id);
            const progress = getModuleProgress(topicIds);
            const progressPercent = progress.total > 0 ? (progress.completed / progress.total) * 100 : 0;
            
            return (
              <div key={module.id}>
                <div className="px-2 mb-3">
                  <h3 className={`text-xs font-semibold uppercase ${mode === 'director' ? 'text-blue-600' : 'text-orange-500'}`}>
                    {module.title}
                  </h3>
                  {/* Progress Bar */}
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-gray-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${mode === 'director' ? 'bg-blue-600' : 'bg-orange-500'}`}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <span className="text-xs opacity-60 whitespace-nowrap">
                      {progress.completed}/{progress.total}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  {module.topics.map((topic) => {
                    const isComplete = isTopicComplete(topic.id);
                    return (
                      <button
                        key={topic.id}
                        onClick={() => {
                          onSelectTopic(topic.id);
                          onClose();
                        }}
                        className={`
                          w-full text-left px-3 py-2 rounded-md text-sm transition-all flex items-center gap-2
                          ${currentTopicId === topic.id 
                            ? (mode === 'director' ? 'bg-blue-50 text-blue-700 font-medium' : 'bg-orange-500/10 text-orange-400 border border-orange-500/20') 
                            : 'hover:bg-gray-100 dark:hover:bg-zinc-800 opacity-70 hover:opacity-100'}
                        `}
                      >
                        {isComplete && (
                          <Check className={`w-4 h-4 shrink-0 ${mode === 'director' ? 'text-blue-600' : 'text-orange-500'}`} />
                        )}
                        <span className={isComplete ? 'line-through opacity-60' : ''}>
                          {topic.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-4 border-t border-inherit text-xs opacity-50">
          v0.1.0-alpha
        </div>
      </div>
    </>
  );
}
