import type React from 'react';

import { InlineText } from '@components/Article/Article';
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
  className,
}: {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
  className?: string;
}): React.JSX.Element {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'grid place-items-center size-11 rounded-full cursor-pointer touch-manipulation',
        'hover:bg-warm-100 dark:hover:bg-white/10 focus-ring',
        className,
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
  className,
  children,
}: {
  caption: Paragraph;
  steps: Paragraph[];
  className?: string;
  children: (step: number) => React.ReactNode;
}): React.JSX.Element {
  const { ref, step, isPlaying, toggle, move } = useScene(steps.length);

  return (
    <figure
      ref={ref}
      data-step={step}
      className={cn('flex flex-col gap-4', className)}
    >
      {children(step)}
      <div className="flex flex-col gap-2">
        <div aria-hidden="true" className="flex gap-1">
          {steps.map((text, index) => (
            <span
              key={text}
              className={cn(
                'h-1 flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none',
                index <= step
                  ? 'bg-purple-200 dark:bg-pink'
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
            {/* Motion that starts by itself needs a way to stop it (WCAG 2.2.2) */}
            <SceneButton
              label={isPlaying ? 'Pause' : 'Play'}
              icon={isPlaying ? Pause : Play}
              onClick={toggle}
              className="motion-reduce:hidden"
            />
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
      <figcaption className="text-sm">
        <InlineText text={caption} />
      </figcaption>
    </figure>
  );
}
