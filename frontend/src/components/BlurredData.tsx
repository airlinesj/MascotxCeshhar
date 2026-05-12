import { motion } from 'framer-motion';
import { useState } from 'react';

interface BlurredDataProps {
  data: string;
  label?: string;
  className?: string;
}

export const BlurredData = ({ data, label, className = '' }: BlurredDataProps) => {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <motion.div
      className={`flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200 ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="flex-1">
        {label && <p className="text-xs text-gray-600 font-medium mb-1">{label}</p>}
        <p
          className={`font-mono text-sm transition-all ${
            isRevealed ? 'text-gray-900' : 'blur-sm text-gray-400'
          }`}
        >
          {isRevealed ? data : '••••••••'}
        </p>
      </div>

      <button
        onClick={() => setIsRevealed(!isRevealed)}
        className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-lg"
        aria-label={isRevealed ? 'Hide' : 'Reveal'}
      >
        {isRevealed ? '👁️‍🗨️' : '🙈'}
      </button>
    </motion.div>
  );
};
