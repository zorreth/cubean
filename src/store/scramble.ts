import { create } from 'zustand';

interface ScrambleStore {
  scramble: string | null;
  isLoading: boolean;
  setScramble: (scrambleType: string | null) => void;
  setIsLoading: (isLoading: boolean) => void;
}

export const useScrambleStore = create<ScrambleStore>()((set) => ({
  scramble: null,
  isLoading: true,
  setScramble: (scramble) => set({ scramble }),
  setIsLoading: (isLoading) => set({ isLoading }),
}));
