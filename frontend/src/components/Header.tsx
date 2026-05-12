'use client';

import { motion } from 'framer-motion';
import { DarkModeToggle } from './DarkModeToggle';
import { CovertModeToggle } from './CovertModeToggle';
import { useAppStore } from '@/context/appStore';

export const Header = () => {
  const { covertMode, setCovertMode } = useAppStore();

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm transition-colors duration-300"
    >
      <div className="w-full px-4 md:px-8 lg:px-12 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Branding */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <span className="text-2xl">🛡️</span>
            <div className="hidden sm:block">
              <h1 className="font-bold text-lg text-safevoice-secondary dark:text-safevoice-teal-300">SafeVoice</h1>
              <p className="text-xs text-gray-600 dark:text-gray-400">mHealth</p>
            </div>
          </motion.div>

          {/* Navigation - Hidden on mobile */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700 dark:text-gray-300">
            <a href="/" className="hover:text-safevoice-primary dark:hover:text-safevoice-teal-300 transition-colors">
              Home
            </a>
            <a href="/dashboard" className="hover:text-safevoice-primary dark:hover:text-safevoice-teal-300 transition-colors">
              Dashboard
            </a>
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2 md:gap-4">
            <DarkModeToggle />
            <CovertModeToggle isEnabled={covertMode} onChange={setCovertMode} />
          </div>
        </div>
      </div>
    </motion.header>
  );
};
