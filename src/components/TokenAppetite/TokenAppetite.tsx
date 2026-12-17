import type React from 'react';

import { FigureCaption } from '@components/Article/Article';

import type { TokenAppetite as TokenAppetiteData } from '@/types';

const COLUMNS = 43;
const CELL = 16;

function Dots({
  count,
  className,
}: {
  count: number;
  className: string;
}): React.JSX.Element {
  const rows = Math.ceil(count / COLUMNS);
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${COLUMNS * CELL} ${rows * CELL}`}
      className="block w-full h-auto"
    >
      {/* A zero-length round dash is a dot, so each row is a single line */}
      {Array.from({ length: rows }, (_, row) => {
        const inRow = Math.min(COLUMNS, count - row * COLUMNS);
        return (
          <path
            key={row}
            d={`M${CELL / 2} ${(row + 0.5) * CELL}h${(inRow - 1) * CELL + 0.1}`}
            stroke="currentColor"
            strokeWidth={11}
            strokeLinecap="round"
            strokeDasharray={`0 ${CELL}`}
            className={className}
          />
        );
      })}
    </svg>
  );
}

/** One dot per token: what a local model reads for each one it writes */
export function TokenAppetite({
  appetite: { read, written, caption },
}: {
  appetite: TokenAppetiteData;
}): React.JSX.Element {
  return (
    <figure className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 p-5 rounded-2xl bg-soft border border-soft text-sm font-medium">
        <p>{read.label}</p>
        <Dots
          count={read.count}
          className="text-green-400 dark:text-green-100"
        />
        <p className="pt-2">{written.label}</p>
        <Dots
          count={written.count}
          className="text-purple-200 dark:text-pink"
        />
      </div>
      <FigureCaption text={caption} />
    </figure>
  );
}
