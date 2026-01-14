'use client';

import React from 'react';
import { useWallet } from './ClientWalletProvider';
import { useLearningMode } from '@/context/LearningModeContext';

export const WalletButton = () => {
  const { connected, publicKey, connect, disconnect } = useWallet();
  const { mode } = useLearningMode();

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  return (
    <button
      onClick={connected ? disconnect : connect}
      className={`
        px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 shadow-sm whitespace-nowrap
        ${mode === 'director' 
          ? 'bg-blue-600 hover:bg-blue-700 text-white' 
          : 'bg-orange-600 hover:bg-orange-700 text-white'
        }
      `}
    >
      {connected && publicKey ? truncateAddress(publicKey) : 'Connect'}
    </button>
  );
};
