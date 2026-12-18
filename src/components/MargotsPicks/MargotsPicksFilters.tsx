import type React from 'react';
import { useLayoutEffect, useRef } from 'react';

import { cn } from '@/lib/cn';
import type { PickCategoryFilter, PickCategoryFilterGroup } from '@/lib/picks';

export interface MargotsPicksFiltersProps {
  filters: PickCategoryFilterGroup[];
  category: PickCategoryFilter;
  onCategoryChange: (category: PickCategoryFilter) => void;
}

export function MargotsPicksFilters({
  filters,
  category,
  onCategoryChange,
}: MargotsPicksFiltersProps): React.JSX.Element {
  const options: Array<{ value: PickCategoryFilter; label: string }> = [
    { value: 'all', label: 'All' },
    ...filters.map(({ value, label }) => ({ value, label })),
  ];

  const groupRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const group = groupRef.current;
    const pill = pillRef.current;
    if (!group || !pill) {
      return;
    }
    const placePill = (): void => {
      const pressed = group.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!pressed) {
        return;
      }
      // The first placement jumps: sliding in from the corner would look broken
      const isFirst = pill.style.opacity !== '1';
      if (isFirst) {
        pill.style.transition = 'none';
      }
      pill.style.opacity = '1';
      pill.style.transform = `translate(${pressed.offsetLeft}px, ${pressed.offsetTop}px)`;
      pill.style.width = `${pressed.offsetWidth}px`;
      pill.style.height = `${pressed.offsetHeight}px`;
      if (isFirst) {
        pill.getBoundingClientRect();
        pill.style.transition = '';
      }
    };
    placePill();
    if (typeof ResizeObserver === 'undefined') {
      return;
    }
    // The buttons wrap onto new rows as the drawer narrows
    const observer = new ResizeObserver(placePill);
    observer.observe(group);
    return () => observer.disconnect();
  }, [category]);

  return (
    <div
      ref={groupRef}
      role="group"
      aria-label="Filter by type"
      className="relative flex flex-wrap gap-1 rounded-3xl border-2 border-soft bg-soft p-1"
    >
      <span
        ref={pillRef}
        aria-hidden="true"
        className={cn(
          'absolute top-0 left-0 rounded-full opacity-0',
          'bg-pink/40 dark:bg-blue-100/30',
          'transition-[transform,width,height] duration-300 ease-out motion-reduce:transition-none',
        )}
      />
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === category}
          onClick={() => onCategoryChange(option.value)}
          className={cn(
            // Wraps on a phone, each row filled, so no type hides off screen
            'relative min-h-11 flex-auto rounded-full px-3 text-sm font-medium cursor-pointer touch-manipulation',
            'text-text-primary/80 dark:text-text-primary-dark/80',
            'hover:text-text-primary dark:hover:text-text-primary-dark',
            'aria-pressed:font-semibold aria-pressed:text-text-primary',
            'dark:aria-pressed:text-text-primary-dark',
            'focus-ring transition-colors duration-200',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
