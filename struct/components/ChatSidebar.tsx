'use client';

import React, { useState } from 'react';
import { Send, Bot, X } from 'lucide-react';
import { useLearningMode } from '@/context/LearningModeContext';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function ChatSidebar({ isOpen, onClose }: ChatSidebarProps) {
  const { mode } = useLearningMode();
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: mode === 'director' ? "How can I help you strategize?" : "Ready for technical queries." }
  ]);
  const [input, setInput] = useState('');

  // Mock interaction
  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: 'user', text: input }]);
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: mode === 'director' 
          ? "Here is a high-level analogy to help you explain this..." 
          : "Analyzing struct layout... Here is the optimization logic." 
      }]);
    }, 1000);
    setInput('');
  };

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
            className="lg:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <div className={`
        fixed lg:relative z-50 h-screen w-80 right-0 border-l flex flex-col transition-all duration-300 transform
        ${isOpen ? 'translate-x-0' : 'translate-x-full'} lg:translate-x-0
        ${mode === 'director' ? 'bg-white border-gray-200' : 'bg-black border-green-900/50'}
      `}>
        <div className={`p-4 border-b ${mode === 'director' ? 'border-gray-100' : 'border-green-900/30'} flex justify-between items-center`}>
          <span className={`text-sm font-semibold flex items-center gap-2 ${mode === 'director' ? 'text-slate-800' : 'text-green-500'}`}>
            <Bot className="w-4 h-4" /> Vibe Co-Pilot
          </span>
          {onClose && (
            <button onClick={onClose} className="lg:hidden p-1 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`
              max-w-[85%] p-3 rounded-xl text-sm
              ${msg.role === 'user' 
                ? (mode === 'director' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-green-700 text-black rounded-br-none font-mono') 
                : (mode === 'director' ? 'bg-slate-100 text-slate-800 rounded-bl-none' : 'bg-green-900/20 text-green-300 rounded-bl-none border border-green-800 font-mono')}
            `}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-inherit">
        <div className={`flex items-center gap-2 p-2 rounded-lg border ${mode === 'director' ? 'bg-white border-gray-300' : 'bg-black border-green-700'}`}>
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={mode === 'director' ? "Ask about strategy..." : "exec(query)..."}
            className={`flex-1 bg-transparent outline-none text-sm ${mode === 'director' ? 'text-slate-800' : 'text-green-400 font-mono'}`}
          />
          <button onClick={handleSend} className={mode === 'director' ? 'text-blue-600' : 'text-green-500'}>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
    </>
  );
}
