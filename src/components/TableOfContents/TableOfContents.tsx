import type React from 'react';
import { useId, useLayoutEffect, useRef, useState } from 'react';

import { ChevronDown } from 'lucide-react';

import { useCurrentSection } from '@/hooks/useCurrentSection';
import { cn } from '@/lib/cn';
import { sectionHeadingId } from '@/lib/sectionHeadingId';

/**
 * The sections of a page. Beside the article on wide screens, where it follows
 * the reader, and behind a button above the text on narrower ones.
 */
export function TableOfContents({
  sections,
}: {
  /** In page order */
  sections: Array<{ id: string; title: string }>;
}): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const listId = useId();
  const currentId = useCurrentSection(
    sections.map(({ id }) => sectionHeadingId(id)),
  );

  const listRef = useRef<HTMLOListElement>(null);
  const markerRef = useRef<HTMLLIElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    const marker = markerRef.current;
    if (!list || !marker) {
      return;
    }
    const placeMarker = (): void => {
      const link = list.querySelector<HTMLElement>('[aria-current]');
      marker.style.opacity = link ? '1' : '0';
      if (link) {
        marker.style.transform = `translateY(${link.offsetTop}px)`;
        marker.style.height = `${link.offsetHeight}px`;
      }
    };
    placeMarker();
    if (typeof ResizeObserver === 'undefined') {
      return;
    }
    // Opening the list, or a larger text size, moves the links
    const observer = new ResizeObserver(placeMarker);
    observer.observe(list);
    return () => observer.disconnect();
  }, [currentId]);

  return (
    <nav
      aria-label="On this page"
      className="pt-6 xl:pt-0 xl:absolute xl:inset-y-0 xl:left-full xl:w-56 xl:pl-4"
    >
      <div className="rounded-xl figure-panel xl:sticky xl:top-6 xl:max-h-[calc(100dvh-3rem)] xl:overflow-y-auto xl:p-2">
        <p
          aria-hidden="true"
          className="hidden xl:block px-2.5 py-2 text-sm font-semibold"
        >
          On this page
        </p>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={listId}
          onClick={() => setIsOpen(!isOpen)}
          className="xl:hidden flex items-center justify-between w-full min-h-11 px-4 rounded-xl text-sm font-semibold cursor-pointer touch-manipulation focus-ring"
        >
          On this page
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={cn(isOpen && 'rotate-180')}
          />
        </button>
        <ol
          ref={listRef}
          id={listId}
          className={cn(
            'relative p-2 pt-0 xl:block xl:p-0',
            !isOpen && 'hidden',
          )}
        >
          <li
            ref={markerRef}
            aria-hidden="true"
            className={cn(
              'absolute top-0 w-0.5 opacity-0 bg-purple-100 dark:bg-pink',
              'transition-all duration-300 ease-out motion-reduce:transition-none',
            )}
          />
          {sections.map(({ id, title }) => {
            const headingId = sectionHeadingId(id);
            const isCurrent = headingId === currentId;
            return (
              <li key={id}>
                <a
                  href={`#${headingId}`}
                  aria-current={isCurrent ? 'location' : undefined}
                  className={cn(
                    'flex items-center min-h-11 px-2.5 py-1 rounded-r-md text-sm/5 focus-ring',
                    'hover:bg-warm-100 dark:hover:bg-white/10',
                  )}
                >
                  {title}
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
