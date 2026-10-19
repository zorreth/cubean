import { generateScramble } from '@/actions/scramble';
import { ScrambleType } from '@/lib/scramble';
import { create } from 'zustand';

interface ScrambleStore {
  scramble: string | null;
  isLoading: boolean;
  updateScramble: (scrambleType: ScrambleType | null) => Promise<void>;
}

export const useScrambleStore = create<ScrambleStore>()((set) => {
  let latestRequestId = 0;

  return {
    scramble: null,
    isLoading: false,
    updateScramble: async (scrambleType) => {
      const requestId = ++latestRequestId;

      if (scrambleType === null) {
        set({ scramble: null, isLoading: false });
        return;
      }

      set({ isLoading: true });

      try {
        const scramble = await generateScramble(scrambleType);
        if (requestId === latestRequestId) set({ scramble });
      } catch (error) {
        if (requestId === latestRequestId) set({ scramble: '' });
        throw error;
      } finally {
        if (requestId === latestRequestId) set({ isLoading: false });
      }
    },
  };
});
