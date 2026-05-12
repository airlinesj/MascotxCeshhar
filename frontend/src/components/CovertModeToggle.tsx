import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface CovertModeToggleProps {
  isEnabled: boolean;
  onChange: (enabled: boolean) => void;
}

export const CovertModeToggle = ({ isEnabled, onChange }: CovertModeToggleProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <motion.button
      onClick={() => onChange(!isEnabled)}
      className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-r from-safevoice-primary to-safevoice-secondary text-white shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center z-40 text-3xl"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      title={isEnabled ? 'Disable Covert Mode' : 'Enable Covert Mode'}
    >
      {isEnabled ? (
        <motion.div
          initial={{ rotate: -180, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          🌙
        </motion.div>
      ) : (
        <motion.div
          initial={{ rotate: 180, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          ☀️
        </motion.div>
      )}
    </motion.button>
  );
};
