import type React from 'react';

import { InlineText } from '@components/Article/Article';

import { cn } from '@/lib/cn';
import type { Comparison } from '@/types';

/**
 * Rows become cards in a narrow container. The roles are written out because
 * changing `display` drops a table's semantics in some browsers.
 */
export function ComparisonTable({
  comparison: { caption, columns, rows },
}: {
  comparison: Comparison;
}): React.JSX.Element {
  return (
    <div className="@container">
      <table
        role="table"
        className="block @xl:table w-full text-sm/6 text-left"
      >
        <caption className="block @xl:table-caption pb-3 text-left text-base font-semibold">
          {caption}
        </caption>
        <thead role="rowgroup" className="hidden @xl:table-header-group">
          <tr role="row">
            {columns.map((column) => (
              <th
                key={column}
                role="columnheader"
                scope="col"
                className="px-4 py-2 font-medium border-b-2 border-accent"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody
          role="rowgroup"
          className="flex flex-col gap-3 @xl:table-row-group"
        >
          {rows.map(([header, ...cells]) => (
            <tr
              key={header}
              role="row"
              className={cn(
                'flex flex-col gap-2 p-4 rounded-xl bg-soft border border-soft',
                '@xl:table-row @xl:border-0 @xl:bg-transparent @xl:dark:bg-transparent',
              )}
            >
              <th
                role="rowheader"
                scope="row"
                className="font-semibold align-top @xl:w-1/5 @xl:px-4 @xl:py-3 @xl:border-b @xl:border-soft"
              >
                <InlineText text={header} />
              </th>
              {cells.map((cell, index) => (
                <td
                  key={columns[index + 1]}
                  role="cell"
                  className="align-top break-words @xl:px-4 @xl:py-3 @xl:border-b @xl:border-soft"
                >
                  {/* Stands in for the column header, which is hidden here */}
                  <span className="block text-xs font-medium @xl:hidden">
                    {columns[index + 1]}
                  </span>
                  <InlineText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
