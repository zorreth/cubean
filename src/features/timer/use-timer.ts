'use client';

import {
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useRouter } from 'next/navigation';

import { useSaveSolve } from '@/features/solves/use-create-solve';
import { useScrambleStore } from '@/features/scramble/store';
import type { ScrambleType } from '@/features/scramble/scramble-types';
import { useSelectedPuzzleStore } from '@/features/puzzles/store';
import { authClient } from '@/features/auth/auth-client';
import { useSettingsStore } from '@/features/settings/store';
import type { Penalty } from '@/features/solves/utils/penalties';

import { useTimerStateStore } from './store';

const READY_TIME = 600;
const INSPECTION_LIMIT_MS = 17_000;
const INSPECTION_PLUS_TWO_MS = 15_000;

function isInteractiveTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;

  return !!target.closest(
    [
      'button',
      'a',
      'input',
      'textarea',
      'select',
      '[role="dialog"]',
      '[data-slot="dialog-overlay"]',
      '[data-slot="dialog-content"]',
      '[data-slot="select-trigger"]',
    ].join(','),
  );
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;

  return (
    target.isContentEditable ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
  );
}

export function useTimer({
  scrambleType,
}: {
  scrambleType: ScrambleType | null;
}) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [penalty, setPenalty] = useState<Penalty>(null);

  const inspectionStartedAt = useRef<number | null>(null);
  const solveStartedAt = useRef<number | null>(null);
  const pressedAt = useRef<number | null>(null);
  const pressTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const timerInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const inspectionTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { saveSolve, isSaving, showBestBadge } = useSaveSolve();

  const { timerState, setTimerState } = useTimerStateStore();
  const { selectedPuzzleId, setSelectorDisabled } = useSelectedPuzzleStore();
  const { scramble } = useScrambleStore();
  const settings = useSettingsStore();

  const { isPending } = authClient.useSession();
  const router = useRouter();

  const clearTimers = useCallback(() => {
    if (timerInterval.current) {
      clearInterval(timerInterval.current);
      timerInterval.current = null;
    }
    if (pressTimeout.current) {
      clearTimeout(pressTimeout.current);
      pressTimeout.current = null;
    }
    if (inspectionTimeout.current) {
      clearTimeout(inspectionTimeout.current);
      inspectionTimeout.current = null;
    }
  }, []);

  const prepareTimer = useCallback(() => {
    if (isPending || isSaving) return;

    pressedAt.current = Date.now();
    setTimerState('preparing');

    pressTimeout.current = setTimeout(() => {
      pressTimeout.current = null;
      setTimerState('ready');
    }, READY_TIME);
  }, [isPending, isSaving, setTimerState]);

  const startTimer = useCallback(() => {
    if (timerState !== 'inspection' && !pressedAt.current) return;

    // Cancel short hold.
    if (
      timerState === 'preparing' &&
      pressedAt.current &&
      Date.now() - pressedAt.current < READY_TIME &&
      pressTimeout.current
    ) {
      clearTimeout(pressTimeout.current);
      pressTimeout.current = null;
      setTimerState('idle');
      pressedAt.current = null;
      return;
    }

    // Only allow start from ready or inspection.
    if (timerState !== 'ready' && timerState !== 'inspection') {
      return;
    }

    clearTimers();

    if (settings.isInspectionEnabled) {
      if (timerState === 'inspection') {
        const inspectionDuration = inspectionStartedAt.current
          ? Date.now() - inspectionStartedAt.current
          : 0;

        let calculatedPenalty: Penalty = null;
        if (inspectionDuration > INSPECTION_LIMIT_MS) {
          calculatedPenalty = 'dnf';
        } else if (inspectionDuration > INSPECTION_PLUS_TWO_MS) {
          calculatedPenalty = 'plus_two';
        }
        setPenalty(calculatedPenalty);

        solveStartedAt.current = Date.now();
        inspectionStartedAt.current = null;
        setElapsedMs(0);
        setTimerState('running');

        timerInterval.current = setInterval(() => {
          if (!solveStartedAt.current) return;
          setElapsedMs(Date.now() - solveStartedAt.current);
        }, 10);
      } else {
        inspectionStartedAt.current = Date.now();
        solveStartedAt.current = null;
        setElapsedMs(0);
        setPenalty(null);
        setTimerState('inspection');

        inspectionTimeout.current = setTimeout(async () => {
          clearTimers();
          inspectionStartedAt.current = null;
          solveStartedAt.current = null;
          setSelectorDisabled(false);
          setTimerState('idle');
          setPenalty('dnf');
          setElapsedMs(INSPECTION_LIMIT_MS);

          if (selectedPuzzleId) {
            await saveSolve({
              time: INSPECTION_LIMIT_MS,
              scramble,
              puzzleId: selectedPuzzleId,
              scrambleType,
              penalty: 'dnf',
            });

            router.refresh();
          }
        }, INSPECTION_LIMIT_MS);

        timerInterval.current = setInterval(() => {
          if (!inspectionStartedAt.current) return;
          setElapsedMs(Date.now() - inspectionStartedAt.current);
        }, 10);
      }
    } else {
      solveStartedAt.current = Date.now();
      inspectionStartedAt.current = null;
      setElapsedMs(0);
      setPenalty(null);
      setTimerState('running');

      timerInterval.current = setInterval(() => {
        if (!solveStartedAt.current) return;
        setElapsedMs(Date.now() - solveStartedAt.current);
      }, 10);
    }

    setSelectorDisabled(true);
    pressedAt.current = null;
  }, [
    timerState,
    settings.isInspectionEnabled,
    clearTimers,
    setTimerState,
    setSelectorDisabled,
    saveSolve,
    scramble,
    scrambleType,
    selectedPuzzleId,
    router,
  ]);

  const stopTimer = useCallback(async () => {
    if (timerState !== 'running' || !solveStartedAt.current || isSaving) return;

    const time = Date.now() - solveStartedAt.current;
    solveStartedAt.current = null;
    inspectionStartedAt.current = null;

    setElapsedMs(time);
    setSelectorDisabled(false);
    clearTimers();
    setTimerState('idle');

    if (selectedPuzzleId) {
      await saveSolve({
        time,
        scramble,
        puzzleId: selectedPuzzleId,
        scrambleType,
        penalty,
      });

      router.refresh();
    }

    pressedAt.current = null;
  }, [
    selectedPuzzleId,
    scramble,
    scrambleType,
    penalty,
    saveSolve,
    setSelectorDisabled,
    setTimerState,
    clearTimers,
    isSaving,
    timerState,
    router,
  ]);

  // Keyboard handling
  useEffect(() => {
    const onKeydown = (e: KeyboardEvent) => {
      if (isTypingTarget(e.target)) return;
      if (e.code === 'Space') e.preventDefault();
      if (e.repeat || e.altKey || e.metaKey || e.ctrlKey) return;

      if (e.code === 'Space' && timerState === 'idle') {
        prepareTimer();
      }

      if (timerState === 'running') {
        stopTimer();
      }
    };

    const onKeyup = (e: KeyboardEvent) => {
      if (isTypingTarget(e.target)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        startTimer();
      }
    };

    window.addEventListener('keydown', onKeydown, true);
    window.addEventListener('keyup', onKeyup, true);

    return () => {
      window.removeEventListener('keydown', onKeydown, true);
      window.removeEventListener('keyup', onKeyup, true);
    };
  }, [timerState, prepareTimer, startTimer, stopTimer]);

  // Cleanup on unmount.
  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  // Pointer handling.
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || isInteractiveTarget(e.target)) return;

    e.currentTarget.setPointerCapture(e.pointerId);

    switch (timerState) {
      case 'running':
        stopTimer();
        break;

      case 'idle':
        prepareTimer();
        break;
    }
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    startTimer();
  };

  const onPointerCancel = () => {
    clearTimers();

    inspectionStartedAt.current = null;
    solveStartedAt.current = null;
    pressedAt.current = null;

    setSelectorDisabled(false);
    setTimerState('idle');
    setPenalty(null);
  };

  return {
    elapsedMs,
    timerState,
    isSaving,
    showBestBadge,
    onPointerDown,
    onPointerUp,
    onPointerCancel,
  };
}
