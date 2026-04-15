import { create } from 'zustand';
import { Bed } from '../types/nurse.types';

interface BedState {
  beds: Record<string, Bed>;
}

interface BedActions {
  setBeds: (beds: Bed[]) => void;
  updateBed: (bed: Bed) => void;
  clearBeds: () => void;
}

export const useBedStore = create<BedState & BedActions>((set) => ({
  beds: {},

  setBeds: (beds) =>
    set({
      beds: beds.reduce(
        (acc, bed) => ({ ...acc, [bed.id]: bed }),
        {} as Record<string, Bed>
      ),
    }),

  updateBed: (bed) =>
    set((state) => ({
      beds: { ...state.beds, [bed.id]: bed },
    })),

  clearBeds: () => set({ beds: {} }),
}));
