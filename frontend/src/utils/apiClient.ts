import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const apiClient = {
  // Voice routes
  processVoice: async (transcription: string, userId: string) => {
    return api.post('/api/voice/process', { transcription, userId });
  },

  confirmPrescription: async (userId: string, medications: string[], dosage: string, startDate?: string) => {
    return api.post('/api/voice/confirm-prescription', {
      userId,
      medications,
      dosage,
      startDate
    });
  },

  getPrescription: async (userId: string) => {
    return api.get(`/api/voice/prescription/${userId}`);
  },

  logIntake: async (userId: string, medicationName: string, dosage?: string, method?: string) => {
    return api.post('/api/voice/log-intake', {
      userId,
      medicationName,
      dosage,
      method
    });
  },

  // User routes
  registerUser: async (userId: string, email: string, university: string, latitude: number, longitude: number) => {
    return api.post('/api/user/register', {
      userId,
      email,
      university,
      latitude,
      longitude,
      covertModeEnabled: true
    });
  },

  getUserProfile: async (userId: string) => {
    return api.get(`/api/user/profile/${userId}`);
  },

  updateSettings: async (userId: string, settings: any) => {
    return api.put(`/api/user/settings/${userId}`, settings);
  },

  addContext: async (userId: string, type: string, startDate?: string, endDate?: string, notes?: string) => {
    return api.put(`/api/user/context/${userId}`, {
      type,
      startDate,
      endDate,
      notes
    });
  },

  getHealthInsights: async (userId: string) => {
    return api.get(`/api/user/health-insights/${userId}`);
  },

  // Clinic routes
  findNearbyClinics: async (latitude: number, longitude: number, maxDistance?: number, type?: string) => {
    return api.get('/api/clinics/nearby', {
      params: { latitude, longitude, maxDistance, type }
    });
  },

  getClinicsByUniversity: async (university: string) => {
    return api.get('/api/clinics/by-university', {
      params: { university }
    });
  },

  getClinicDetails: async (clinicId: string) => {
    return api.get(`/api/clinics/${clinicId}`);
  },

  // Adherence routes
  getAdherenceStats: async (userId: string) => {
    return api.get(`/api/adherence/stats/${userId}`);
  },

  getAdherenceHistory: async (userId: string, limit?: number) => {
    return api.get(`/api/adherence/history/${userId}`, {
      params: { limit }
    });
  }
};
