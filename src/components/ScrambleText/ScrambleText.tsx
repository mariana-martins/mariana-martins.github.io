import type React from 'react';
import { useEffect, useRef, useState } from 'react';

import { prefersReducedMotion } from '@/lib/reducedMotion';

interface ScrambleTextProps {
  text: string;
  alt: string;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const TICK_MS = 40;
const PHASE_TICKS = 12;
const HOLD_TICKS = 30;

function randomGlyph(): string {
  return GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));
}

function mix(target: string, progress: number): string {
  const settled = Math.floor(progress * target.length);
  return target
    .split('')
    .map((letter, index) =>
      index < settled || letter === ' ' ? letter : randomGlyph(),
    )
    .join('');
}

export function ScrambleText({
  text,
  alt,
}: ScrambleTextProps): React.JSX.Element {
  const [display, setDisplay] = useState(text);
  const [scrambling, setScrambling] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    },
    [],
  );

  function scramble(): void {
    if (timerRef.current !== null || prefersReducedMotion()) {
      return;
    }
    const total = PHASE_TICKS * 2 + HOLD_TICKS;
    let tick = 0;
    setScrambling(true);
    timerRef.current = window.setInterval(() => {
      tick += 1;
      if (tick > total) {
        window.clearInterval(timerRef.current as number);
        timerRef.current = null;
        setScrambling(false);
        setDisplay(text);
        return;
      }
      if (tick <= PHASE_TICKS) {
        setDisplay(mix(alt, tick / PHASE_TICKS));
      } else if (tick <= PHASE_TICKS + HOLD_TICKS) {
        setDisplay(alt);
      } else {
        setDisplay(mix(text, (tick - PHASE_TICKS - HOLD_TICKS) / PHASE_TICKS));
      }
    }, TICK_MS);
  }

  return (
    <span className="inline-block" onMouseEnter={scramble}>
      <span
        aria-hidden="true"
        className={scrambling ? 'text-pink dark:text-blue-100' : undefined}
      >
        {display}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
