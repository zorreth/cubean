'use client';

import { ScrambleGenerator } from '../scramble/scramble-generator';
import { ScramblePreview } from '../scramble/scramble-preview';
import { TimerState } from './timer-state';
import { Timer } from './timer';
import { puzzle } from '@/db/schema';
import { useState, useRef, useEffect } from 'react';
import { useTimerStateStore } from '@/store/timer-state';
import { createSolve } from '@/actions/solves';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';

// Time (in ms) the user has to hold the spacebar before the timer starts
const READY_TIME = 600;

interface TimerAreaProps {
  puzzles: (typeof puzzle.$inferSelect)[];
}

export function TimerArea({ puzzles }: TimerAreaProps) {
  const [elapsedMs, setElapsedMs] = useState(0);

  const startedAt = useRef<Date | null>(null);
  const pressedAt = useRef<Date | null>(null);
  const pressTimeout = useRef<NodeJS.Timeout | null>(null);
  const timerInterval = useRef<NodeJS.Timeout | null>(null);

  const { timerState, setTimerState } = useTimerStateStore();
  const { selectedPuzzleId, setDisabled } = useSelectedPuzzleStore();

  const prepareTimer = () => {
    pressedAt.current = new Date();
    setTimerState('preparing');

    pressTimeout.current = setTimeout(() => {
      setTimerState('ready');
    }, READY_TIME);
  };

  const startTimer = () => {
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
  };

  const stopTimer = async () => {
    if (!timerInterval.current || !startedAt.current) return;

    const time = Date.now() - startedAt.current.getTime();

    setElapsedMs(time);
    setDisabled(false);

    clearInterval(timerInterval.current);
    setTimerState('idle');

    await createSolve({ time, puzzleId: selectedPuzzleId });
  };

  useEffect(() => {
    const onKeydown = (e: KeyboardEvent) => {
      const target = e.target;

      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest('input, textarea, select, [role="textbox"]'))
      ) {
        return;
      }

      if (e.repeat || e.altKey || e.metaKey || e.ctrlKey) return;

      e.preventDefault();

      if (timerState === 'running') {
        stopTimer();
      }

      if (e.code === 'Space' && timerState === 'idle') {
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
  }, [timerState, pressedAt, startedAt, pressTimeout]);

  const onPointerDown = () => {
    switch (timerState) {
      case 'running':
        stopTimer();
        break;

      case 'idle':
        prepareTimer();
        break;
    }
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerUp={startTimer}
      className="flex-1 flex flex-col py-8 justify-between items-center"
    >
      <ScrambleGenerator puzzles={puzzles} />
      <Timer elapsedMs={elapsedMs} />

      <div className="flex flex-col items-center gap-2">
        <ScramblePreview puzzles={puzzles} />
        <TimerState />
      </div>
    </div>
  );
}
