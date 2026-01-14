'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useWallet } from '@/components/ClientWalletProvider';

interface ProgressContextType {
  completedTopics: Set<string>;
  markTopicComplete: (topicId: string) => void;
  markTopicIncomplete: (topicId: string) => void;
  isTopicComplete: (topicId: string) => boolean;
  getModuleProgress: (moduleTopics: string[]) => { completed: number; total: number };
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider = ({ children }: { children: ReactNode }) => {
  const { publicKey } = useWallet();
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(new Set());

  // Load progress from localStorage when wallet connects
  useEffect(() => {
    if (publicKey) {
      const storageKey = `progress_${publicKey}`;
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        try {
          const data = JSON.parse(stored);
          setCompletedTopics(new Set(data.completedTopics || []));
        } catch (err) {
          console.error('Failed to load progress:', err);
        }
      }
    } else {
      // Clear progress when wallet disconnects
      setCompletedTopics(new Set());
    }
  }, [publicKey]);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    if (publicKey && completedTopics.size > 0) {
      const storageKey = `progress_${publicKey}`;
      const data = {
        completedTopics: Array.from(completedTopics),
        lastUpdated: new Date().toISOString(),
      };
      localStorage.setItem(storageKey, JSON.stringify(data));
    }
  }, [completedTopics, publicKey]);

  const markTopicComplete = (topicId: string) => {
    setCompletedTopics((prev) => new Set([...prev, topicId]));
    
    // Haptic feedback
    if (navigator.vibrate) {
      navigator.vibrate([50, 50, 50]); // Triple vibration for completion
    }
  };

  const markTopicIncomplete = (topicId: string) => {
    setCompletedTopics((prev) => {
      const next = new Set(prev);
      next.delete(topicId);
      return next;
    });
  };

  const isTopicComplete = (topicId: string) => {
    return completedTopics.has(topicId);
  };

  const getModuleProgress = (moduleTopics: string[]) => {
    const completed = moduleTopics.filter((id) => completedTopics.has(id)).length;
    return { completed, total: moduleTopics.length };
  };

  return (
    <ProgressContext.Provider
      value={{
        completedTopics,
        markTopicComplete,
        markTopicIncomplete,
        isTopicComplete,
        getModuleProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within ProgressProvider');
  }
  return context;
};
