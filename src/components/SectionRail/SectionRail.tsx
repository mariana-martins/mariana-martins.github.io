import type React from 'react';
import { useEffect, useState } from 'react';

import { SECTIONS } from '@/constants';
import { useSectionNavigation } from '@/hooks/useSectionNavigation';
import { cn } from '@/lib/cn';

const sections = Object.values(SECTIONS);

/**
 * A mouse shortcut beside the page. Hidden from screen readers and the tab
 * order: SectionNav already gives them the same links.
 */
export function SectionRail(): React.JSX.Element {
  const [activeIds, setActiveIds] = useState<string[]>([]);
  const handleNavigation = useSectionNavigation();

  useEffect(() => {
    const visible = new Set<string>();
    const ids = new Map<Element, string>();
    for (const section of sections) {
      const heading = document.getElementById(section.id);
      // The whole section, not its heading: the dot stays on while reading it
      const region = heading?.closest('section') ?? heading;
      if (region) {
        ids.set(region, section.id);
      }
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = ids.get(entry.target);
          if (id === undefined) {
            continue;
          }
          if (entry.isIntersecting) {
            visible.add(id);
          } else {
            visible.delete(id);
          }
        }
        // Columns sit side by side on wide screens, so more than one can be on
        setActiveIds(
          sections.filter(({ id }) => visible.has(id)).map(({ id }) => id),
        );
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    for (const region of ids.keys()) {
      observer.observe(region);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-start gap-1 xl:flex"
    >
      {sections.map((section) => {
        const active = activeIds.includes(section.id);
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            tabIndex={-1}
            onClick={(event) => handleNavigation(event, section.id)}
            className="group relative flex size-11 items-center justify-center rounded-full"
          >
            <span
              className={cn(
                'size-3 rounded-full border-2 transition duration-200',
                'motion-safe:group-hover:scale-125',
                // Not pink: the active dot must clear 3:1 on the light background
                active
                  ? 'border-current bg-current text-purple-200 dark:text-blue-100'
                  : 'border-text-primary/60 dark:border-text-primary-dark/60',
              )}
            />
            <span
              className={cn(
                'tooltip-surface pointer-events-none absolute left-full ml-1 whitespace-nowrap',
                // invisible too: hidden text must not count as text on the page
                'invisible opacity-0 group-hover:visible group-hover:opacity-100',
                'transition-all duration-200',
                'motion-safe:-translate-x-1 motion-safe:group-hover:translate-x-0',
              )}
            >
              {section.label}
            </span>
          </a>
        );
      })}
    </div>
  );
}
