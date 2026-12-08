import type React from 'react';
import { useCallback } from 'react';

import { prefersReducedMotion } from '@/lib/reducedMotion';

/** Moves focus to a section heading and scrolls it into view */
export function useSectionNavigation(): (
  event: React.MouseEvent | React.KeyboardEvent,
  targetId: string,
) => void {
  return useCallback(
    (event: React.MouseEvent | React.KeyboardEvent, targetId: string): void => {
      if (
        event.type === 'click' ||
        (event.type === 'keydown' &&
          'key' in event &&
          (event.key === 'Enter' || event.key === ' '))
      ) {
        event.preventDefault();
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          if (!targetElement.hasAttribute('tabindex')) {
            targetElement.setAttribute('tabindex', '-1');
          }
          targetElement.focus();
          // An explicit `behavior` overrides CSS scroll-behavior, so check here
          targetElement.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      }
    },
    [],
  );
}
