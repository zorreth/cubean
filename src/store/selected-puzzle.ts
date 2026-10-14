import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SelectedPuzzleStore {
  selectedPuzzleId: number | null;
  selectPuzzle: (puzzleId: number | null) => void;
}

export const useSelectedPuzzleStore = create<SelectedPuzzleStore>()(
  persist(
    (set) => ({
      selectedPuzzleId: null,
      selectPuzzle: (puzzleId) => set({ selectedPuzzleId: puzzleId }),
    }),
    { name: 'selected-puzzle' },
  ),
);
