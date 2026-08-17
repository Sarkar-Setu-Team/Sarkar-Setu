import { create } from 'zustand';

interface ProfileData {
  age?: number;
  state?: string;
  district?: string;
  occupation?: string;
  isStudent?: boolean;
  annualIncome?: number;
  category?: string;
  familySize?: number;
}

interface ProfileState {
  profile: ProfileData | null;
  completionPercent: number;
  setProfile: (profile: ProfileData, completionPercent: number) => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  completionPercent: 0,
  setProfile: (profile, completionPercent) => set({ profile, completionPercent }),
}));