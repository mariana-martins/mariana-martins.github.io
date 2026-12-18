import type React from 'react';
import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/cn';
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
    // Full width: a frame of wide glyphs gets the whole line before it wraps
    <span className="grid place-items-center">
      {/* Holds the name's height, so a shorter phrase never pulls the page up */}
      <span
        aria-hidden="true"
        className="relative invisible col-start-1 row-start-1"
      >
        {text}
        {/* Takes the hover: Safari reports each new frame as a fresh one, even after the last */}
        <span
          data-scramble-trigger
          onMouseEnter={scramble}
          className="visible absolute inset-0 z-10"
        />
      </span>
      <span
        // A fresh node per frame: a new node is not a layout shift, a moved one is
        key={display}
        aria-hidden="true"
        data-scramble-display
        className={cn(
          // In the flow, not on top: a frame that still wraps pushes the subtitle down
          'col-start-1 row-start-1',
          // Not pink: it reaches only ~2:1 on the light background
          scrambling && 'text-purple-200 dark:text-blue-100',
        )}
      >
        {display}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
