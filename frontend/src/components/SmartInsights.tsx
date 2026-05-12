import { motion } from 'framer-motion';

interface SmartInsightsProps {
  insights: any[];
  covertMode: boolean;
}

export const SmartInsights = ({ insights, covertMode }: SmartInsightsProps) => {
  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'reminder-time-change':
        return '⚡';
      case 'travel-alert':
        return '📈';
      case 'positive-trend':
        return '🏆';
      default:
        return '🔥';
    }
  };

  const streakData = insights.find((i) => i.type === 'streak-status');
  const actionableInsights = insights.filter((i) => i.type !== 'streak-status');

  return (
    <div className="space-y-4">
      {/* Streak & Health Points */}
      {streakData && (
        <motion.div
          className="grid grid-cols-3 gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="p-3 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg border border-orange-200">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">🔥</span>
              <span className="text-xs font-semibold text-orange-700">Streak</span>
            </div>
            <p className="text-2xl font-bold text-orange-600">{streakData.current}</p>
            <p className="text-xs text-orange-600">
              Best: {streakData.longest}
            </p>
          </div>

          <div className="p-3 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">🏆</span>
              <span className="text-xs font-semibold text-purple-700">Health</span>
            </div>
            <p className="text-2xl font-bold text-purple-600">{streakData.healthPoints}</p>
            <p className="text-xs text-purple-600">Points earned</p>
          </div>

          <div className="p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">📈</span>
              <span className="text-xs font-semibold text-green-700">Adherence</span>
            </div>
            <p className="text-2xl font-bold text-green-600">{streakData.adherencePercentage}</p>
            <p className="text-xs text-green-600">Consistency</p>
          </div>
        </motion.div>
      )}

      {/* Actionable Insights */}
      {actionableInsights.map((insight, idx) => (
        <motion.div
          key={idx}
          className={`p-4 rounded-lg border-2 ${
            insight.priority === 'high'
              ? 'border-red-300 bg-red-50'
              : insight.priority === 'medium'
              ? 'border-yellow-300 bg-yellow-50'
              : 'border-blue-300 bg-blue-50'
          }`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.1 }}
        >
          <div className="flex gap-3">
            <div
              className={`text-2xl ${
                insight.priority === 'high'
                  ? 'text-red-600'
                  : insight.priority === 'medium'
                  ? 'text-yellow-600'
                  : 'text-blue-600'
              }`}
            >
              {getInsightIcon(insight.type)}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">
                {covertMode && insight.type === 'reminder-time-change'
                  ? 'Upcoming Important Period'
                  : insight.message}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                {covertMode ? 'Adjust your wellness routine accordingly' : 'Action recommended'}
              </p>
            </div>
          </div>
        </motion.div>
      ))}

      {actionableInsights.length === 0 && (
        <div className="p-4 text-center text-gray-500 text-sm">
          ✓ No urgent insights right now. Keep up the great work!
        </div>
      )}
    </div>
  );
};
