import { create } from 'zustand';

type TimerState = 'idle' | 'preparing' | 'ready' | 'inspection' | 'running';

interface TimerStateStore {
  timerState: TimerState;
  setTimerState: (timerState: TimerState) => void;
}

export const useTimerStateStore = create<TimerStateStore>()((set) => ({
  timerState: 'idle',
  setTimerState: (timerState) => set({ timerState }),
}));
