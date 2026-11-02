'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

import { cn } from '@/lib/cn';
import type { Puzzle } from '@/db/schema';
import { Badge } from '@/components/ui/badge';
import { ScrambleGenerator } from '@/features/scramble/components/scramble-generator';
import { ScramblePreview } from '@/features/scramble/components/scramble-preview';
import { useScrambleStore } from '@/features/scramble/store';
import { createSolve } from '@/features/solves/actions';
import { useSolvesStore } from '@/features/solves/store';
import type { Penalty } from '@/features/solves/utils';
import { useSelectedPuzzleStore } from '@/features/puzzles/store';
import { getBestTime, getTimes } from '@/features/statistics/calculations';
import { authClient } from '@/features/auth/auth-client';
import { useSettingsStore } from '@/features/settings/store';

import { useTimerStateStore } from '../store';
import { TimerState } from './timer-state';
import { Timer } from './timer';

// Time (in ms) the user has to hold the spacebar before the timer starts
const READY_TIME = 600;

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;

  return (
    target.isContentEditable ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
  );
}

export function TimerArea({ puzzles }: { puzzles: Puzzle[] }) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [showBestBadge, setShowBestBadge] = useState(false);
  const [penalty, setPenalty] = useState<Penalty>(null);

  const startedAt = useRef<Date | null>(null);
  const pressedAt = useRef<Date | null>(null);
  const pressTimeout = useRef<NodeJS.Timeout | null>(null);
  const timerInterval = useRef<NodeJS.Timeout | null>(null);

  const { timerState, setTimerState } = useTimerStateStore();
  const { selectedPuzzleId, setSelectorDisabled } = useSelectedPuzzleStore();
  const { scramble, updateScramble } = useScrambleStore();

  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

  const { solves, addSolve } = useSolvesStore();
  const settings = useSettingsStore();

  const { data: session, isPending } = authClient.useSession();

  const prepareTimer = useCallback(() => {
    if (isPending) return;

    pressedAt.current = new Date();
    setTimerState('preparing');

    pressTimeout.current = setTimeout(() => {
      setTimerState('ready');
    }, READY_TIME);
  }, [setTimerState, isPending]);

  const startTimer = useCallback(() => {
    if (!pressedAt.current) return;

    // Cancel short hold.
    if (
      timerState === 'preparing' &&
      Date.now() - pressedAt.current.getTime() < READY_TIME &&
      pressTimeout.current
    ) {
      clearTimeout(pressTimeout.current);
      pressTimeout.current = null;
      setTimerState('idle');
      return;
    }

    if (timerState !== 'ready' && timerState !== 'inspection') {
      return;
    }

    // Clear any previous interval.
    if (timerInterval.current) {
      clearInterval(timerInterval.current);
      timerInterval.current = null;
    }

    const inspectionStartedAt = startedAt.current;

    startedAt.current = new Date();
    setElapsedMs(0);
    setSelectorDisabled(true);
    setPenalty(null);

    if (settings.isInspectionEnabled) {
      if (timerState === 'inspection') {
        const inspectionMs = inspectionStartedAt
          ? Date.now() - inspectionStartedAt.getTime()
          : 0;

        setPenalty(
          inspectionMs > 17_000
            ? 'dnf'
            : inspectionMs > 15_000
              ? 'plus_two'
              : null,
        );
        setTimerState('running');
      } else {
        setTimerState('inspection');
      }
    } else {
      setTimerState('running');
    }

    timerInterval.current = setInterval(() => {
      if (!startedAt.current) return;
      setElapsedMs(Date.now() - startedAt.current.getTime());
    }, 10);
  }, [
    setSelectorDisabled,
    setTimerState,
    timerState,
    settings.isInspectionEnabled,
  ]);

  const stopTimer = useCallback(async () => {
    if (!timerInterval.current || !startedAt.current) return;

    const time = Date.now() - startedAt.current.getTime();

    setElapsedMs(time);
    setSelectorDisabled(false);
    setShowBestBadge(false);

    clearInterval(timerInterval.current);
    setTimerState('idle');
    setIsSaving(true);

    if (selectedPuzzle?.scrambleType) {
      try {
        await updateScramble(selectedPuzzle?.scrambleType);
      } catch (error) {
        console.error('Failed to update scramble', error);
      }
    }

    if (selectedPuzzleId) {
      try {
        if (!session) {
          await authClient.signIn.anonymous();
        }

        const newSolve = await createSolve({
          time,
          scramble,
          puzzleId: selectedPuzzleId,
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
          setTimeout(() => setShowBestBadge(false), 1000);
        }
      } catch (error) {
        console.error('Failed to create solve', error);
      } finally {
        setIsSaving(false);
      }
    }

    pressedAt.current = null;
  }, [
    solves,
    addSolve,
    scramble,
    selectedPuzzle,
    selectedPuzzleId,
    setSelectorDisabled,
    setTimerState,
    updateScramble,
    session,
    settings.isPBEffectDisabled,
    penalty,
  ]);

  useEffect(() => {
    const onKeydown = (e: KeyboardEvent) => {
      if (isTypingTarget(e.target)) return;

      if (e.code === 'Space') e.preventDefault();

      if (e.repeat || e.altKey || e.metaKey || e.ctrlKey) return;

      if (e.code === 'Space' && timerState === 'inspection') {
        startTimer();
      }

      if (timerState === 'running') {
        stopTimer();
      }

      if (e.code === 'Space' && timerState === 'idle') {
        prepareTimer();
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

  useEffect(() => {
    return () => {
      if (timerInterval.current) {
        clearInterval(timerInterval.current);
      }
      if (pressTimeout.current) {
        clearTimeout(pressTimeout.current);
      }
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;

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

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    startTimer();
  };

  const onPointerCancel = () => {
    if (pressTimeout.current) {
      clearTimeout(pressTimeout.current);
      pressTimeout.current = null;
    }
    pressedAt.current = null;
    setTimerState('idle');
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      className="flex-1 flex flex-col py-8 justify-between items-center relative"
    >
      <ScrambleGenerator puzzles={puzzles} />

      <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2">
        <Timer elapsedMs={elapsedMs} isSaving={isSaving} />

        {timerState !== 'running' && (
          <Badge
            className={cn(
              'absolute top-full left-1/2 -translate-x-1/2 mt-4 text-sm transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none',
              showBestBadge
                ? 'translate-y-0 opacity-100'
                : 'pointer-events-none translate-y-2 opacity-0',
            )}
          >
            <Trophy /> New best!
          </Badge>
        )}
      </div>

      <div className="flex flex-col items-center gap-2 mt-auto">
        <ScramblePreview puzzles={puzzles} />
        <TimerState />
      </div>
    </div>
  );
}
