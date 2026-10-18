import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SelectedPuzzleStore {
  selectedPuzzleId: number | null;
  disabled: boolean;
  selectPuzzle: (puzzleId: number | null) => void;
  setDisabled: (disabled: boolean) => void;
}

export const useSelectedPuzzleStore = create<SelectedPuzzleStore>()(
  persist(
    (set) => ({
      selectedPuzzleId: null,
      disabled: false,
      selectPuzzle: (puzzleId) => set({ selectedPuzzleId: puzzleId }),
      setDisabled: (disabled) => set({ disabled }),
    }),
    {
      name: 'selected-puzzle',
      partialize: (state) => ({
        selectedPuzzleId: state.selectedPuzzleId,
      }),
    },
  ),
);
