'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiEye, FiEyeOff } from 'react-icons/fi';

interface BlurredContentProps {
  content: string;
  isBlurred?: boolean;
  type?: 'date' | 'medication' | 'generic';
  className?: string;
}

export const BlurredContent = ({
  content,
  isBlurred = true,
  type = 'generic',
  className = ''
}: BlurredContentProps) => {
  const [isRevealed, setIsRevealed] = useState(!isBlurred);

  const getBlurredDisplay = () => {
    switch (type) {
      case 'date':
        return '••/••/••••';
      case 'medication':
        return '••••••••';
      default:
        return content.replace(/./g, '•');
    }
  };

  const containerVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  };

  return (
    <motion.div
      className={`relative inline-block cursor-pointer group ${className}`}
      onMouseEnter={() => !isBlurred && setIsRevealed(true)}
      onMouseLeave={() => !isBlurred && setIsRevealed(false)}
      onClick={() => setIsRevealed(!isRevealed)}
    >
      <AnimatePresence mode="wait">
        {isRevealed ? (
          <motion.div
            key="revealed"
            variants={containerVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2"
          >
            <span className="font-semibold text-safevoice-secondary">{content}</span>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.3 }}
              className="text-safevoice-primary"
            >
              <FiEye className="w-4 h-4" />
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="blurred"
            variants={containerVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2"
          >
            <motion.span
              className="font-semibold text-gray-400 tracking-widest"
              animate={{ scale: [1, 0.95, 1] }}
              transition={{ duration: 0.3 }}
            >
              {getBlurredDisplay()}
            </motion.span>
            <motion.div
              animate={{ scale: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-safevoice-teal-400"
            >
              <FiEyeOff className="w-4 h-4" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, y: -5 }}
        whileHover={{ opacity: 1, y: 0 }}
        className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-safevoice-dark text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none z-10"
      >
        {isRevealed ? 'Click to hide' : 'Click or hover to reveal'}
      </motion.div>
    </motion.div>
  );
};
