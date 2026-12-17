import type React from 'react';

import type { ScoreCard } from '@/types';

/** A bar per score: solid for the first one, accented for what it gained */
export function ScoreBars({ card }: { card: ScoreCard }): React.JSX.Element {
  return (
    <figure className="flex flex-col gap-4 p-5 sm:p-6 rounded-2xl bg-soft border border-soft">
      <figcaption className="text-base font-semibold">
        {card.caption}
      </figcaption>
      <ul className="flex flex-col gap-4">
        {card.scores.map(({ label, before, after, outOf }) => (
          <li key={label} className="flex flex-col gap-1.5 text-sm">
            <p className="flex justify-between gap-4">
              <span className="font-medium">{label}</span>
              <span className="tabular-nums whitespace-nowrap">
                {before} to <strong>{after}</strong> of {outOf}
              </span>
            </p>
            <span
              aria-hidden="true"
              className="flex h-2.5 rounded-full overflow-hidden bg-text-primary/20 dark:bg-text-primary-dark/25"
            >
              <span
                className="bg-green-400 dark:bg-green-100"
                style={{ width: `${(before / outOf) * 100}%` }}
              />
              <span
                className="bg-purple-200 dark:bg-pink"
                style={{ width: `${((after - before) / outOf) * 100}%` }}
              />
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
