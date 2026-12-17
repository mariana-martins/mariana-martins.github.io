import { type RefObject, useEffect, useRef, useState } from 'react';

/** Long enough for one short line; the buttons are for reading slower */
const STEP_MS = 2000;
const BEAT_MS = 650;
const VISIBLE_SHARE = 0.35;

interface Position {
  step: number;
  beat: number;
}

export interface Scene extends Position {
  ref: RefObject<HTMLElement | null>;
  isPlaying: boolean;
  toggle: () => void;
  /** Moves by hand, which also stops the scene from moving on its own */
  move: (by: 1 | -1) => void;
}

/**
 * Steps through a drawn scene once, when someone presses play. It renders
 * finished, so it reads as a picture until then, and nothing repaints the page
 * while it scrolls. `beats` splits each step into smaller moves; moving by hand
 * shows the step with all of its beats done.
 */
export function useScene(
  beats: number[],
  stepMs = STEP_MS,
  startMs = stepMs,
): Scene {
  const ref = useRef<HTMLElement>(null);
  const last = beats.length - 1;
  const [{ step, beat }, setPosition] = useState<Position>({
    step: last,
    beat: beats[last] - 1,
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: VISIBLE_SHARE },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const isStepDone = beat === beats[step] - 1;
  const next = isStepDone
    ? { step: step + 1, beat: 0 }
    : { step, beat: beat + 1 };
  const isNextTheEnd = next.step === last && next.beat === beats[last] - 1;

  const restMs = step === 0 ? startMs : stepMs;

  useEffect(() => {
    if (!isPlaying || !isVisible) {
      return;
    }
    const timer = window.setTimeout(
      () => {
        setPosition({ step: next.step, beat: next.beat });
        setIsPlaying(!isNextTheEnd);
      },
      isStepDone ? restMs : BEAT_MS,
    );
    return () => window.clearTimeout(timer);
  }, [
    isPlaying,
    isVisible,
    isStepDone,
    isNextTheEnd,
    next.step,
    next.beat,
    restMs,
  ]);

  return {
    ref,
    step,
    beat,
    isPlaying,
    toggle: () => {
      if (!isPlaying && step === last && isStepDone) {
        setPosition({ step: 0, beat: 0 });
      }
      setIsPlaying(!isPlaying);
    },
    move: (by) => {
      setIsPlaying(false);
      const target = (step + by + beats.length) % beats.length;
      setPosition({ step: target, beat: beats[target] - 1 });
    },
  };
}
