import type React from 'react';

import { InlineText } from '@components/Article/Article';
import { Check } from 'lucide-react';

import { cn } from '@/lib/cn';
import type { GuideStep } from '@/types';

export function GuideSteps({
  steps,
}: {
  steps: GuideStep[];
}): React.JSX.Element {
  return (
    <ol className="flex flex-col gap-3">
      {steps.map(({ id, title, text, badge, checklist }, index) => (
        <li
          key={id}
          className={cn(
            'flex flex-col sm:flex-row gap-x-5 gap-y-3 p-5 rounded-xl bg-soft',
            badge ? 'border-2 border-accent sm:p-6' : 'border border-soft',
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'grid place-items-center size-11 shrink-0 rounded-full',
              'font-heading text-xl font-medium text-text-primary',
              badge ? 'bg-pink' : 'bg-warm-400',
            )}
          >
            {index + 1}
          </span>
          <div className="flex flex-col gap-3 min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:min-h-11">
              <h3 className="font-heading text-xl font-medium text-balance">
                {title}
              </h3>
              {badge && (
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-pink text-text-primary">
                  {badge}
                </span>
              )}
            </div>
            <p className="max-w-[65ch] text-base/7 text-pretty">
              <InlineText text={text} />
            </p>
            {checklist && (
              <ul className="grid gap-x-6 gap-y-3 md:grid-cols-2 pt-1">
                {checklist.map((item) => (
                  <li key={item.term} className="flex gap-2.5 text-sm/6">
                    <Check
                      size={18}
                      aria-hidden="true"
                      className="mt-0.75 shrink-0 text-green-400 dark:text-green-100"
                    />
                    <p className="min-w-0">
                      <strong className="font-semibold">{item.term}:</strong>{' '}
                      <InlineText text={item.text} />
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
