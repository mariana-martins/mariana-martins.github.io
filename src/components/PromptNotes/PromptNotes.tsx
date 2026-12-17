import type React from 'react';

import { cn } from '@/lib/cn';
import type { PromptNotes as PromptNotesData } from '@/types';

/** The same request twice: the lazy prompt, then the one that worked */
export function PromptNotes({
  notes: { before, after },
}: {
  notes: PromptNotesData;
}): React.JSX.Element {
  const note = 'flex flex-col gap-3 p-5 rounded-2xl text-text-primary';
  const heading = 'font-heading text-lg font-medium';
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className={cn(note, 'bg-warm-300 dark:bg-warm-400')}>
        <p className={heading}>{before.title}</p>
        <p className="text-base/7">“{before.text}”</p>
      </div>
      <div className={cn(note, 'bg-green-25 dark:bg-green-50')}>
        <p className={heading}>{after.title}</p>
        <dl className="flex flex-col gap-3 text-base/7">
          {after.parts.map(({ label, text }) => (
            <div key={label}>
              <dt className="text-sm font-semibold">{label}</dt>
              <dd>“{text}”</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
