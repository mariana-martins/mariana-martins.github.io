import type React from 'react';

import { ChevronDown } from 'lucide-react';

import { cn } from '@/lib/cn';

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

export interface SelectProps<T extends string> {
  /** Accessible name: the select shows the current value, not a label */
  label: string;
  value: T;
  options: Array<SelectOption<T>>;
  onChange: (value: T) => void;
}

export function Select<T extends string>({
  label,
  value,
  options,
  onChange,
}: SelectProps<T>): React.JSX.Element {
  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
        className={cn(
          'min-h-11 appearance-none rounded-lg border border-soft bg-soft pl-3 pr-9',
          'text-sm font-medium text-body cursor-pointer touch-manipulation',
          'hover:border-pink/70 dark:hover:border-blue-100/70',
          'transition-colors duration-200 focus-ring',
        )}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute right-3',
          'text-text-primary/70 dark:text-text-primary-dark/70',
        )}
      />
    </label>
  );
}
