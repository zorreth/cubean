import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsStore {
  isPBEffectDisabled: boolean;
  isTimeHidden: boolean;
  isInspectionEnabled: boolean;

  setIsPBEffectDisabled: (value: boolean) => void;
  setIsTimeHidden: (value: boolean) => void;
  setIsInspectionEnabled: (value: boolean) => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      isPBEffectDisabled: false,
      isTimeHidden: false,
      isInspectionEnabled: false,

      setIsPBEffectDisabled: (value) => set({ isPBEffectDisabled: value }),
      setIsTimeHidden: (value) => set({ isTimeHidden: value }),
      setIsInspectionEnabled: (value) => set({ isInspectionEnabled: value }),
    }),
    {
      name: 'settings',
    },
  ),
);
