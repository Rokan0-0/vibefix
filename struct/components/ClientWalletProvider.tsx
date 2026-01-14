'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface WalletContextType {
  connected: boolean;
  publicKey: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const ClientWalletProvider = ({ children }: { children: ReactNode }) => {
  const [connected, setConnected] = useState(false);
  const [publicKey, setPublicKey] = useState<string | null>(null);

  const connect = async () => {
    try {
      if (typeof window !== 'undefined' && 'solana' in window) {
        const provider = (window as any).solana;
        if (provider?.isPhantom) {
          const response = await provider.connect();
          setPublicKey(response.publicKey.toString());
          setConnected(true);
          
          if (navigator.vibrate) {
            navigator.vibrate(50);
          }
        }
      } else {
        alert('Please install Phantom wallet!');
      }
    } catch (err) {
      console.error('Connection failed:', err);
    }
  };

  const disconnect = async () => {
    try {
      if (typeof window !== 'undefined' && 'solana' in window) {
        const provider = (window as any).solana;
        if (provider) {
          await provider.disconnect();
        }
      }
      setConnected(false);
      setPublicKey(null);
      
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
    } catch (err) {
      console.error('Disconnect failed:', err);
      setConnected(false);
      setPublicKey(null);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && 'solana' in window) {
      const provider = (window as any).solana;
      
      // Check initial connection state
      if (provider?.isPhantom) {
        // Try to get current connection status
        if (provider.isConnected && provider.publicKey) {
          setPublicKey(provider.publicKey.toString());
          setConnected(true);
        }
        
        // Listen for account changes
        provider.on('accountChanged', (publicKey: any) => {
          if (publicKey) {
            setPublicKey(publicKey.toString());
            setConnected(true);
          } else {
            setPublicKey(null);
            setConnected(false);
          }
        });
        
        // Listen for disconnect events
        provider.on('disconnect', () => {
          setPublicKey(null);
          setConnected(false);
        });
        
        // Listen for connect events
        provider.on('connect', (publicKey: any) => {
          setPublicKey(publicKey.toString());
          setConnected(true);
        });
      }
    }
  }, []);

  return (
    <WalletContext.Provider value={{ connected, publicKey, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within ClientWalletProvider');
  }
  return context;
};
