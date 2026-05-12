'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

interface HubOption {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  color: string;
  gradient: string;
}

const HUB_OPTIONS: HubOption[] = [
  {
    id: 'chatbot',
    title: 'AI Decision Aid',
    description: 'Talk to SafeVoice AI about prevention options, side effects, and access. Ask anything in a judgment-free space.',
    icon: '🤖',
    href: '/dashboard',
    color: 'from-safevoice-teal-500',
    gradient: 'to-safevoice-secondary'
  },
  {
    id: 'directory',
    title: 'Prevention Directory',
    description: 'Explore PrEP, PEP, contraceptives, and other options with detailed information on usage, effectiveness, and costs.',
    icon: '📚',
    href: '/dashboard',
    color: 'from-safevoice-coral-500',
    gradient: 'to-safevoice-coral-600'
  },
  {
    id: 'services',
    title: 'Find Services',
    description: 'Locate confidential health services near your campus. Filter by location and available services.',
    icon: '🏥',
    href: '/dashboard',
    color: 'from-safevoice-primary',
    gradient: 'to-safevoice-teal-400'
  }
];

export const SmartDecisionHub = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <motion.div
      className="w-full space-y-12"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Hero Section */}
      <motion.div variants={itemVariants} className="text-center space-y-4 px-4 sm:px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-safevoice-secondary via-safevoice-primary to-safevoice-teal-400 dark:from-safevoice-teal-300 dark:via-safevoice-teal-200 dark:to-safevoice-teal-100"
        >
          Welcome to SafeVoice mHealth
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-base sm:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed"
        >
          Your private, judgment-free guide to sexual and reproductive health decisions. 
          Whether you're exploring HIV prevention, contraception, or general wellness—we're here to help.
        </motion.p>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-6 text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300"
        >
          <div className="flex items-center gap-2">
            <span className="text-lg sm:text-2xl">🔒</span>
            <span>100% Confidential</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg sm:text-2xl">✅</span>
            <span>Evidence-Based</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg sm:text-2xl">🎓</span>
            <span>Student-Focused</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Hub Cards */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 px-4 sm:px-6"
      >
        {HUB_OPTIONS.map((option, index) => (
          <motion.div
            key={option.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
          >
            <Link href="/dashboard" className="block h-full group">
              <motion.div
                className={`h-full glass-card p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br ${option.color} ${option.gradient} dark:from-gray-700 dark:to-gray-800 relative overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer`}
                whileHover={{
                  boxShadow: '0 20px 40px rgba(20, 184, 166, 0.2)'
                }}
              >
                {/* Background decoration - more opaque for text contrast */}
                <div className="absolute top-0 right-0 w-32 sm:w-40 h-32 sm:h-40 bg-white dark:bg-white/10 opacity-20 dark:opacity-10 rounded-full -mr-16 sm:-mr-20 -mt-16 sm:-mt-20 group-hover:scale-110 transition-transform duration-300"></div>

                {/* Content */}
                <div className="relative z-10">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                    className="text-5xl sm:text-6xl mb-3 sm:mb-4"
                  >
                    {option.icon}
                  </motion.div>

                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-3 sm:mb-4 text-left drop-shadow-sm">
                    {option.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-800 dark:text-gray-200 font-semibold md:font-bold leading-relaxed mb-4 sm:mb-6 text-left drop-shadow-sm">
                    {option.description}
                  </p>

                  <motion.div
                    className="flex items-center gap-2 text-white dark:text-gray-100 font-bold text-sm sm:text-base group-hover:gap-3 transition-all drop-shadow-md"
                    whileHover={{ x: 4 }}
                  >
                    <span>Explore</span>
                    <FiArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                  </motion.div>
                </div>

                {/* Animated border */}
                <motion.div
                  className="absolute inset-0 rounded-2xl sm:rounded-3xl border-2 border-white/20"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA Section */}
      <motion.div
        variants={itemVariants}
        className="glass-card p-6 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-safevoice-teal-100 to-safevoice-coral-100 dark:from-gray-700 dark:to-gray-800 text-center space-y-4 sm:space-y-6 mx-4 sm:mx-6"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-safevoice-secondary dark:text-safevoice-teal-300">
          Ready to Make an Informed Decision?
        </h2>
        <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 max-w-xl mx-auto leading-relaxed">
          Start your journey with SafeVoice today. Whether you're exploring prevention options, 
          seeking information about contraception, or just curious—we're here to support you.
        </p>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            href="/dashboard"
            className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-safevoice-primary to-safevoice-secondary text-white font-bold text-sm sm:text-base rounded-xl sm:rounded-2xl hover:shadow-xl transition-shadow"
          >
            Enter Dashboard →
          </Link>
        </motion.div>
      </motion.div>

      {/* Features Grid */}
      <motion.div variants={itemVariants} className="space-y-4 px-4 sm:px-6">
        <h3 className="text-xl sm:text-2xl font-bold text-safevoice-secondary dark:text-safevoice-teal-300 text-center">
          Why Choose SafeVoice?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {[
            { icon: '🗣️', title: 'Voice & Text Support', desc: 'Record or type your questions—whatever feels comfortable' },
            { icon: '🎯', title: 'Personalized Info', desc: 'Get answers tailored to your specific situation' },
            { icon: '💰', title: 'Cost Transparency', desc: 'Know your options and what they cost upfront' },
            { icon: '📱', title: 'Mobile-First Design', desc: 'Access information anytime, anywhere from your phone' }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="glass-card p-4 sm:p-5 flex gap-3 sm:gap-4 rounded-lg sm:rounded-xl bg-white/50 dark:bg-gray-800/50 hover:bg-white/80 dark:hover:bg-gray-700/50 transition-colors"
            >
              <span className="text-2xl sm:text-3xl flex-shrink-0">{feature.icon}</span>
              <div className="min-w-0">
                <h4 className="font-bold text-sm sm:text-base text-safevoice-secondary dark:text-safevoice-teal-300">{feature.title}</h4>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-400 leading-snug">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Privacy Notice */}
      <motion.div
        variants={itemVariants}
        className="glass-card p-6 border-l-4 border-safevoice-primary bg-safevoice-teal-50/50 rounded-2xl"
      >
        <p className="text-sm text-safevoice-secondary">
          <strong>🔐 Your Privacy is Sacred:</strong> SafeVoice uses end-to-end encryption and never stores 
          identifying information with your health data. You can use this platform completely anonymously. 
          No data is shared with third parties without your explicit consent.
        </p>
      </motion.div>
    </motion.div>
  );
};
