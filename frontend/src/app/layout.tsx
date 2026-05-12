'use client';

import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import '../styles/globals.css';
import { CovertModeToggle } from '@/components/CovertModeToggle';
import { useAppStore } from '@/context/appStore';
import { useDarkModeStore } from '@/context/darkModeStore';
import { motion } from 'framer-motion';

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const { covertMode, setCovertMode } = useAppStore();
  const { isDarkMode } = useDarkModeStore();
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!mounted) {
    return (
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>SafeVoice mHealth</title>
          <meta name="description" content="Privacy-first digital health support for university students" />
        </head>
        <body>
          <div className="min-h-screen bg-gradient-to-br from-safevoice-teal-50 via-white to-safevoice-coral-50 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="w-12 h-12 border-4 border-safevoice-primary border-t-transparent rounded-full"
            />
          </div>
        </body>
      </html>
    );
  }

  return (
    <html lang="en" suppressHydrationWarning className={isDarkMode ? 'dark' : ''}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#14b8a6" />
        <title>SafeVoice mHealth</title>
        <meta name="description" content="Privacy-first digital health support for university students navigating HIV and pregnancy prevention decisions" />
        <meta name="keywords" content="mHealth, HIV prevention, PrEP, PEP, contraception, student health" />
        <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='75' font-size='75' fill='%2314b8a6'>🛡️</text></svg>" />
      </head>
      <body className={`bg-gradient-to-br from-safevoice-teal-50 via-white to-safevoice-coral-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 text-gray-900 dark:text-gray-100 ${
        covertMode ? 'opacity-95' : ''
      }`}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="min-h-screen"
        >
          {/* Main Content */}
          <main className="relative z-10">
            {children}
          </main>

          {/* Covert Mode Toggle */}
          {mounted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.3 }}
            >
              <CovertModeToggle 
                isEnabled={covertMode} 
                onChange={setCovertMode}
              />
            </motion.div>
          )}

          {/* Decorative background elements */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-safevoice-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-safevoice-coral-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-safevoice-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
          </div>
        </motion.div>
      </body>
    </html>
  );
}
