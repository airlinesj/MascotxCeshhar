'use client';

import { motion } from 'framer-motion';

interface SkeletonLoaderProps {
  type?: 'card' | 'line' | 'circle' | 'text-block';
  count?: number;
  width?: string;
  height?: string;
  className?: string;
}

export const SkeletonLoader = ({
  type = 'card',
  count = 1,
  width = 'w-full',
  height = 'h-48',
  className = ''
}: SkeletonLoaderProps) => {
  const shimmerVariants = {
    initial: { backgroundPosition: '0% 50%' },
    animate: {
      backgroundPosition: '100% 50%',
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'linear'
      }
    }
  };

  const renderSkeleton = () => {
    switch (type) {
      case 'card':
        return (
          <motion.div
            variants={shimmerVariants}
            initial="initial"
            animate="animate"
            className={`${width} ${height} rounded-2xl bg-gradient-to-r from-safevoice-teal-100 via-safevoice-teal-50 to-safevoice-teal-100 bg-[length:200%_100%] shadow-md ${className}`}
          />
        );
      case 'circle':
        return (
          <motion.div
            variants={shimmerVariants}
            initial="initial"
            animate="animate"
            className={`w-16 h-16 rounded-full bg-gradient-to-r from-safevoice-teal-100 via-safevoice-teal-50 to-safevoice-teal-100 bg-[length:200%_100%] ${className}`}
          />
        );
      case 'line':
        return (
          <motion.div
            variants={shimmerVariants}
            initial="initial"
            animate="animate"
            className={`${width} h-2 rounded-full bg-gradient-to-r from-safevoice-teal-100 via-safevoice-teal-50 to-safevoice-teal-100 bg-[length:200%_100%] ${className}`}
          />
        );
      case 'text-block':
        return (
          <div className="space-y-2">
            <motion.div
              variants={shimmerVariants}
              initial="initial"
              animate="animate"
              className={`${width} h-3 rounded-full bg-gradient-to-r from-safevoice-teal-100 via-safevoice-teal-50 to-safevoice-teal-100 bg-[length:200%_100%]`}
            />
            <motion.div
              variants={shimmerVariants}
              initial="initial"
              animate="animate"
              className={`${width} h-3 rounded-full bg-gradient-to-r from-safevoice-teal-100 via-safevoice-teal-50 to-safevoice-teal-100 bg-[length:200%_100%]`}
              style={{ width: '80%' }}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.1 }}
        >
          {renderSkeleton()}
        </motion.div>
      ))}
    </div>
  );
};
