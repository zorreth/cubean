import { create } from 'zustand';

type TimerState = 'idle' | 'preparing' | 'ready' | 'running';

interface TimerStateStore {
  timerState: TimerState;
  setTimerState: (timerState: TimerState) => void;
}

export const useTimerStateStore = create<TimerStateStore>()((set) => ({
  timerState: 'idle',
  setTimerState: (timerState) => set({ timerState }),
}));
