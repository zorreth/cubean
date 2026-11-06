import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsStore {
  hasHydrated: boolean;

  isPBEffectDisabled: boolean;
  isTimeHidden: boolean;
  isInspectionEnabled: boolean;
  isChangelogEnabled: boolean;

  setHasHydrated: (value: boolean) => void;

  setIsPBEffectDisabled: (value: boolean) => void;
  setIsTimeHidden: (value: boolean) => void;
  setIsInspectionEnabled: (value: boolean) => void;
  setIsChangelogEnabled: (value: boolean) => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      hasHydrated: false,

      isPBEffectDisabled: false,
      isTimeHidden: false,
      isInspectionEnabled: false,
      isChangelogEnabled: true,

      setHasHydrated: (value) => set({ hasHydrated: value }),

      setIsPBEffectDisabled: (value) => set({ isPBEffectDisabled: value }),
      setIsTimeHidden: (value) => set({ isTimeHidden: value }),
      setIsInspectionEnabled: (value) => set({ isInspectionEnabled: value }),
      setIsChangelogEnabled: (value) => set({ isChangelogEnabled: value }),
    }),
    {
      name: 'settings',
      onRehydrateStorage: (state) => {
        return () => state.setHasHydrated(true);
      },
    },
  ),
);
