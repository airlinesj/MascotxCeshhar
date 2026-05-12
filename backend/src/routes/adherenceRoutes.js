const express = require('express');
const mockData = require('../utils/mockData');

const router = express.Router();

/**
 * GET /api/adherence/stats/:userId
 * Retrieves adherence and gamification stats
 */
router.get('/stats/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    // Get user from mock data
    const userProfile = mockData.getOrCreateUser(userId);

    if (!userProfile) {
      return res.status(404).json({ error: 'User profile not found' });
    }

    // Calculate weekly stats (from intakeLogs if available)
    const intakeLogs = userProfile.intakeLogs || [];
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const weeklyIntakes = intakeLogs.filter(
      log => new Date(log.date) >= oneWeekAgo
    ).length;

    // Calculate monthly stats
    const oneMonthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const monthlyIntakes = intakeLogs.filter(
      log => new Date(log.date) >= oneMonthAgo
    ).length;

    res.status(200).json({
      success: true,
      stats: {
        adherenceScore: userProfile.adherenceScore,
        currentStreak: userProfile.currentStreak,
        longestStreak: userProfile.longestStreak,
        healthPoints: userProfile.healthPoints,
        weeklyIntakes,
        monthlyIntakes,
        totalIntakes: intakeLogs.length,
        badges: generateBadges(userProfile)
      }
    });
  } catch (error) {
    console.error('Adherence stats error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/adherence/history/:userId
 * Gets intake history
 */
router.get('/history/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 30 } = req.query;

    const userProfile = mockData.getOrCreateUser(userId);

    if (!userProfile) {
      return res.status(404).json({ error: 'User profile not found' });
    }

    const intakeLogs = userProfile.intakeLogs || [];
    const history = intakeLogs
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, parseInt(limit));

    res.status(200).json({
      success: true,
      history
    });
  } catch (error) {
    console.error('History retrieval error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/adherence/log
 * Log an intake
 */
router.post('/log', async (req, res) => {
  try {
    const { userId, medicationId, timestamp, notes } = req.body;

    if (!userId || !medicationId) {
      return res.status(400).json({
        error: 'userId and medicationId are required'
      });
    }

    const userProfile = mockData.getOrCreateUser(userId);

    // Add intake log
    if (!userProfile.intakeLogs) {
      userProfile.intakeLogs = [];
    }

    const intakeLog = {
      id: `intake-${Date.now()}`,
      medicationId,
      date: timestamp || new Date(),
      notes,
      confirmed: true
    };

    userProfile.intakeLogs.push(intakeLog);

    // Update health points and streaks (simple implementation)
    userProfile.healthPoints = (userProfile.healthPoints || 0) + 10;
    userProfile.adherenceScore = Math.min(100, (userProfile.adherenceScore || 0) + 1);

    res.status(201).json({
      success: true,
      message: 'Intake logged successfully',
      intakeLog,
      updatedStats: {
        healthPoints: userProfile.healthPoints,
        adherenceScore: userProfile.adherenceScore,
        currentStreak: userProfile.currentStreak
      }
    });
  } catch (error) {
    console.error('Intake logging error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/adherence/update-streak/:userId
 * Updates the current streak
 */
router.post('/update-streak/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { days = 1 } = req.body;

    const userProfile = mockData.getOrCreateUser(userId);

    userProfile.currentStreak = (userProfile.currentStreak || 0) + days;
    userProfile.longestStreak = Math.max(userProfile.longestStreak || 0, userProfile.currentStreak);

    res.status(200).json({
      success: true,
      message: 'Streak updated',
      currentStreak: userProfile.currentStreak,
      longestStreak: userProfile.longestStreak,
      badges: generateBadges(userProfile)
    });
  } catch (error) {
    console.error('Streak update error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Helper function to generate badges based on achievements
 */
function generateBadges(userProfile) {
  const badges = [];

  if (userProfile.currentStreak >= 7) {
    badges.push({ name: 'Week Warrior', icon: '🔥', earned: true });
  }
  if (userProfile.currentStreak >= 30) {
    badges.push({ name: 'Month Master', icon: '⭐', earned: true });
  }
  if (userProfile.currentStreak >= 100) {
    badges.push({ name: 'Century Club', icon: '💯', earned: true });
  }
  if (userProfile.adherenceScore >= 90) {
    badges.push({ name: 'Perfect Score', icon: '✅', earned: true });
  }
  if (userProfile.healthPoints >= 500) {
    badges.push({ name: 'Health Champion', icon: '🏆', earned: true });
  }
  if (userProfile.longestStreak >= 50) {
    badges.push({ name: 'Persistent', icon: '💪', earned: true });
  }

  return badges;
}

module.exports = router;
