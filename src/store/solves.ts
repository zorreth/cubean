import { getSolves } from '@/actions/solves';
import { solve } from '@/db/schema';
import { create } from 'zustand';

interface SolvesStore {
  solves: (typeof solve.$inferSelect)[];
  loadSolves: (puzzleId: number) => Promise<void>;
  clearSolves: () => void;
}

export const useSolvesStore = create<SolvesStore>()((set) => {
  let latestRequestId = 0;

  return {
    solves: [],
    loadSolves: async (puzzleId) => {
      const requestId = ++latestRequestId;

      try {
        const solves = await getSolves(puzzleId);
        if (requestId === latestRequestId) set({ solves });
      } catch (error) {
        if (requestId === latestRequestId) set({ solves: [] });
        throw error;
      }
    },
    clearSolves: () => {
      latestRequestId++;
      set({ solves: [] });
    },
  };
});
