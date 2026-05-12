const mongoose = require('mongoose');

/**
 * UserHealthProfile Schema
 * Stores encrypted health information with privacy-first design
 */
const UserHealthProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    university: {
      type: String,
      required: true
    },
    campusLocation: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true
      }
    },
    covertModeEnabled: {
      type: Boolean,
      default: true
    },
    // ENCRYPTED FIELDS
    encryptedPrescription: {
      iv: String,
      encryptedData: String,
      authTag: String,
      algorithm: { type: String, default: 'aes-256-gcm' }
    },
    // HEALTH PREFERENCES
    reminderFrequency: {
      type: String,
      enum: ['once-daily', 'twice-daily', 'custom'],
      default: 'once-daily'
    },
    preferredReminderTime: {
      type: String, // Format: HH:MM
      default: '08:00'
    },
    // ADHERENCE TRACKING
    adherenceScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    currentStreak: {
      type: Number,
      default: 0
    },
    longestStreak: {
      type: Number,
      default: 0
    },
    healthPoints: {
      type: Number,
      default: 0
    },
    // LIFESTYLE CONTEXT
    lifestyleContext: [
      {
        type: {
          type: String,
          enum: ['exam-week', 'travel', 'illness', 'stress', 'normal'],
          required: true
        },
        startDate: Date,
        endDate: Date,
        notes: String
      }
    ],
    // VOICE LOGS
    voiceLogs: [
      {
        transcription: String,
        extractedEntities: {
          medications: [String],
          dosages: [String],
          startDates: [String],
          context: Object
        },
        confidence: Number,
        processedAt: { type: Date, default: Date.now }
      }
    ],
    // MEDICATION INTAKE LOGS
    intakeLogs: [
      {
        date: { type: Date, required: true },
        medicationName: String,
        dosage: String,
        confirmed: { type: Boolean, default: false },
        method: { type: String, enum: ['voice', 'manual', 'reminder'] },
        timestamp: { type: Date, default: Date.now }
      }
    ],
    // PRIVACY SETTINGS
    privacySettings: {
      allowGeolocation: { type: Boolean, default: true },
      allowDataAnalytics: { type: Boolean, default: false },
      shareWithClinic: { type: Boolean, default: false }
    },
    // AUDIT LOG (hashed for privacy)
    auditHash: String,
    lastModified: { type: Date, default: Date.now },
    lastAccessedAt: Date
  },
  {
    timestamps: true,
    collection: 'user_health_profiles'
  }
);

// Create geospatial index for clinic locator
UserHealthProfileSchema.index({ 'campusLocation': '2dsphere' });

// Update lastModified timestamp on save
UserHealthProfileSchema.pre('save', function (next) {
  this.lastModified = new Date();
  next();
});

// Virtual for formatted adherence percentage
UserHealthProfileSchema.virtual('adherencePercentage').get(function () {
  return `${this.adherenceScore}%`;
});

module.exports = mongoose.model('UserHealthProfile', UserHealthProfileSchema);
