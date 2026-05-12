'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiArrowRight, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuthStore } from '@/context/authStore';

interface LoginProps {
  onSuccess?: () => void;
}

export const LoginModal = ({ onSuccess }: LoginProps) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const { login, signup, isLoading } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (mode === 'login') {
        if (!email || !password) {
          setError('Please fill in all fields');
          return;
        }
        await login(email, password);
      } else {
        if (!email || !password || !name) {
          setError('Please fill in all fields');
          return;
        }
        await signup(email, password, name);
      }
      onSuccess?.();
    } catch (err) {
      setError('Authentication failed. Please try again.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-md p-5 sm:p-8"
      >
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-3xl sm:text-4xl font-black text-safevoice-secondary mb-1 sm:mb-2">🛡️</h2>
          <h1 className="text-2xl sm:text-3xl font-black text-safevoice-secondary dark:text-safevoice-teal-300 mb-1 sm:mb-2">SafeVoice</h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            {mode === 'login' ? 'Welcome Back' : 'Join Our Community'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          {/* Name Field (Signup Only) */}
          {mode === 'signup' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-safevoice-primary dark:focus:border-safevoice-teal-400 focus:outline-none transition text-gray-800 placeholder-gray-400 dark:placeholder-gray-500 text-sm sm:text-base"
              />
            </motion.div>
          )}

          {/* Email Field */}
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Email Address
            </label>
            <div className="relative">
              <FiMail className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-safevoice-primary text-sm sm:text-base" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-safevoice-primary dark:focus:border-safevoice-teal-400 focus:outline-none transition text-gray-800 placeholder-gray-400 dark:placeholder-gray-500 text-sm sm:text-base"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-safevoice-primary text-sm sm:text-base" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-2 sm:py-3 rounded-lg sm:rounded-xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-safevoice-primary dark:focus:border-safevoice-teal-400 focus:outline-none transition text-gray-800 placeholder-gray-400 dark:placeholder-gray-500 text-sm sm:text-base"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-safevoice-primary dark:text-safevoice-teal-400 hover:text-safevoice-secondary dark:hover:text-safevoice-teal-300 transition text-sm sm:text-base"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-300 px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-xs sm:text-sm"
            >
              {error}
            </motion.div>
          )}

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-safevoice-primary to-safevoice-secondary text-white font-bold py-2 sm:py-3 rounded-lg sm:rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-4 sm:w-5 h-4 sm:h-5 border-2 border-white border-t-transparent rounded-full"
              />
            ) : (
              <>
                {mode === 'login' ? 'Sign In' : 'Create Account'}
                <FiArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
              </>
            )}
          </motion.button>

          {/* Demo Credentials Notice */}
          {mode === 'login' && (
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
              Demo: Use any email and password to continue
            </p>
          )}
        </form>

        {/* Mode Toggle */}
        <div className="mt-4 sm:mt-6 text-center border-t border-gray-200 dark:border-gray-700 pt-4 sm:pt-6">
          <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => {
                setMode(mode === 'login' ? 'signup' : 'login');
                setError('');
              }}
              className="text-safevoice-primary dark:text-safevoice-teal-300 font-bold hover:text-safevoice-secondary dark:hover:text-safevoice-teal-100 transition"
            >
              {mode === 'login' ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>

        {/* Privacy Notice */}
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-3 sm:mt-4">
          🔒 Your information is encrypted and kept private. We never share your data.
        </p>
      </motion.div>
    </motion.div>
  );
};
