import type React from 'react';
import { useEffect, useRef, useState } from 'react';

import { PawPrint } from 'lucide-react';

import { SECTIONS } from '@/constants';
import { data } from '@/data';
import { cn } from '@/lib/cn';

const GREETING_MS = 1200;

export function AboutMe(): React.JSX.Element {
  const { introduction } = data;
  const [greeting, setGreeting] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    },
    [],
  );

  function greetMargot(): void {
    if (greeting) {
      return;
    }
    setGreeting(true);
    timeoutRef.current = window.setTimeout(
      () => setGreeting(false),
      GREETING_MS,
    );
  }

  return (
    <section
      className={cn('w-full px-2 py-12', 'text-body', 'border-b-dashed-custom')}
      aria-labelledby={SECTIONS.about.id}
    >
      <div
        className={cn(
          'flex flex-col gap-8 md:gap-12',
          'md:flex-row md:items-center',
        )}
      >
        <div className="flex-1 order-2 md:order-1 flex flex-col gap-4 animate-fade-in-up">
          <h2
            id={SECTIONS.about.id}
            tabIndex={-1}
            className={cn('section-heading', 'self-start')}
          >
            {SECTIONS.about.label}
          </h2>
          <p
            className={cn(
              'text-base/7 md:text-lg/8',
              'tracking-wide text-pretty font-light',
              'max-w-[40ch] md:max-w-[60ch]',
            )}
          >
            {introduction}
          </p>
        </div>

        <div className="order-1 md:order-2 self-center md:self-auto">
          <button
            type="button"
            onClick={greetMargot}
            className={cn(
              // ring-4: the circular ring needs more pixels to clear the e2e diff threshold
              'rounded-full cursor-pointer',
              'focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-focus',
            )}
          >
            {/* Two layers: swapping one animation for another would replay the entrance */}
            <span className="block animate-fade-in-scale">
              <span
                className={cn(
                  'relative block',
                  greeting && 'motion-safe:animate-margot-wiggle',
                )}
              >
                {/* Stable public/ URL: og:image and the JSON-LD point at it too */}
                <img
                  src="/avatar.webp"
                  alt="Me and my dog, Margot, a very fluffy white dog!"
                  width={256}
                  height={256}
                  fetchPriority="high"
                  className={cn(
                    'w-48 h-48 md:w-64 md:h-64',
                    'object-cover shape-blob',
                    'bg-linear-to-tr from-warm-400 via-warm-200 to-pink',
                    'dark:from-purple-50 dark:to-blue-50',
                  )}
                />
                <span className="sr-only">Say hello to Margot</span>
                {greeting && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      // Centred above the avatar; without motion the paw stands still there
                      'absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full',
                      'motion-safe:opacity-0 motion-safe:animate-paw-pop',
                    )}
                  >
                    {/* Emoji paws are dark glyphs; the icon follows the theme */}
                    <PawPrint size={36} className="icon-accent" />
                  </span>
                )}
              </span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
