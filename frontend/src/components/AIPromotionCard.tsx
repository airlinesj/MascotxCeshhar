'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiArrowRight, FiTrendingUp, FiCheck } from 'react-icons/fi';

interface AIPromotionCardProps {
  onSignupClick?: () => void;
}

export const AIPromotionCard = ({ onSignupClick }: AIPromotionCardProps) => {
  const features = [
    { icon: '🤖', text: 'AI-Powered Advice' },
    { icon: '⚡', text: 'Instant Answers' },
    { icon: '🔒', text: '100% Private' },
    { icon: '💡', text: 'Evidence-Based' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: '-100px' }}
      className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-safevoice-primary dark:from-safevoice-teal-900 via-safevoice-teal-400 dark:via-safevoice-teal-800 to-safevoice-secondary dark:to-safevoice-teal-900 p-6 sm:p-8 md:p-12 shadow-2xl"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -mr-48 -mt-48"
        />
        <motion.div
          animate={{
            scale: [1, 0.8, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full -ml-40 -mb-40"
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4 inline-block"
          >
            🤖
          </motion.div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-2 sm:mb-3">
            Meet Your AI Health Advisor
          </h2>
          <p className="text-white/90 text-sm sm:text-base md:text-lg md:text-xl font-semibold max-w-lg">
            Get instant, confidential answers to your health questions 24/7. Powered by evidence-based medical information.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4 mb-6 sm:mb-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.1 }}
              className="bg-white/10 dark:bg-black/20 backdrop-blur-sm rounded-lg sm:rounded-2xl p-3 sm:p-4 border border-white/20 dark:border-white/10"
            >
              <div className="text-lg sm:text-2xl mb-1 sm:mb-2">{feature.icon}</div>
              <p className="text-white font-semibold text-xs sm:text-sm">{feature.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8 py-4 sm:py-6 border-y border-white/20 dark:border-white/10">
          {[
            { number: '500+', label: 'Questions Answered' },
            { number: '4.9/5', label: 'User Rating' },
            { number: '24/7', label: 'Always Available' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 + idx * 0.1 }}
              className="text-center"
            >
              <p className="text-lg sm:text-2xl md:text-3xl font-black text-white">{stat.number}</p>
              <p className="text-white/80 text-xs sm:text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <button
            onClick={onSignupClick}
            className="w-full md:w-auto bg-white dark:bg-gray-800 text-safevoice-secondary dark:text-safevoice-teal-400 font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-2xl hover:shadow-2xl dark:hover:bg-gray-700 transition-all flex items-center justify-center gap-2 group"
          >
            Start Chatting with AI
            <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </motion.div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-white/20 dark:border-white/10"
        >
          <p className="text-white/80 italic text-xs sm:text-sm">
            "SafeVoice AI helped me understand my options without judgment. I felt heard and informed." 
            <span className="block text-white font-bold mt-2">— Student, University of Zimbabwe</span>
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};
