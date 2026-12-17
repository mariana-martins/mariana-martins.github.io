import { type RefObject, useEffect, useRef, useState } from 'react';

/** Long enough for one short line; the buttons are for reading slower */
const STEP_MS = 2000;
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
 * Steps through a drawn scene once, when someone presses play. It renders
 * finished, so it reads as a picture until then, and nothing repaints the page
 * while it scrolls.
 */
export function useScene(count: number, stepMs = STEP_MS): Scene {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(count - 1);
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

  const last = count - 1;

  useEffect(() => {
    if (!isPlaying || !isVisible) {
      return;
    }
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      setIsPlaying(step + 1 < last);
    }, stepMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, isVisible, last, step, stepMs]);

  return {
    ref,
    step,
    isPlaying,
    toggle: () => {
      if (!isPlaying && step === last) {
        setStep(0);
      }
      setIsPlaying(!isPlaying);
    },
    move: (by) => {
      setIsPlaying(false);
      setStep((current) => (current + by + count) % count);
    },
  };
}
