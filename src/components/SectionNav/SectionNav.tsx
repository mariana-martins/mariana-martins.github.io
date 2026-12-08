import type React from 'react';
import { useRef } from 'react';

import { SECTIONS } from '@/constants';
import { useSectionNavigation } from '@/hooks/useSectionNavigation';
import { cn } from '@/lib/cn';

export function SectionNav(): React.JSX.Element {
  const navRef = useRef<HTMLElement>(null);
  const handleNavigation = useSectionNavigation();

  return (
    <nav
      ref={navRef}
      aria-label="Page sections"
      className={cn(
        'sr-only focus-within:not-sr-only',
        'focus-within:absolute focus-within:top-4 focus-within:left-4 focus-within:z-50',
        'focus-within:p-4 focus-within:rounded-lg',
        'focus-within:bg-warm-100 dark:focus-within:bg-blue-100',
        'focus-within:shadow-lg focus-within:ring-2',
        'focus-within:ring-pink dark:focus-within:ring-blue-300',
      )}
    >
      <p className="text-sm font-semibold mb-2 text-text-primary">
        Jump to section:
      </p>
      <ul className="flex flex-col gap-1" role="list">
        {Object.values(SECTIONS).map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={(e) => handleNavigation(e, section.id)}
              onKeyDown={(e) => handleNavigation(e, section.id)}
              className={cn(
                'block px-3 py-1.5 rounded-md text-sm',
                'text-text-primary',
                'hover:bg-pink/20 dark:hover:bg-blue-100/20',
                'focus:outline-none focus-visible:ring-2',
                'focus-visible:ring-blue-300',
                'transition-colors duration-150',
              )}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
