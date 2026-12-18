import type React from 'react';

import type { BeforeAfter as BeforeAfterData } from '@/types';

/**
 * One card per change, dashed for the old version and green for the new one, as
 * in the migration scene. The roles are written out because changing `display`
 * drops a table's semantics in some browsers.
 */
export function BeforeAfter({
  changes: { caption, rows },
}: {
  changes: BeforeAfterData;
}): React.JSX.Element {
  return (
    <table role="table" className="block text-left">
      <caption className="block pb-3 text-left text-base font-semibold">
        {caption}
      </caption>
      <thead role="rowgroup" className="sr-only">
        <tr role="row">
          <th role="columnheader">What changed</th>
          <th role="columnheader">Before</th>
          <th role="columnheader">After</th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="flex flex-col gap-2">
        {rows.map(({ what, before, after }) => (
          <tr
            key={what}
            role="row"
            className="grid sm:grid-cols-3 gap-3 items-center p-4 rounded-xl figure-panel"
          >
            <th
              role="rowheader"
              scope="row"
              className="font-heading text-lg font-medium"
            >
              {what}
            </th>
            <td
              role="cell"
              className="h-full px-4 py-2.5 rounded-xl border border-dashed border-text-primary/50 dark:border-white/50 text-sm/6"
            >
              <span aria-hidden="true" className="block text-xs font-medium">
                Before
              </span>
              {before}
            </td>
            <td
              role="cell"
              className="h-full px-4 py-2.5 rounded-xl bg-green-50/70 dark:bg-green-50 text-text-primary text-sm/6 font-medium"
            >
              <span aria-hidden="true" className="block text-xs font-medium">
                After
              </span>
              {after}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
