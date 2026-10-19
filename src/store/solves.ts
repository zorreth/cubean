import { getSolves } from '@/actions/solves';
import { solve } from '@/db/schema';
import { Penalty } from '@/lib/solve';
import { create } from 'zustand';

interface SolvesStore {
  solves: (typeof solve.$inferSelect)[];
  loadSolves: (puzzleId: number) => Promise<void>;
  updateSolvePenalty: (solveId: number, penalty: Penalty | null) => void;
  addSolve: (newSolve: typeof solve.$inferSelect) => void;
  removeSolve: (solveId: number) => void;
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
    updateSolvePenalty: (solveId, penalty) =>
      set((state) => ({
        solves: state.solves.map((solve) =>
          solve.id === solveId ? { ...solve, penalty } : solve,
        ),
      })),
    addSolve: (newSolve) =>
      set((state) => ({
        solves: [newSolve, ...state.solves],
      })),
    removeSolve: (solveId) =>
      set((state) => ({
        solves: state.solves.filter((solve) => solve.id !== solveId),
      })),
    clearSolves: () => {
      latestRequestId++;
      set({ solves: [] });
    },
  };
});
