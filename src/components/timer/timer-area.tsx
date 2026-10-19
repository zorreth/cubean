'use client';

import { ScrambleGenerator } from '../scramble/scramble-generator';
import { ScramblePreview } from '../scramble/scramble-preview';
import { TimerState } from './timer-state';
import { Timer } from './timer';
import { puzzle } from '@/db/schema';
import { useState, useRef, useEffect, useCallback } from 'react';
import { useTimerStateStore } from '@/store/timer-state';
import { createSolve } from '@/actions/solves';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { useScrambleStore } from '@/store/scramble';
import { useSolvesStore } from '@/store/solves';

// Time (in ms) the user has to hold the spacebar before the timer starts
const READY_TIME = 600;

interface TimerAreaProps {
  puzzles: (typeof puzzle.$inferSelect)[];
}

export function TimerArea({ puzzles }: TimerAreaProps) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [hasCompletedSolve, setHasCompletedSolve] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const startedAt = useRef<Date | null>(null);
  const pressedAt = useRef<Date | null>(null);
  const pressTimeout = useRef<NodeJS.Timeout | null>(null);
  const timerInterval = useRef<NodeJS.Timeout | null>(null);

  const { timerState, setTimerState } = useTimerStateStore();
  const { selectedPuzzleId, setDisabled } = useSelectedPuzzleStore();
  const { scramble, updateScramble } = useScrambleStore();

  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

  const addSolve = useSolvesStore((s) => s.addSolve);

  const prepareTimer = useCallback(() => {
    pressedAt.current = new Date();
    setTimerState('preparing');

    pressTimeout.current = setTimeout(() => {
      setTimerState('ready');
    }, READY_TIME);
  }, [setTimerState]);

  const startTimer = useCallback(() => {
    if (!pressedAt.current) return;

    if (
      timerState === 'preparing' &&
      Date.now() - pressedAt.current.getTime() < READY_TIME &&
      pressTimeout.current
    ) {
      clearTimeout(pressTimeout.current);
      setTimerState('idle');
    }

    if (timerState === 'ready') {
      startedAt.current = new Date();
      setTimerState('running');

      setDisabled(true);

      timerInterval.current = setInterval(() => {
        if (startedAt.current) {
          setElapsedMs(Date.now() - startedAt.current.getTime());
        }
      }, 10);
    }
  }, [setDisabled, setTimerState, timerState]);

  const stopTimer = useCallback(async () => {
    if (!timerInterval.current || !startedAt.current) return;

    const time = Date.now() - startedAt.current.getTime();

    setElapsedMs(time);
    setDisabled(false);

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
        const newSolve = await createSolve({
          time,
          scramble,
          puzzleId: selectedPuzzleId,
        });
        addSolve(newSolve);
        setHasCompletedSolve(true);
      } catch (error) {
        console.error('Failed to create solve', error);
      } finally {
        setIsSaving(false);
      }
    }
  }, [
    addSolve,
    scramble,
    selectedPuzzle,
    selectedPuzzleId,
    setDisabled,
    setTimerState,
    updateScramble,
  ]);

  useEffect(() => {
    const onKeydown = (e: KeyboardEvent) => {
      const target = e.target;

      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest(
            'a, input, textarea, select, button, [role="textbox"]',
          ))
      ) {
        return;
      }

      if (e.repeat || e.altKey || e.metaKey || e.ctrlKey) return;

      if (timerState === 'running') {
        e.preventDefault();
        stopTimer();
      }

      if (e.code === 'Space' && timerState === 'idle') {
        e.preventDefault();
        prepareTimer();
      }
    };

    const onKeyup = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        startTimer();
      }
    };

    window.addEventListener('keydown', onKeydown);
    window.addEventListener('keyup', onKeyup);

    return () => {
      window.removeEventListener('keydown', onKeydown);
      window.removeEventListener('keyup', onKeyup);
    };
  }, [
    timerState,
    pressedAt,
    startedAt,
    pressTimeout,
    prepareTimer,
    startTimer,
    stopTimer,
  ]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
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
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    startTimer();
  };

  const onPointerCancel = () => {
    if (pressTimeout.current) {
      clearTimeout(pressTimeout.current);
    }

    setTimerState('idle');
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      className="flex-1 flex flex-col py-8 justify-between items-center"
    >
      <ScrambleGenerator puzzles={puzzles} />

      <Timer
        elapsedMs={elapsedMs}
        hasCompletedSolve={hasCompletedSolve}
        isSaving={isSaving}
      />

      <div className="flex flex-col items-center gap-2 mt-auto">
        <ScramblePreview puzzles={puzzles} />
        <TimerState />
      </div>
    </div>
  );
}
