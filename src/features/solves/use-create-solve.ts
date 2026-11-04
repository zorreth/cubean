'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';

import { getBestTime, getTimes } from '@/features/statistics/calculations';
import { authClient } from '@/features/auth/auth-client';
import { useSettingsStore } from '@/features/settings/store';
import { useScrambleStore } from '@/features/scramble/store';
import type { ScrambleType } from '@/features/scramble/scramble-types';

import { createSolve } from './actions';
import { useSolvesStore } from './store';
import type { Penalty } from './utils/penalties';

export function useSaveSolve() {
  const [isSaving, setIsSaving] = useState(false);
  const [showBestBadge, setShowBestBadge] = useState(false);

  const badgeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { solves, addSolve } = useSolvesStore();
  const { updateScramble } = useScrambleStore();
  const settings = useSettingsStore();

  const { data: session } = authClient.useSession();

  const saveSolve = useCallback(
    async ({
      time,
      scramble,
      puzzleId,
      scrambleType,
      penalty,
    }: {
      time: number;
      scramble: string | null;
      puzzleId: number;
      scrambleType: ScrambleType | null;
      penalty: Penalty;
    }) => {
      setIsSaving(true);
      setShowBestBadge(false);

      if (badgeTimeout.current) {
        clearTimeout(badgeTimeout.current);
        badgeTimeout.current = null;
      }

      try {
        if (scrambleType) {
          await updateScramble(scrambleType);
        }

        if (!session) {
          await authClient.signIn.anonymous();
        }

        const newSolve = await createSolve({
          time,
          scramble,
          puzzleId,
          penalty,
        });

        addSolve(newSolve);

        const previousTimes = getTimes(solves);
        const previousBest = getBestTime(previousTimes) || Infinity;

        if (time < previousBest) {
          if (!settings.isPBEffectDisabled) {
            confetti({
              particleCount: 100,
              spread: 100,
              startVelocity: 35,
              disableForReducedMotion: true,
            });
          }

          setShowBestBadge(true);

          badgeTimeout.current = setTimeout(() => {
            setShowBestBadge(false);
            badgeTimeout.current = null;
          }, 1000);
        }
      } catch (error) {
        console.error('Failed to save solve', error);
      } finally {
        setIsSaving(false);
      }
    },
    [solves, addSolve, updateScramble, session, settings.isPBEffectDisabled],
  );

  useEffect(() => {
    return () => {
      if (badgeTimeout.current) {
        clearTimeout(badgeTimeout.current);
      }
    };
  }, []);

  return {
    saveSolve,
    isSaving,
    showBestBadge,
  };
}
