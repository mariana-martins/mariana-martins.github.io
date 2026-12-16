import type React from 'react';

import { InlineText } from '@components/Article/Article';
import type { LucideIcon } from 'lucide-react';

import { cn } from '@/lib/cn';
import type { Paragraph } from '@/types';

export interface IconTile {
  icon: LucideIcon;
  tile: string;
}

interface IconCard extends IconTile {
  id: string;
  title: string;
  text: Paragraph;
}

export function IconCards({ cards }: { cards: IconCard[] }): React.JSX.Element {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {cards.map(({ id, icon: Icon, tile, title, text }) => (
        <li
          key={id}
          className="flex flex-col gap-3 p-5 rounded-xl bg-soft border border-soft"
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={cn(
                'grid place-items-center size-11 shrink-0 rounded-xl text-text-primary',
                tile,
              )}
            >
              <Icon size={22} strokeWidth={1.75} />
            </span>
            <h3 className="font-semibold text-base/6 text-balance">{title}</h3>
          </div>
          <p className="text-sm/6">
            <InlineText text={text} />
          </p>
        </li>
      ))}
    </ul>
  );
}
