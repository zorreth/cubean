import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SelectedPuzzleStore {
  selectedPuzzleId: number | null;
  isSelectorDisabled: boolean;

  selectPuzzle: (puzzleId: number | null) => void;
  setSelectorDisabled: (disabled: boolean) => void;
}

export const useSelectedPuzzleStore = create<SelectedPuzzleStore>()(
  persist(
    (set) => ({
      selectedPuzzleId: null,
      isSelectorDisabled: false,

      selectPuzzle: (puzzleId) => set({ selectedPuzzleId: puzzleId }),
      setSelectorDisabled: (disabled) => set({ isSelectorDisabled: disabled }),
    }),
    {
      name: 'selected-puzzle',
      partialize: (state) => ({
        selectedPuzzleId: state.selectedPuzzleId,
      }),
    },
  ),
);
