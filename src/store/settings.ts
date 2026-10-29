import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsStore {
  isZenModeEnabled: boolean;
  isPBEffectDisabled: boolean;
  isTimeHidden: boolean;
  isInspectionEnabled: boolean;

  setIsZenModeEnabled: (value: boolean) => void;
  setIsPBEffectDisabled: (value: boolean) => void;
  setIsTimeHidden: (value: boolean) => void;
  setIsInspectionEnabled: (value: boolean) => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      isZenModeEnabled: false,
      isPBEffectDisabled: false,
      isTimeHidden: false,
      isInspectionEnabled: false,

      setIsZenModeEnabled: (value) => set({ isZenModeEnabled: value }),
      setIsPBEffectDisabled: (value) => set({ isPBEffectDisabled: value }),
      setIsTimeHidden: (value) => set({ isTimeHidden: value }),
      setIsInspectionEnabled: (value) => set({ isInspectionEnabled: value }),
    }),
    {
      name: 'settings',
    },
  ),
);
