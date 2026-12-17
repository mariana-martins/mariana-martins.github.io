import type React from 'react';
import { useEffect, useRef, useState } from 'react';

import { FigureCaption } from '@components/Article/Article';
import { RotateCcw } from 'lucide-react';

import { cn } from '@/lib/cn';
import { prefersReducedMotion } from '@/lib/reducedMotion';
import type { Comic } from '@/types';

import { MargotAtWork } from './MargotAtWork';

/** The last line lands before five seconds, so it needs no pause (WCAG 2.2.2) */
const LINE_DELAY_MS = 1100;
const VISIBLE_SHARE = 0.6;

/**
 * A short joke, told once when it comes into view. It renders finished, so the
 * prerendered page, reduced motion and no JavaScript all show every line.
 */
export function ReviewComic({ comic }: { comic: Comic }): React.JSX.Element {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<'finished' | 'waiting' | 'playing'>(
    'finished',
  );
  const [run, setRun] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      prefersReducedMotion() ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('playing');
          observer.disconnect();
        } else {
          setState('waiting');
        }
      },
      { threshold: VISIBLE_SHARE },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const isPlaying = state === 'playing';

  return (
    <figure ref={ref} className="flex flex-col gap-3">
      <div
        className={cn(
          'relative grid sm:grid-cols-2 items-end gap-x-4 px-5 pt-6 rounded-2xl overflow-hidden',
          'bg-purple-25 dark:bg-blue-50 text-text-primary',
        )}
      >
        <ol
          key={`lines-${run}`}
          className="flex flex-col gap-3 pb-6 text-base/6"
        >
          {comic.lines.map((line, index) => (
            <li
              key={line.text}
              style={{ animationDelay: `${index * LINE_DELAY_MS + 200}ms` }}
              className={cn(
                'max-w-[85%] px-4 py-2.5 rounded-2xl',
                line.from === 'margot'
                  ? 'self-start bg-white rounded-bl-sm font-medium'
                  : 'self-end bg-warm-300 dark:bg-warm-400 rounded-br-sm',
                state === 'waiting' && 'invisible',
                isPlaying && 'animate-swap-in',
              )}
            >
              <span className="sr-only">
                {line.from === 'margot' ? 'Margot: ' : 'AI agent: '}
              </span>
              {line.text}
            </li>
          ))}
        </ol>
        <MargotAtWork
          key={`margot-${run}`}
          className="sm:order-first"
          tailClassName={isPlaying ? 'animate-margot-wiggle' : undefined}
          tailDelayMs={comic.lines.length * LINE_DELAY_MS - 600}
        />
      </div>
      <div className="flex flex-col items-center gap-1">
        <FigureCaption text={comic.caption} />
        <button
          type="button"
          onClick={() => {
            setState('playing');
            setRun((current) => current + 1);
          }}
          className={cn(
            'inline-flex items-center gap-2 min-h-[44px] px-3 shrink-0 rounded-full text-sm font-medium',
            'cursor-pointer touch-manipulation hover:bg-warm-100 dark:hover:bg-white/10 focus-ring',
            'motion-reduce:hidden',
          )}
        >
          <RotateCcw size={16} aria-hidden="true" />
          Play again
        </button>
      </div>
    </figure>
  );
}
