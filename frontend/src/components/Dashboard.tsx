'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiLogOut, FiArrowLeft } from 'react-icons/fi';
import { useAppStore } from '@/context/appStore';
import { useAuthStore } from '@/context/authStore';
import { ChatInterface } from './ChatInterface';
import { PreventionDirectory } from './PreventionDirectory';
import { ServiceDirectory } from './ServiceDirectory';
import { GamifiedAdherence } from './GamifiedAdherence';
import { SkeletonLoader } from './SkeletonLoader';

interface Tab {
  id: string;
  label: string;
  icon: string;
  component: React.ReactNode;
}

interface DashboardProps {
  covertMode?: boolean;
  onLogout?: () => void;
}

export const Dashboard = ({ covertMode = true, onLogout }: DashboardProps) => {
  const { userProfile, adherenceStats, covertMode: globalCovertMode } = useAppStore();
  const { user, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState('chatbot');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const handleLogout = () => {
    logout();
    onLogout?.();
  };

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => {
      window.removeEventListener('resize', checkMobile);
      clearTimeout(timer);
    };
  }, []);

  const tabs: Tab[] = [
    {
      id: 'chatbot',
      label: globalCovertMode ? 'Health Chat' : 'AI Advisor',
      icon: '🤖',
      component: <ChatInterface covertMode={globalCovertMode} />
    },
    {
      id: 'directory',
      label: globalCovertMode ? 'Wellness Options' : 'Prevention Guide',
      icon: '📚',
      component: <PreventionDirectory />
    },
    {
      id: 'services',
      label: globalCovertMode ? 'Nearby Wellness' : 'Find Clinics',
      icon: '🏥',
      component: <ServiceDirectory />
    },
    {
      id: 'adherence',
      label: 'My Progress',
      icon: '📈',
      component: <GamifiedAdherence />
    }
  ];

  const sidebarVariants = {
    hidden: { x: -400, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.3, ease: 'easeOut' }
    },
    exit: {
      x: -400,
      opacity: 0,
      transition: { duration: 0.2 }
    }
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    },
    exit: {
      opacity: 0,
      y: 20,
      transition: { duration: 0.2 }
    }
  };

  const tabButtonVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
    active: {
      backgroundColor: 'rgba(20, 184, 166, 1)',
      color: 'white'
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-safevoice-teal-50 via-white to-safevoice-coral-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-40 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 shadow-sm"
      >
        <div className="w-full px-3 sm:px-4 md:px-8 lg:px-12 py-3 sm:py-4 flex items-center justify-between">
          {/* Back Button & Logo */}
          <motion.div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <motion.button
              onClick={handleLogout}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 text-safevoice-secondary dark:text-safevoice-teal-400 hover:bg-safevoice-teal-50 dark:hover:bg-gray-700 rounded-lg flex-shrink-0"
              title="Back to Home"
            >
              <FiArrowLeft className="w-5 sm:w-6 h-5 sm:h-6" />
            </motion.button>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="text-2xl sm:text-3xl flex-shrink-0"
            >
              🛡️
            </motion.div>
            <div className="min-w-0">
              <h1 className="font-bold text-lg sm:text-xl text-safevoice-secondary dark:text-safevoice-teal-300 truncate">
                {globalCovertMode ? 'Wellness Hub' : 'SafeVoice mHealth'}
              </h1>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {user ? `Welcome, ${user.name}` : 'Your Private Health Companion'}
              </p>
            </div>
          </motion.div>

          {/* Desktop Tab Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 lg:px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 text-sm lg:text-base ${
                  activeTab === tab.id
                    ? 'bg-safevoice-primary text-white shadow-lg'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-safevoice-teal-50 dark:hover:bg-gray-700'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>{tab.icon}</span>
                <span className="hidden lg:inline">{tab.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 text-safevoice-secondary dark:text-safevoice-teal-300 hover:bg-safevoice-teal-50 dark:hover:bg-gray-700 rounded-lg flex-shrink-0"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <FiX className="w-5 sm:w-6 h-5 sm:h-6" /> : <FiMenu className="w-5 sm:w-6 h-5 sm:h-6" />}
          </motion.button>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="w-full px-3 sm:px-4 md:px-8 lg:px-12 py-6 sm:py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6">
          {/* Desktop Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:block space-y-4 h-fit"
          >
            <motion.div className="bg-white dark:bg-gray-800 p-4 rounded-lg sm:rounded-xl space-y-2 shadow-sm">
              <h3 className="font-bold text-safevoice-secondary dark:text-safevoice-teal-300 mb-4 text-sm sm:text-base">Dashboard</h3>
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-all font-medium flex items-center gap-2 sm:gap-3 text-sm ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-safevoice-primary to-safevoice-teal-400 text-white shadow-lg'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-safevoice-teal-50 dark:hover:bg-gray-700'
                  }`}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-lg sm:text-xl">{tab.icon}</span>
                  <span>{tab.label}</span>
                </motion.button>
              ))}
            </motion.div>

            {/* User Stats Sidebar */}
            {adherenceStats && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white dark:bg-gray-800 p-4 rounded-lg sm:rounded-xl space-y-3 shadow-sm"
              >
                <h3 className="font-bold text-safevoice-secondary dark:text-safevoice-teal-300 text-sm">
                  {user ? `${user.name}'s Progress` : 'Your Progress'}
                </h3>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Streak</p>
                    <p className="text-xl sm:text-2xl font-bold text-safevoice-primary">
                      {adherenceStats.currentStreak || 0} days 🔥
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Health Points</p>
                    <p className="text-xl sm:text-2xl font-bold text-safevoice-secondary dark:text-safevoice-teal-300">
                      {adherenceStats.totalPoints || 0} 🏆
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.aside>

          {/* Mobile Sidebar */}
          <AnimatePresence>
            {sidebarOpen && isMobile && (
              <motion.div
                variants={sidebarVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed left-0 top-16 sm:top-20 z-30 w-56 sm:w-64 h-screen bg-white dark:bg-gray-800 shadow-xl rounded-none overflow-y-auto"
              >
                <div className="p-3 sm:p-4 space-y-2">
                  {tabs.map((tab) => (
                    <motion.button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setSidebarOpen(false);
                      }}
                      className={`w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-all font-medium flex items-center gap-2 sm:gap-3 text-sm ${
                        activeTab === tab.id
                          ? 'bg-safevoice-primary text-white'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-safevoice-teal-50 dark:hover:bg-gray-700'
                      }`}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="text-lg sm:text-xl">{tab.icon}</span>
                      <span>{tab.label}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Content Area */}
          <motion.main className="md:col-span-3 space-y-4 sm:space-y-6">
            {isLoading ? (
              <div className="space-y-3 sm:space-y-4">
                <SkeletonLoader type="card" height="h-60 sm:h-80" />
                <SkeletonLoader type="card" height="h-32 sm:h-40" count={2} />
              </div>
            ) : (
              <>
                {/* Tab Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    {tabs.find((t) => t.id === activeTab)?.component}
                  </motion.div>
                </AnimatePresence>

                {/* Personal Wellness Journey Timeline */}
                {activeTab !== 'adherence' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm"
                  >
                    <h3 className="text-lg sm:text-xl font-bold text-safevoice-secondary dark:text-safevoice-teal-300 mb-4">
                      📅 Your Wellness Timeline
                    </h3>
                    <div className="space-y-4">
                      {[
                        { date: 'Today', event: 'Started your health journey', icon: '🌟' },
                        {
                          date: 'Yesterday',
                          event: 'Explored prevention options',
                          icon: '📚'
                        },
                        {
                          date: '3 days ago',
                          event: 'Found nearby services',
                          icon: '🏥'
                        }
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          className="flex gap-3 sm:gap-4 items-start pb-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                        >
                          <div className="text-xl sm:text-2xl flex-shrink-0">{item.icon}</div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{item.date}</p>
                            <p className="font-semibold text-sm sm:text-base text-safevoice-secondary dark:text-safevoice-teal-300">{item.event}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </>
            )}
          </motion.main>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="border-t border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 mt-8 sm:mt-12"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-8 lg:px-12 py-4 sm:py-6 text-center text-xs sm:text-sm text-gray-600 dark:text-gray-400">
          <p>
            SafeVoice mHealth • 100% Confidential • 🔒 Your data is encrypted and never shared
          </p>
        </div>
      </motion.footer>
    </div>
  );
};
