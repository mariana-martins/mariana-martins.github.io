import type React from 'react';

import { InlineText } from '@components/Article/Article';
import {
  BookOpen,
  Bot,
  Cpu,
  Frame,
  Glasses,
  type LucideIcon,
  Rocket,
  Sprout,
} from 'lucide-react';

import { cn } from '@/lib/cn';
import type { JobTable as JobTableData, Teammate } from '@/types';

const teammates: Record<
  Teammate,
  { name: string; icon: LucideIcon; tile: string }
> = {
  me: { name: 'Me', icon: Glasses, tile: 'bg-pink' },
  antigravity: { name: 'Antigravity', icon: Rocket, tile: 'bg-warm-100' },
  local: { name: 'Local model', icon: Cpu, tile: 'bg-warm-400' },
  claude: { name: 'Claude', icon: Bot, tile: 'bg-green-50' },
  storybook: { name: 'Storybook MCP', icon: BookOpen, tile: 'bg-purple-50' },
  figma: { name: 'Figma MCP', icon: Frame, tile: 'bg-blue-50' },
  fresh: { name: 'New agent', icon: Sprout, tile: 'bg-white' },
};

/**
 * One card per job. The roles are written out because changing `display` drops
 * a table's semantics in some browsers.
 */
export function JobTable({
  table: { caption, jobs },
}: {
  table: JobTableData;
}): React.JSX.Element {
  return (
    <table role="table" className="block text-left">
      <caption className="block pb-3 text-left text-base font-semibold">
        {caption}
      </caption>
      <thead role="rowgroup" className="sr-only">
        <tr role="row">
          <th role="columnheader">Job</th>
          <th role="columnheader">Who</th>
          <th role="columnheader">What happens</th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="flex flex-col gap-2">
        {jobs.map(({ job, who, text }) => (
          <tr
            key={job}
            role="row"
            className={cn(
              'grid gap-3 items-center p-4 rounded-xl bg-soft border border-soft',
              'md:grid-cols-[9rem_8.5rem_1fr]',
            )}
          >
            <th
              role="rowheader"
              scope="row"
              className="font-heading text-lg font-medium"
            >
              {job}
            </th>
            <td role="cell" className="flex flex-wrap gap-1.5">
              {who.map((id) => {
                const { name, icon: Icon, tile } = teammates[id];
                return (
                  <span
                    key={id}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full',
                      'text-xs font-medium whitespace-nowrap text-text-primary',
                      tile,
                    )}
                  >
                    <Icon size={14} aria-hidden="true" />
                    {name}
                  </span>
                );
              })}
            </td>
            <td role="cell" className="text-sm/6 text-pretty">
              <InlineText text={text} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
