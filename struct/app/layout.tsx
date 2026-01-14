import type { Metadata } from 'next';
import { Inter, Fira_Code } from 'next/font/google'; // Import a mono font too
import './globals.css';
import { LearningModeProvider } from '@/context/LearningModeContext';
import { ClientWalletProvider } from '@/components/ClientWalletProvider';
import { ProgressProvider } from '@/context/ProgressContext';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const firaCode = Fira_Code({ subsets: ['latin'], variable: '--font-fira-code' });

export const metadata: Metadata = {
  title: 'Struct',
  description: 'The BabyPips for Web3. Learn Solana Architecture.',
  manifest: '/manifest.json', // PWA Manifest link
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${firaCode.variable} font-sans antialiased bg-slate-50 dark:bg-[#0d0d0d] text-slate-900 dark:text-slate-100 transition-colors duration-500`}>
        <ClientWalletProvider>
          <ProgressProvider>
            <LearningModeProvider>
              {children}
            </LearningModeProvider>
          </ProgressProvider>
        </ClientWalletProvider>
      </body>
    </html>
  );
}
