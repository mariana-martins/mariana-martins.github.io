import { type RefObject, useEffect, useRef, useState } from 'react';

import { prefersReducedMotion } from '@/lib/reducedMotion';

const STEP_MS = 3200;
/** The finished picture stays longer before the scene starts again */
const LAST_STEP_MS = 5000;
const VISIBLE_SHARE = 0.35;

export interface Scene {
  ref: RefObject<HTMLElement | null>;
  step: number;
  isPlaying: boolean;
  toggle: () => void;
  /** Moves by hand, which also stops the scene from moving on its own */
  move: (by: 1 | -1) => void;
}

/**
 * Steps through a drawn scene while it is on screen. It renders finished, so
 * the prerendered page, reduced motion and no JavaScript all show the whole
 * picture. Timed steps, not looping CSS: an endless animation keeps a
 * compositor layer per part, and the page flickered while scrolling.
 */
export function useScene(count: number): Scene {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(count - 1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      prefersReducedMotion() ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return;
    }
    let hasStarted = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!hasStarted) {
          hasStarted = true;
          setStep(0);
          setIsPlaying(true);
        }
        setIsVisible(entry.isIntersecting);
      },
      { threshold: VISIBLE_SHARE },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying || !isVisible) {
      return;
    }
    const timer = window.setTimeout(
      () => setStep((current) => (current + 1) % count),
      step === count - 1 ? LAST_STEP_MS : STEP_MS,
    );
    return () => window.clearTimeout(timer);
  }, [count, isPlaying, isVisible, step]);

  return {
    ref,
    step,
    isPlaying,
    toggle: () => setIsPlaying((playing) => !playing),
    move: (by) => {
      setIsPlaying(false);
      setStep((current) => (current + by + count) % count);
    },
  };
}
