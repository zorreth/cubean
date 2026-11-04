import { create } from 'zustand';

import type { Solve } from '@/db/schema';

import { getPuzzleSolves } from './actions';
import type { Penalty } from './utils/penalties';

interface SolvesStore {
  solves: Solve[];
  loadSolves: (puzzleId: number) => Promise<void>;
  updateSolvePenalty: (solveId: number, penalty: Penalty | null) => void;
  addSolve: (newSolve: Solve) => void;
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
        const solves = await getPuzzleSolves(puzzleId);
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
