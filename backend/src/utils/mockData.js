/**
 * In-Memory Mock Data Store
 * Simulates MongoDB for development without requiring a database
 */

// Mock user profiles
const mockUsers = {
  user_default: {
    userId: 'user_default',
    email: 'student@university.edu',
    university: 'Central University',
    covertModeEnabled: true,
    reminderFrequency: 'once-daily',
    preferredReminderTime: '08:00',
    adherenceScore: 75,
    currentStreak: 12,
    longestStreak: 42,
    healthPoints: 450,
    lifestyleContext: [
      {
        type: 'exam-week',
        startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        notes: 'Final exams period'
      }
    ],
    voiceLogs: [
      {
        transcription: 'Started PrEP medication today, one tablet daily with food',
        extractedEntities: {
          medications: ['prep'],
          dosages: ['one tablet daily'],
          startDates: [],
          context: { exam: false, travel: false }
        },
        confidence: 0.92,
        processedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      }
    ],
    intakeLogs: [
      {
        date: new Date(),
        medicationName: 'PrEP',
        dosage: '1 tablet',
        confirmed: true,
        method: 'voice'
      },
      {
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        medicationName: 'PrEP',
        dosage: '1 tablet',
        confirmed: true,
        method: 'manual'
      }
    ],
    privacySettings: {
      allowGeolocation: true,
      allowDataAnalytics: false,
      shareWithClinic: false
    }
  }
};

// Mock clinics with geospatial data
const mockClinics = [
  {
    _id: 'clinic_1',
    name: 'Campus Sexual Health Center',
    type: ['hiv-testing', 'contraception', 'sexual-health'],
    address: {
      street: '123 Health Avenue',
      city: 'Central City',
      state: 'State',
      zipCode: '12345',
      country: 'Country'
    },
    location: {
      type: 'Point',
      coordinates: [151.2091, -33.8688]
    },
    phone: '(02) 5555 0001',
    website: 'https://health.university.edu',
    hours: {
      monday: '9:00 AM - 5:00 PM',
      tuesday: '9:00 AM - 5:00 PM',
      wednesday: '9:00 AM - 7:00 PM',
      thursday: '9:00 AM - 5:00 PM',
      friday: '9:00 AM - 4:00 PM',
      saturday: 'Closed',
      sunday: 'Closed'
    },
    servicesOffered: [
      'HIV Testing',
      'Sexual Health Counseling',
      'Contraception Consultation',
      'STI Testing',
      'PrEP Prescription'
    ],
    acceptsInsurance: true,
    freeServices: true,
    walkInAvailable: true,
    requiresAppointment: false,
    languages: ['English'],
    rating: 4.8,
    reviewCount: 127,
    confidentialityNotes: 'All services completely confidential. No information shared with university.',
    universityPartner: 'Central University'
  },
  {
    _id: 'clinic_2',
    name: 'Downtown Community Health Clinic',
    type: ['hiv-testing', 'contraception', 'general-health'],
    address: {
      street: '456 Main Street',
      city: 'Central City',
      state: 'State',
      zipCode: '12346',
      country: 'Country'
    },
    location: {
      type: 'Point',
      coordinates: [151.2150, -33.8700]
    },
    phone: '(02) 5555 0002',
    website: 'https://communityhealth.org',
    hours: {
      monday: '8:00 AM - 6:00 PM',
      tuesday: '8:00 AM - 6:00 PM',
      wednesday: '8:00 AM - 8:00 PM',
      thursday: '8:00 AM - 6:00 PM',
      friday: '8:00 AM - 5:00 PM',
      saturday: '10:00 AM - 2:00 PM',
      sunday: 'Closed'
    },
    servicesOffered: [
      'HIV Testing',
      'Rapid Testing',
      'Contraceptive Methods',
      'Sexual Health Guidance',
      'Emergency Contraception'
    ],
    acceptsInsurance: true,
    freeServices: true,
    walkInAvailable: true,
    requiresAppointment: false,
    languages: ['English', 'Spanish'],
    rating: 4.6,
    reviewCount: 89,
    confidentialityNotes: 'LGBTQ+ friendly. Confidential services for all.',
    universityPartner: 'Central University'
  },
  {
    _id: 'clinic_3',
    name: 'Youth Health Initiative',
    type: ['sexual-health', 'contraception', 'hiv-testing'],
    address: {
      street: '789 Young Street',
      city: 'Central City',
      state: 'State',
      zipCode: '12347',
      country: 'Country'
    },
    location: {
      type: 'Point',
      coordinates: [151.2050, -33.8650]
    },
    phone: '(02) 5555 0003',
    website: 'https://youthhealth.org',
    hours: {
      monday: '10:00 AM - 6:00 PM',
      tuesday: '10:00 AM - 6:00 PM',
      wednesday: '10:00 AM - 6:00 PM',
      thursday: '10:00 AM - 6:00 PM',
      friday: '10:00 AM - 5:00 PM',
      saturday: '11:00 AM - 3:00 PM',
      sunday: 'Closed'
    },
    servicesOffered: [
      'Peer Health Education',
      'Confidential Counseling',
      'HIV Prevention',
      'Contraception',
      'Mental Health Support'
    ],
    acceptsInsurance: false,
    freeServices: true,
    walkInAvailable: true,
    requiresAppointment: false,
    languages: ['English'],
    rating: 4.9,
    reviewCount: 156,
    confidentialityNotes: 'Specifically designed for young people. 100% confidential.',
    universityPartner: 'Central University'
  }
];

module.exports = {
  mockUsers,
  mockClinics,

  // Helper to get or create user
  getOrCreateUser(userId) {
    if (!this.mockUsers[userId]) {
      this.mockUsers[userId] = {
        ...this.mockUsers.user_default,
        userId: userId
      };
    }
    return this.mockUsers[userId];
  },

  // Helper to update user
  updateUser(userId, updates) {
    const user = this.getOrCreateUser(userId);
    Object.assign(user, updates);
    return user;
  },

  // Helper to get nearby clinics (mock geospatial)
  getNearByClinics(latitude, longitude, maxDistance = 5000) {
    return this.mockClinics.map(clinic => {
      const lat1 = latitude;
      const lon1 = longitude;
      const lat2 = clinic.location.coordinates[1];
      const lon2 = clinic.location.coordinates[0];

      // Simple distance calculation (not exact, but good for demo)
      const R = 6371000; // Earth's radius in meters
      const dLat = (lat2 - lat1) * Math.PI / 180;
      const dLon = (lon2 - lon1) * Math.PI / 180;
      const a = 0.5 - Math.cos(dLat) / 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * (1 - Math.cos(dLon)) / 2;
      const distance = 2 * R * Math.asin(Math.sqrt(a));

      return { ...clinic, distance };
    })
      .filter(c => c.distance <= maxDistance)
      .sort((a, b) => a.distance - b.distance);
  }
};
