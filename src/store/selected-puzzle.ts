import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Store = {
  selectedPuzzleId: number | null;
  selectPuzzle: (puzzleId: number | null) => void;
};

export const useSelectedPuzzle = create<Store>()(
  persist(
    (set) => ({
      selectedPuzzleId: null,
      selectPuzzle: (puzzleId) => set({ selectedPuzzleId: puzzleId }),
    }),
    { name: 'selected-puzzle' },
  ),
);
