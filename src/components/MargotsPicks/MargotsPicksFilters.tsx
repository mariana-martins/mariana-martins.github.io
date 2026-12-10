import type React from 'react';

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

  return (
    <div
      role="group"
      aria-label="Filter by type"
      className="flex flex-wrap gap-1 rounded-3xl border-2 border-soft bg-soft p-1"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === category}
          onClick={() => onCategoryChange(option.value)}
          className={cn(
            // Wraps on a phone, each row filled, so no type hides off screen
            'min-h-11 flex-auto rounded-full px-3 text-sm font-medium cursor-pointer touch-manipulation',
            'text-text-primary/80 dark:text-text-primary-dark/80',
            'hover:text-text-primary dark:hover:text-text-primary-dark',
            'aria-pressed:bg-pink/40 aria-pressed:font-semibold aria-pressed:text-text-primary',
            'dark:aria-pressed:bg-blue-100/30 dark:aria-pressed:text-text-primary-dark',
            'focus-ring transition-colors duration-200',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
