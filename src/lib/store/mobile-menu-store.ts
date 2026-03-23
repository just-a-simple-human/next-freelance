import { create } from "zustand";

interface MobileMenuState {
  isOpened: boolean;
  open: () => void;
  close: () => void;
}

export const useMobileMenuStore = create<MobileMenuState>((set) => ({
  isOpened: false,
  open() {
    set(() => ({ isOpened: true }));
  },
  close() {
    set(() => ({ isOpened: false }));
  },
}));
