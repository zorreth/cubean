import { create } from 'zustand';

interface ScrambleStore {
  scramble: string | null;
  setScramble: (scrambleType: string | null) => void;
}

export const useScrambleStore = create<ScrambleStore>()((set) => ({
  scramble: '',
  setScramble: (scramble) => set({ scramble }),
}));
