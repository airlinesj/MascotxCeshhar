const express = require('express');
const mockData = require('../utils/mockData');

const router = express.Router();

/**
 * POST /api/user/register
 * Creates a new user health profile
 */
router.post('/register', async (req, res) => {
  try {
    const { userId, email, university, latitude, longitude, covertModeEnabled } = req.body;

    if (!userId || !email || !university) {
      return res.status(400).json({
        error: 'userId, email, and university are required'
      });
    }

    const newUser = mockData.getOrCreateUser(userId);
    newUser.email = email;
    newUser.university = university;
    newUser.covertModeEnabled = covertModeEnabled !== false;
    newUser.createdAt = new Date();

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      userId: newUser.userId
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/user/profile/:userId
 * Retrieves user profile (non-sensitive data)
 */
router.get('/profile/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const userProfile = mockData.getOrCreateUser(userId);

    // Return profile without encrypted data
    const { encryptedPrescription, auditHash, ...safeProfile } = userProfile;

    res.status(200).json({
      success: true,
      profile: safeProfile
    });
  } catch (error) {
    console.error('Profile retrieval error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * PUT /api/user/settings/:userId
 * Updates user preferences
 */
router.put('/settings/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { reminderFrequency, preferredReminderTime, covertModeEnabled, privacySettings } = req.body;

    const userProfile = mockData.getOrCreateUser(userId);

    if (reminderFrequency) userProfile.reminderFrequency = reminderFrequency;
    if (preferredReminderTime) userProfile.preferredReminderTime = preferredReminderTime;
    if (typeof covertModeEnabled === 'boolean') userProfile.covertModeEnabled = covertModeEnabled;
    if (privacySettings) userProfile.privacySettings = { ...userProfile.privacySettings, ...privacySettings };

    res.status(200).json({
      success: true,
      message: 'Settings updated',
      settings: {
        reminderFrequency: userProfile.reminderFrequency,
        preferredReminderTime: userProfile.preferredReminderTime,
        covertModeEnabled: userProfile.covertModeEnabled
      }
    });
  } catch (error) {
    console.error('Settings update error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * PUT /api/user/context/:userId
 * Adds or updates lifestyle context
 */
router.put('/context/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { type, startDate, endDate, notes } = req.body;

    if (!type) {
      return res.status(400).json({ error: 'Context type is required' });
    }

    const userProfile = mockData.getOrCreateUser(userId);

    if (!Array.isArray(userProfile.lifestyleContext)) {
      userProfile.lifestyleContext = [];
    }
    userProfile.lifestyleContext.push({
      type,
      startDate: startDate || new Date(),
      endDate,
      notes
    });

    res.status(200).json({
      success: true,
      message: `Context '${type}' added`,
      context: userProfile.lifestyleContext
    });
  } catch (error) {
    console.error('Context update error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/user/health-insights/:userId
 * Returns smart insights based on lifestyle and adherence
 */
router.get('/health-insights/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const userProfile = mockData.getOrCreateUser(userId);

    // Generate insights based on lifestyle context
    const insights = [];
    const currentContext = (userProfile.lifestyleContext || []).filter(
      c => new Date(c.startDate) <= new Date() && (!c.endDate || new Date(c.endDate) >= new Date())
    );

    // Check for exam week
    const hasExam = currentContext.some(c => c.type === 'exam-week');
    if (hasExam) {
      insights.push({
        type: 'reminder-time-change',
        message: 'Upcoming Exam Period Detected: Suggested reminder time changed to 6 AM',
        priority: 'high',
        actionable: true
      });
    }

    // Check for travel
    const hasTravel = currentContext.some(c => c.type === 'travel');
    if (hasTravel) {
      insights.push({
        type: 'travel-alert',
        message: 'Travel detected: Ensure you have enough medication supply',
        priority: 'high',
        actionable: true
      });
    }

    // Adherence insight
    if (userProfile.adherenceScore > 80) {
      insights.push({
        type: 'positive-trend',
        message: `Great adherence! You've maintained a ${userProfile.currentStreak}-day streak`,
        priority: 'medium',
        actionable: false
      });
    }

    insights.push({
      type: 'streak-status',
      current: userProfile.currentStreak,
      longest: userProfile.longestStreak,
      healthPoints: userProfile.healthPoints,
      adherencePercentage: userProfile.adherenceScore
    });

    res.status(200).json({
      success: true,
      insights
    });
  } catch (error) {
    console.error('Health insights error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
