import { create } from 'zustand';

interface UIState {
  isMobileNavOpen: boolean;
  activeModal: string | null;
  toggleMobileNav: () => void;
  openModal: (name: string) => void;
  closeModal: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isMobileNavOpen: false,
  activeModal: null,
  toggleMobileNav: () => set((state) => ({ isMobileNavOpen: !state.isMobileNavOpen })),
  openModal: (name) => set({ activeModal: name }),
  closeModal: () => set({ activeModal: null }),
}));