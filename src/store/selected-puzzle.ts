import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Store = {
  selectedPuzzleId: number;
  selectPuzzle: (puzzleId: number) => void;
};

export const useSelectedPuzzleStore = create<Store>()(
  persist(
    (set) => ({
      selectedPuzzleId: 1,
      selectPuzzle: (puzzleId) => set({ selectedPuzzleId: puzzleId }),
    }),
    { name: 'selected-puzzle' },
  ),
);
