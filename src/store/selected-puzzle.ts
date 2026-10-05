import { create } from 'zustand';

type Store = {
  selectedPuzzle: string | null;
  selectPuzzle: (newPuzzle: string | null) => void;
};

export const useSelectedPuzzleStore = create<Store>()((set) => ({
  selectedPuzzle: 'puzzle-1',
  selectPuzzle: (newPuzzle) => set({ selectedPuzzle: newPuzzle }),
}));
