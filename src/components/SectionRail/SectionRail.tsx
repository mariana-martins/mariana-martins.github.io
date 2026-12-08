import type React from 'react';
import { useEffect, useState } from 'react';

import { SECTIONS } from '@/constants';
import { useSectionNavigation } from '@/hooks/useSectionNavigation';
import { cn } from '@/lib/cn';

export function SectionRail(): React.JSX.Element {
  const [activeId, setActiveId] = useState<string | null>(null);
  const handleNavigation = useSectionNavigation();

  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        }
        // Section order decides the active dot when several are in the band
        const next = Object.values(SECTIONS).find((section) =>
          visible.has(section.id),
        );
        if (next) {
          setActiveId(next.id);
        }
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    for (const section of Object.values(SECTIONS)) {
      const heading = document.getElementById(section.id);
      if (heading) {
        observer.observe(heading);
      }
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="On this page"
      className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-1 xl:flex"
    >
      {Object.values(SECTIONS).map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          aria-label={section.label}
          aria-current={activeId === section.id ? 'true' : undefined}
          onClick={(event) => handleNavigation(event, section.id)}
          className="focus-ring flex size-11 items-center justify-center rounded-full"
        >
          <span
            aria-hidden="true"
            className={cn(
              'size-3 rounded-full border-2 transition-colors duration-200',
              activeId === section.id
                ? 'border-pink bg-pink dark:border-blue-100 dark:bg-blue-100'
                : 'border-text-primary/60 dark:border-text-primary-dark/60',
            )}
          />
        </a>
      ))}
    </nav>
  );
}
