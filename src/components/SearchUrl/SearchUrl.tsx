import type React from 'react';

import { FigureCaption } from '@components/Article/Article';

import { cn } from '@/lib/cn';
import type { SearchUrl as SearchUrlData } from '@/types';

const TILES = ['bg-warm-400', 'bg-green-50', 'bg-purple-50'];

/** A real search address, with each part in the colour of its explanation */
export function SearchUrl({
  search: { origin, parts, caption },
}: {
  search: SearchUrlData;
}): React.JSX.Element {
  const query = parts.map(({ name, value }) => `${name}=${value}`).join('&');
  return (
    <figure className="flex flex-col gap-3">
      <div className="flex flex-col gap-4 p-5 rounded-2xl bg-soft border border-soft">
        <a
          href={`https://${origin}/?${query}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-xl bg-white text-text-primary text-sm/6 break-words focus-ring"
        >
          <code>
            {origin}/?
            {parts.map(({ name, value }, index) => (
              <span key={name}>
                {index > 0 && '&'}
                <wbr />
                <span className={cn('px-1 py-0.5 rounded-md', TILES[index])}>
                  {name}={value}
                </span>
              </span>
            ))}
          </code>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <dl className="grid sm:grid-cols-3 gap-3 text-sm/5">
          {parts.map(({ name, text }, index) => (
            <div key={name} className="flex flex-col items-start gap-1.5">
              <dt
                className={cn(
                  'px-2.5 py-1 rounded-full text-xs font-medium text-text-primary',
                  TILES[index],
                )}
              >
                {name}
              </dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <FigureCaption text={caption} />
    </figure>
  );
}
