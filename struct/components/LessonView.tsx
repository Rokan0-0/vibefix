'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Terminal, Shield, Brain, Sparkles, Code2, Check, CheckCircle2 } from 'lucide-react';
import { useLearningMode } from '@/context/LearningModeContext';
import { useProgress } from '@/context/ProgressContext';

interface LessonContent {
  id: string;
  title: string;
  director_content: {
    analogy: string;
    key_takeaway: string;
    vocabulary: string[];
    master_prompt: string;
  };
  engineer_content: {
    technical_deep_dive: string;
    code_snippet: string;
    security_note: string;
  };
}

interface LessonViewProps {
  topic: LessonContent;
}

export default function LessonView({ topic }: LessonViewProps) {
  const { mode } = useLearningMode();
  const { isTopicComplete, markTopicComplete, markTopicIncomplete } = useProgress();
  const isComplete = isTopicComplete(topic.id);

  return (
    <div className={`flex-1 overflow-y-auto p-8 relative transition-colors duration-500
      ${mode === 'director' ? 'bg-slate-50 text-slate-900' : 'bg-[#1e1e1e] text-slate-300 font-mono'}
    `}>
      <header className="mb-12">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h2 className="text-4xl font-bold tracking-tight mb-2">{topic.title}</h2>
            <div className={`h-1 w-20 rounded ${mode === 'director' ? 'bg-blue-500' : 'bg-orange-500'}`} />
          </div>
          {isComplete && (
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${mode === 'director' ? 'bg-blue-50 text-blue-700' : 'bg-orange-500/10 text-orange-400'}`}>
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-sm font-semibold">Completed</span>
            </div>
          )}
        </div>
      </header>

      <div className="max-w-3xl mx-auto space-y-12">
        <AnimatePresence mode="wait">
          {mode === 'director' ? (
            <DirectorContent key="director" content={topic.director_content} />
          ) : (
            <EngineerContent key="engineer" content={topic.engineer_content} />
          )}
        </AnimatePresence>
        
        {/* Mark Complete Button */}
        <div className="flex justify-center pt-8 pb-16">
          <button
            onClick={() => isComplete ? markTopicIncomplete(topic.id) : markTopicComplete(topic.id)}
            className={`
              px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105
              ${isComplete 
                ? (mode === 'director' ? 'bg-gray-200 text-gray-600 hover:bg-gray-300' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700')
                : (mode === 'director' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-orange-600 text-white hover:bg-orange-700')
              }
            `}
          >
            {isComplete ? (
              <span className="flex items-center gap-2">
                <Check className="w-5 h-5" />
                Mark as Incomplete
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                Mark as Complete
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function DirectorContent({ content }: { content: LessonContent['director_content'] }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      {/* Analogy Section */}
      <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wide mb-4 flex items-center gap-2">
          <Brain className="w-4 h-4" /> The Mental Model
        </h3>
        <p className="text-xl leading-relaxed text-slate-700 font-medium">
          {content.analogy}
        </p>
      </section>

      {/* Vocabulary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {content.vocabulary.map((word) => (
          <div key={word} className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 text-center text-blue-900 font-semibold">
            {word}
          </div>
        ))}
      </div>

      {/* Key Takeaway */}
      <section className="bg-indigo-900 text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-indigo-200 text-sm font-bold uppercase mb-2">Key Takeaway</h3>
          <p className="text-lg">{content.key_takeaway}</p>
        </div>
        <Sparkles className="absolute top-4 right-4 text-indigo-700 w-24 h-24 opacity-20" />
      </section>

      {/* Master Prompt */}
      <section className="border-2 border-dashed border-slate-300 rounded-xl p-6 bg-slate-50 hover:bg-white transition-colors group">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <span className="bg-black text-white px-2 py-0.5 rounded text-xs">AI</span> Master Prompt
          </h3>
          <button 
            onClick={() => navigator.clipboard.writeText(content.master_prompt)}
            className="text-slate-400 hover:text-blue-600 transition-colors"
          >
            <Copy className="w-5 h-5" />
          </button>
        </div>
        <div className="font-mono text-sm text-slate-600 leading-relaxed bg-slate-100 p-4 rounded-lg">
          {content.master_prompt}
        </div>
      </section>
    </motion.div>
  );
}

function EngineerContent({ content }: { content: LessonContent['engineer_content'] }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }}
      className="space-y-12"
    >
      {/* Deep Dive */}
      <section className="border-l-2 border-orange-500 pl-6 py-2">
        <h3 className="text-orange-400 font-mono text-sm mb-4 font-bold tracking-widest">[SYSTEM::DEEP_DIVE]</h3>
        <p className="text-lg text-slate-300 leading-relaxed font-light">
          {content.technical_deep_dive}
        </p>
      </section>

      {/* Code Snippet */}
      <section className="bg-[#1e1e1e] border border-zinc-800 rounded-lg overflow-hidden shadow-2xl">
        <div className="bg-[#252526] px-4 py-2 border-b border-black/50 flex items-center justify-between">
          <span className="text-xs text-slate-400 flex items-center gap-2">
            <Code2 className="w-4 h-4" /> rust_impl.rs
          </span>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
          </div>
        </div>
        <pre className="p-6 overflow-x-auto bg-[#1e1e1e]">
          <code className="text-sm text-blue-300 font-mono">
            {content.code_snippet}
          </code>
        </pre>
      </section>

      {/* Security Note */}
      <section className="bg-red-950/30 border border-red-900/50 p-6 rounded-lg text-red-200 flex items-start gap-4">
        <Shield className="w-6 h-6 text-red-500 shrink-0 mt-1" />
        <div>
          <h3 className="font-bold text-red-400 mb-1">SECURITY_VULNERABILITY_CHECK</h3>
          <p className="opacity-80 text-sm">{content.security_note}</p>
        </div>
      </section>
    </motion.div>
  );
}
