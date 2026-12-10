import type React from 'react';

import { MargotRating } from '@components/MargotRating/MargotRating';
import { BookOpen, Film, GraduationCap, Headphones, Tv } from 'lucide-react';

import { cn } from '@/lib/cn';
import {
  getPickSubtitle,
  PICK_CATEGORY_LABELS,
  PICK_STATUS_LABELS,
} from '@/lib/picks';
import type { PickCategory, PickItem, PickStatus } from '@/types';

// UTC, so the server and the browser print the same month
const FINISHED_FORMAT = new Intl.DateTimeFormat('en-AU', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const sealColors: Record<PickStatus, string> = {
  planned: 'text-blue-200 dark:text-blue-100',
  'in-progress': 'text-purple-200 dark:text-warm-400',
  completed: 'text-green-400 dark:text-green-100',
};

const categoryIcon: Record<PickCategory, React.ReactNode> = {
  book: <BookOpen size={20} aria-hidden="true" />,
  audiobook: <Headphones size={20} aria-hidden="true" />,
  course: <GraduationCap size={20} aria-hidden="true" />,
  movie: <Film size={20} aria-hidden="true" />,
  series: <Tv size={20} aria-hidden="true" />,
};

const stubColors: Record<PickCategory, string> = {
  book: 'bg-warm-200',
  audiobook: 'bg-blue-100',
  course: 'bg-purple-50',
  movie: 'bg-blue-50',
  series: 'bg-green-50',
};

// finishedAt is YYYY-MM, checked in data.test.js
function formatFinishedAt(finishedAt: string): string {
  return FINISHED_FORMAT.format(new Date(`${finishedAt}-01T00:00:00Z`));
}

function PickStatusSeal({ status }: { status: PickStatus }): React.JSX.Element {
  return (
    <span
      className={cn(
        'ml-auto inline-flex items-center gap-1.5 rounded-md border-2 border-current px-2 py-0.5',
        'text-[10px] font-semibold uppercase tracking-[0.08em]',
        sealColors[status],
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      <span className="sr-only">Status: </span>
      {PICK_STATUS_LABELS[status]}
    </span>
  );
}

function PickTitle({ item }: { item: PickItem }): React.JSX.Element {
  return (
    <h3 className="font-semibold text-lg text-balance leading-snug">
      {item.link ? (
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'underline decoration-2 underline-offset-2 decoration-transparent',
            'hover:decoration-pink focus:decoration-pink',
            'dark:hover:text-blue-100 dark:hover:decoration-blue-100',
            'dark:focus:decoration-blue-100',
            'focus-ring',
            'transition-colors duration-200',
          )}
        >
          {item.title}
          <span className="sr-only">
            {' '}
            (opens in new tab, {PICK_CATEGORY_LABELS[item.category]} by{' '}
            {getPickSubtitle(item)})
          </span>
        </a>
      ) : (
        item.title
      )}
    </h3>
  );
}

export interface PickCardProps {
  item: PickItem;
  /** The main page keeps scores private; the drawer shows them */
  showRating?: boolean;
  showNote?: boolean;
}

export function PickCard({
  item,
  showRating = false,
  showNote = false,
}: PickCardProps): React.JSX.Element {
  const rating =
    showRating && item.status === 'completed' ? item.rating : undefined;
  // The finish date sits with the rating, in the drawer only
  const finishedAt = showRating ? item.finishedAt : undefined;
  const note = showNote ? item.note : undefined;

  return (
    <li
      className={cn(
        'grow flex flex-col rounded-2xl ticket-lift',
        'motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-0.5',
        'focus-ring',
      )}
    >
      <div
        className={cn(
          'ticket-card grow flex rounded-2xl',
          'bg-white/70 dark:bg-indigo-200/80',
          'border border-indigo-200/10 dark:border-white/10',
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            'flex w-14 flex-none items-center justify-center text-text-primary',
            stubColors[item.category],
          )}
        >
          {categoryIcon[item.category]}
        </div>

        <div className="flex-1 flex flex-col gap-1 min-w-0 p-4 pl-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-heading text-[11px] font-semibold tracking-[0.1em] uppercase text-muted">
              {PICK_CATEGORY_LABELS[item.category]}
            </span>
            <PickStatusSeal status={item.status} />
          </div>

          <PickTitle item={item} />
          <p className="text-sm text-text-primary/80 dark:text-text-primary-dark/80">
            {getPickSubtitle(item)}
          </p>

          {(rating !== undefined || finishedAt !== undefined) && (
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
              {rating !== undefined && <MargotRating rating={rating} />}
              {finishedAt !== undefined && (
                <span className="text-xs text-muted">
                  Finished{' '}
                  <time dateTime={finishedAt} className="tabular-nums">
                    {formatFinishedAt(finishedAt)}
                  </time>
                </span>
              )}
            </div>
          )}

          {note && (
            <p className="mt-2 mb-1 border-l-2 border-pink pl-2.5 text-sm italic text-text-primary/80 dark:text-text-primary-dark/80">
              {note}
            </p>
          )}
        </div>
      </div>
    </li>
  );
}
