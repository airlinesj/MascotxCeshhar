'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { FiEye, FiEyeOff, FiLock, FiTrendingUp, FiAward } from 'react-icons/fi';

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
}

export const GamifiedProgress = () => {
  const [showDetails, setShowDetails] = useState(false);
  const [privacyHidden, setPrivacyHidden] = useState(true);

  const achievements: Achievement[] = [
    {
      id: 'first_steps',
      name: 'First Steps',
      description: 'Ask your first question',
      icon: '👣',
      unlocked: true,
      progress: 100,
    },
    {
      id: 'knowledge_seeker',
      name: 'Knowledge Seeker',
      description: 'Ask 10 questions',
      icon: '📚',
      unlocked: true,
      progress: 100,
    },
    {
      id: 'health_advocate',
      name: 'Health Advocate',
      description: 'Ask 25 questions',
      icon: '💪',
      unlocked: false,
      progress: 45,
    },
    {
      id: 'wellness_warrior',
      name: 'Wellness Warrior',
      description: 'Ask 50 questions',
      icon: '⚔️',
      unlocked: false,
      progress: 22,
    },
    {
      id: 'privacy_champion',
      name: 'Privacy Champion',
      description: 'Use Covert Mode 10 times',
      icon: '🔐',
      unlocked: true,
      progress: 100,
    },
    {
      id: 'service_finder',
      name: 'Service Finder',
      description: 'Find 3 nearby clinics',
      icon: '🏥',
      unlocked: false,
      progress: 66,
    },
  ];

  const streakDays = 7;
  const totalPoints = 2450;
  const nextLevel = 5000;
  const levelProgress = (totalPoints / nextLevel) * 100;

  return (
    <div className="space-y-6">
      {/* Privacy Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-safevoice-teal-100 to-safevoice-coral-100 rounded-2xl p-4 md:p-6 border-2 border-dashed border-safevoice-primary"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <FiLock className="text-safevoice-primary text-xl" />
            <h3 className="text-lg font-bold text-safevoice-secondary">
              Your Progress (Privacy Protected)
            </h3>
          </div>
          <button
            onClick={() => setPrivacyHidden(!privacyHidden)}
            className="p-2 hover:bg-white/50 rounded-lg transition"
          >
            {privacyHidden ? (
              <FiEye className="text-safevoice-primary text-xl" />
            ) : (
              <FiEyeOff className="text-safevoice-primary text-xl" />
            )}
          </button>
        </div>
        <p className="text-sm text-gray-600">
          🔒 Your data is encrypted. Click the eye icon to reveal stats.
        </p>
      </motion.div>

      {/* Main Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Level Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl p-6 text-white shadow-lg"
        >
          <p className="text-sm font-semibold opacity-90">Level</p>
          <p className="text-4xl font-black">
            {privacyHidden ? '•••' : '12'}
          </p>
          <div className="mt-3 h-2 bg-white/30 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: privacyHidden ? '0%' : `${levelProgress}%` }}
              transition={{ duration: 1, delay: 0.3 }}
              className="h-full bg-white"
            />
          </div>
          <p className="text-xs mt-1 opacity-75">
            {privacyHidden ? '···/···' : `${totalPoints}/${nextLevel}`}
          </p>
        </motion.div>

        {/* Streak Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <p className="text-sm font-semibold opacity-90">Streak 🔥</p>
          <p className="text-4xl font-black">
            {privacyHidden ? '•••' : `${streakDays}d`}
          </p>
          <p className="text-xs mt-3 opacity-75">Keep it going!</p>
        </motion.div>

        {/* Questions Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <p className="text-sm font-semibold opacity-90">Questions</p>
          <p className="text-4xl font-black">
            {privacyHidden ? '•••' : '23'}
          </p>
          <p className="text-xs mt-3 opacity-75">Keep learning</p>
        </motion.div>

        {/* Points Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <p className="text-sm font-semibold opacity-90">Points</p>
          <p className="text-4xl font-black">
            {privacyHidden ? '•••' : totalPoints.toLocaleString()}
          </p>
          <p className="text-xs mt-3 opacity-75">Great job!</p>
        </motion.div>
      </div>

      {/* Achievements Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-black text-safevoice-secondary flex items-center gap-2">
            <FiAward className="text-2xl" />
            Achievements
          </h3>
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-sm text-safevoice-primary font-bold hover:text-safevoice-secondary transition"
          >
            {showDetails ? 'Hide' : 'View All'}
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + idx * 0.05 }}
              whileHover={{ y: -5 }}
              className={`rounded-2xl p-5 text-center border-2 transition ${
                achievement.unlocked
                  ? 'bg-gradient-to-br from-yellow-100 to-amber-100 border-yellow-400 shadow-lg'
                  : 'bg-gray-100 border-gray-300 opacity-60'
              }`}
            >
              <motion.div
                animate={achievement.unlocked ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 2, repeat: Infinity, delay: idx * 0.1 }}
                className="text-3xl mb-2"
              >
                {achievement.icon}
              </motion.div>
              <p className="font-bold text-sm text-gray-800 mb-1">
                {achievement.name}
              </p>
              {showDetails && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-2 text-xs text-gray-600"
                >
                  <p>{achievement.description}</p>
                  <div className="mt-2 h-1.5 bg-gray-300 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${achievement.progress}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className={`h-full ${
                        achievement.unlocked ? 'bg-green-500' : 'bg-blue-500'
                      }`}
                    />
                  </div>
                  <p className="mt-1">{achievement.progress}%</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="bg-gradient-to-r from-safevoice-primary/10 to-safevoice-secondary/10 rounded-2xl p-6 border-2 border-safevoice-primary border-dashed text-center"
      >
        <TrendingUp className="inline-block text-safevoice-primary text-2xl mb-2" />
        <p className="text-gray-700 font-semibold mb-3">
          Unlock more achievements by exploring health topics and finding clinics!
        </p>
        <button className="bg-gradient-to-r from-safevoice-primary to-safevoice-secondary text-white font-bold px-6 py-2 rounded-lg hover:shadow-lg transition-all">
          Continue Learning
        </button>
      </motion.div>
    </div>
  );
};

const TrendingUp = FiTrendingUp;
