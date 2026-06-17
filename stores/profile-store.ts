import { create } from "zustand";
import type { Profile, UserRole } from "@/lib/shared";

interface ProfileState {
  activeProfile: Profile | null;
  selectedRole: UserRole | null;
  isLoading: boolean;
  setProfile: (profile: Profile) => void;
  setRole: (role: UserRole) => void;
  setIsLoading: (isLoading: boolean) => void;
  clearProfile: () => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  activeProfile: null,
  selectedRole: null,
  isLoading: true,
  setProfile: (profile) =>
    set({
      activeProfile: profile,
      selectedRole: profile.role,
      isLoading: false,
    }),
  setRole: (role) =>
    set((state) => ({
      selectedRole: role,
      activeProfile: state.activeProfile
        ? { ...state.activeProfile, role }
        : null,
    })),
  setIsLoading: (isLoading) => set({ isLoading }),
  clearProfile: () =>
    set({ activeProfile: null, selectedRole: null, isLoading: false }),
}));
