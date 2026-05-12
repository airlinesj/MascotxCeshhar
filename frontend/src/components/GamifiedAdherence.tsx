import { motion } from 'framer-motion';

interface GamifiedAdherenceProps {
  currentStreak: number;
  longestStreak: number;
  healthPoints: number;
  badges: Array<{ name: string; icon: string }>;
}

export const GamifiedAdherence = ({
  currentStreak,
  longestStreak,
  healthPoints,
  badges
}) => {
  return (
    <div className="space-y-4">
      {/* Streak Section */}
      <motion.div
        className="p-6 bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-xl shadow-lg"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="flex items-center gap-4">
          <motion.div
            animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
            transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
            className="text-5xl"
          >
            🔥
          </motion.div>
          <div>
            <p className="text-sm opacity-90 font-semibold">Current Streak</p>
            <p className="text-4xl font-bold">{currentStreak} days</p>
            <p className="text-sm opacity-75">Best: {longestStreak} days</p>
          </div>
        </div>
      </motion.div>

      {/* Health Points */}
      <motion.div
        className="p-3 sm:p-4 bg-gradient-to-r from-purple-100 dark:from-purple-900/30 to-pink-100 dark:to-pink-900/30 rounded-lg border-2 border-purple-300 dark:border-purple-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl">⭐</span>
            <span className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">Health Points</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400">{healthPoints}</p>
        </div>
        <div className="mt-2 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-400 to-pink-400 dark:from-purple-500 dark:to-pink-500"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((healthPoints / 1000) * 100, 100)}%` }}
            transition={{ duration: 1 }}
          />
        </div>
      </motion.div>

      {/* Badges */}
      {badges && badges.length > 0 && (
        <motion.div
          className="p-3 sm:p-4 bg-white dark:bg-gray-800 rounded-lg border-2 border-yellow-300 dark:border-yellow-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg sm:text-xl">🏆</span>
            <h4 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base">Achievements</h4>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {badges.map((badge, idx) => (
              <motion.div
                key={idx}
                className="p-2 sm:p-3 bg-gradient-to-br from-yellow-50 dark:from-yellow-900/20 to-orange-50 dark:to-orange-900/20 rounded-lg text-center border border-yellow-200 dark:border-yellow-700"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <p className="text-2xl sm:text-3xl mb-1">{badge.icon}</p>
                <p className="text-xs font-bold text-gray-900 dark:text-white">{badge.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Encouragement */}
      <motion.div
        className="p-3 sm:p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border-2 border-safevoice-primary dark:border-safevoice-teal-600 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-xs sm:text-sm font-semibold text-safevoice-dark dark:text-green-300">
          🎯 Keep it up! Log your next dose to extend your streak
        </p>
      </motion.div>
    </div>
  );
};
