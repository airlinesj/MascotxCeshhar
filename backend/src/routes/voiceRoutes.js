const express = require('express');
const HealthNLPParser = require('../nlp/healthParser');
const mockData = require('../utils/mockData');
const EncryptionService = require('../utils/encryption');

const router = express.Router();
const nlpParser = new HealthNLPParser();

// Initialize encryption with key from environment
const encryptionService = new EncryptionService(
  process.env.ENCRYPTION_KEY || 'a'.repeat(64)
);

/**
 * POST /api/voice/process
 * Processes transcribed voice note and extracts medical entities
 */
router.post('/process', async (req, res) => {
  try {
    const { transcription, userId } = req.body;

    if (!transcription || !userId) {
      return res.status(400).json({
        error: 'Transcription and userId are required'
      });
    }

    // Parse the transcription
    const extracted = nlpParser.parseVoiceTranscript(transcription);
    const validation = nlpParser.validateExtraction(extracted);

    // Get or create user
    const userProfile = mockData.getOrCreateUser(userId);

    // Add to voice logs
    if (!userProfile.voiceLogs) userProfile.voiceLogs = [];
    userProfile.voiceLogs.push({
      transcription,
      extractedEntities: {
        medications: extracted.medications,
        dosages: extracted.dosages,
        startDates: extracted.startDates,
        context: extracted.context
      },
      confidence: extracted.confidence,
      processedAt: new Date()
    });

    return res.status(200).json({
      success: true,
      extracted: {
        medications: extracted.medications,
        dosages: extracted.dosages,
        startDates: extracted.startDates,
        context: extracted.context,
        confidence: extracted.confidence
      },
      validation,
      message: validation.isComplete
        ? 'Prescription data fully extracted'
        : 'Some data may need manual confirmation'
    });
  } catch (error) {
    console.error('Voice processing error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/voice/confirm-prescription
 * Confirms and stores encrypted prescription data
 */
router.post('/confirm-prescription', async (req, res) => {
  try {
    const { userId, medications, dosage, startDate } = req.body;

    if (!userId || !medications || !dosage) {
      return res.status(400).json({
        error: 'userId, medications, and dosage are required'
      });
    }

    const userProfile = mockData.getOrCreateUser(userId);

    // Create prescription object
    const prescriptionData = {
      medications: Array.isArray(medications) ? medications : [medications],
      dosage,
      startDate: startDate || new Date(),
      confirmedAt: new Date(),
      reminderFrequency: userProfile.reminderFrequency
    };

    // Encrypt prescription (for demo, store encrypted)
    const encrypted = encryptionService.encryptObject(prescriptionData);
    userProfile.encryptedPrescription = encrypted;

    // Log intake for today
    if (!userProfile.intakeLogs) userProfile.intakeLogs = [];
    userProfile.intakeLogs.push({
      date: new Date(),
      medicationName: medications,
      dosage,
      confirmed: true,
      method: 'voice',
      timestamp: new Date()
    });

    // Update adherence score
    userProfile.adherenceScore = Math.min(userProfile.adherenceScore + 5, 100);
    userProfile.healthPoints = Math.min(userProfile.healthPoints + 10, 9999);
    userProfile.currentStreak = (userProfile.currentStreak || 0) + 1;
    if (userProfile.currentStreak > (userProfile.longestStreak || 0)) {
      userProfile.longestStreak = userProfile.currentStreak;
    }

    res.status(200).json({
      success: true,
      message: 'Prescription confirmed and encrypted',
      healthPoints: userProfile.healthPoints,
      adherenceScore: userProfile.adherenceScore,
      currentStreak: userProfile.currentStreak
    });
  } catch (error) {
    console.error('Prescription confirmation error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/voice/prescription/:userId
 * Retrieves and decrypts user's prescription
 */
router.get('/prescription/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const userProfile = mockData.getOrCreateUser(userId);

    if (!userProfile.encryptedPrescription) {
      return res.status(404).json({ error: 'No prescription on file' });
    }

    // Decrypt prescription
    const decrypted = encryptionService.decryptObject(userProfile.encryptedPrescription);

    res.status(200).json({
      success: true,
      prescription: decrypted
    });
  } catch (error) {
    console.error('Prescription retrieval error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/voice/log-intake
 * Logs medication intake
 */
router.post('/log-intake', async (req, res) => {
  try {
    const { userId, medicationName, dosage, method } = req.body;

    if (!userId || !medicationName) {
      return res.status(400).json({
        error: 'userId and medicationName are required'
      });
    }

    const userProfile = mockData.getOrCreateUser(userId);

    // Add intake log
    if (!userProfile.intakeLogs) userProfile.intakeLogs = [];
    userProfile.intakeLogs.push({
      date: new Date(),
      medicationName,
      dosage: dosage || 'default',
      confirmed: true,
      method: method || 'manual',
      timestamp: new Date()
    });

    // Increase adherence
    userProfile.adherenceScore = Math.min(userProfile.adherenceScore + 3, 100);
    userProfile.healthPoints = (userProfile.healthPoints || 0) + 5;
    userProfile.currentStreak = (userProfile.currentStreak || 0) + 1;

    if (userProfile.currentStreak > (userProfile.longestStreak || 0)) {
      userProfile.longestStreak = userProfile.currentStreak;
    }

    res.status(200).json({
      success: true,
      message: 'Intake logged successfully',
      streak: userProfile.currentStreak,
      healthPoints: userProfile.healthPoints,
      adherenceScore: userProfile.adherenceScore
    });
  } catch (error) {
    console.error('Intake logging error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
