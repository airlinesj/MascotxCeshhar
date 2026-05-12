import { create } from 'zustand';

export const useAppStore = create((set) => ({
  userId: null,
  userProfile: null,
  covertMode: true,
  adherenceStats: null,
  currentPrescription: null,

  setUserId: (userId) => set({ userId }),
  setUserProfile: (profile) => set({ userProfile: profile }),
  setCovertMode: (enabled) => set({ covertMode: enabled }),
  setAdherenceStats: (stats) => set({ adherenceStats: stats }),
  setCurrentPrescription: (prescription) => set({ currentPrescription: prescription })
}));
