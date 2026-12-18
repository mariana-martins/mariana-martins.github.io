import type React from 'react';

import { FigureCaption, InlineText } from '@components/Article/Article';
import {
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
  Pause,
  Play,
} from 'lucide-react';

import { useScene } from '@/hooks/useScene';
import { cn } from '@/lib/cn';
import type { Paragraph } from '@/types';

function SceneButton({
  label,
  icon: Icon,
  onClick,
}: {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
}): React.JSX.Element {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'grid place-items-center size-11 rounded-full cursor-pointer touch-manipulation',
        'hover:bg-warm-100 dark:hover:bg-white/10 focus-ring',
      )}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
}

/** A picture told in steps, with a line of text for each and controls */
export function Scene({
  caption,
  steps,
  stepMs,
  startMs,
  beats,
  wideOnly = false,
  children,
}: {
  caption: Paragraph;
  steps: Paragraph[];
  stepMs?: number;
  /** How long the first step stays; as long as the others by default */
  startMs?: number;
  /** Smaller moves inside each step; one each by default */
  beats?: number[];
  /** No controls below `lg`, for a drawing that only moves on wide screens */
  wideOnly?: boolean;
  children: (step: number, beat: number) => React.ReactNode;
}): React.JSX.Element {
  const { ref, step, beat, isPlaying, toggle, move } = useScene(
    beats ?? steps.map(() => 1),
    stepMs,
    startMs,
  );
  const PlayIcon = isPlaying ? Pause : Play;

  return (
    <figure ref={ref} data-step={step} className="flex flex-col gap-4">
      {children(step, beat)}
      <div className={cn('flex flex-col gap-2', wideOnly && 'hidden lg:flex')}>
        <div aria-hidden="true" className="flex gap-1">
          {steps.map((text, index) => (
            <span
              key={text}
              className={cn(
                'h-1 flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none',
                index <= step
                  ? 'bg-purple-100 dark:bg-pink'
                  : 'bg-text-primary/20 dark:bg-text-primary-dark/25',
              )}
            />
          ))}
        </div>
        <div className="flex flex-col-reverse sm:flex-row items-start justify-between gap-x-4">
          {/* Every line shares one cell, so a longer one never moves the page */}
          <div aria-hidden="true" className="grid flex-1 sm:pt-2.5 text-sm/6">
            {steps.map((text, index) => (
              <p
                key={text}
                className={cn(
                  'col-start-1 row-start-1',
                  index !== step && 'invisible',
                )}
              >
                <span className="font-semibold tabular-nums">
                  {index + 1} / {steps.length}
                </span>{' '}
                <InlineText text={text} />
              </p>
            ))}
          </div>
          <div className="flex shrink-0 -ml-3 sm:ml-0">
            <SceneButton
              label="Previous step"
              icon={ChevronLeft}
              onClick={() => move(-1)}
            />
            <button
              type="button"
              onClick={toggle}
              className={cn(
                'inline-flex items-center justify-center gap-2 w-24 h-11 rounded-full text-sm font-medium',
                'border-2 border-accent cursor-pointer touch-manipulation',
                'hover:bg-warm-100 dark:hover:bg-white/10 focus-ring motion-reduce:hidden',
              )}
            >
              <PlayIcon size={16} aria-hidden="true" />
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <SceneButton
              label="Next step"
              icon={ChevronRight}
              onClick={() => move(1)}
            />
          </div>
        </div>
        {/* Read out only when someone moves it, never while it plays */}
        <p aria-live={isPlaying ? 'off' : 'polite'} className="sr-only">
          Step {step + 1} of {steps.length}: {steps[step].replace(/`/g, '')}
        </p>
      </div>
      <FigureCaption text={caption} />
    </figure>
  );
}
