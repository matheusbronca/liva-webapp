import { create } from "zustand";

type MenuStore = {
  isOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
};

export const useMenuStore = create<MenuStore>((set) => ({
  isOpen: false,
  openMenu: () => {
    set((state) => ({ ...state, isOpen: true }));
  },
  closeMenu: () => {
    set((state) => ({ ...state, isOpen: false }));
  },
  toggleMenu: () => {
    set((state) => ({ ...state, isOpen: !state.isOpen }));
  },
}));
