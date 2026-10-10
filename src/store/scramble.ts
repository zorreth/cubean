import { generateScramble, ScrambleType } from '@/lib/scramble';
import { create } from 'zustand';

interface ScrambleStore {
  scramble: string;
  updateScramble: (scrambleType: ScrambleType) => Promise<void>;
}

export const useScrambleStore = create<ScrambleStore>()((set) => ({
  scramble: '',
  updateScramble: async (scrambleType) => {
    set({ scramble: generateScramble(scrambleType) });
  },
}));
