import { create } from "zustand";

interface FilterState {
  isOpen: Map<string, boolean>;
  toggleFilter: (id: string) => void;
  closeFilter: (id: string) => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  isOpen: new Map(),
  toggleFilter: (id) =>
    set((state) => {
      const newMap = new Map(state.isOpen);
      newMap.set(id, !newMap.get(id));
      return { isOpen: newMap };
    }),
  closeFilter: (id) =>
    set((state) => {
      const newMap = new Map(state.isOpen);
      newMap.set(id, false);
      return { isOpen: newMap };
    }),
}));
