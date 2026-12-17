import type React from 'react';

import { InlineText } from '@components/Article/Article';
import { Scene } from '@components/Scene/Scene';
import {
  BookOpen,
  Bot,
  Braces,
  ClipboardList,
  Component,
  Cpu,
  Frame,
  ListTree,
  type LucideIcon,
  ScrollText,
} from 'lucide-react';

import { cn } from '@/lib/cn';
import type { Flow, FlowIcon, FlowNode, FlowStage } from '@/types';

import {
  CONNECTOR_WIDTH,
  connectorPath,
  FLOW_HEIGHT,
  nodeCentre,
} from './flowGeometry';

const icons: Record<FlowIcon, LucideIcon> = {
  plan: ClipboardList,
  design: Frame,
  agent: Bot,
  model: Cpu,
  tokens: Braces,
  component: Component,
  docs: BookOpen,
  index: ListTree,
  rules: ScrollText,
};

const stageTiles = ['bg-blue-50', 'bg-purple-50', 'bg-warm-400', 'bg-green-50'];

const FADE = 'transition-opacity duration-300 motion-reduce:transition-none';

function Connector({
  previous,
  stage,
  isReached,
}: {
  previous: FlowStage;
  stage: FlowStage;
  isReached: boolean;
}): React.JSX.Element {
  const edges = stage.nodes.flatMap((node, to) =>
    (node.from ?? []).map((id) => ({
      id: `${id}-${node.id}`,
      path: connectorPath(
        nodeCentre(
          previous.nodes.findIndex((candidate) => candidate.id === id),
          previous.nodes.length,
        ),
        nodeCentre(to, stage.nodes.length),
      ),
    })),
  );
  const planned =
    'fill-none stroke-text-primary/60 dark:stroke-text-primary-dark/60';
  const travelled = cn(
    'fill-none stroke-purple-200 dark:stroke-pink',
    FADE,
    !isReached && 'opacity-0',
  );

  return (
    <>
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${CONNECTOR_WIDTH} ${FLOW_HEIGHT}`}
        className="hidden lg:block w-10 h-80 shrink-0"
      >
        <g strokeWidth={1.5} strokeDasharray="4 4" className={planned}>
          {edges.map(({ id, path }) => (
            <path key={id} d={path} />
          ))}
        </g>
        <g strokeWidth={2} className={travelled}>
          {edges.map(({ id, path }) => (
            <path key={id} d={path} />
          ))}
        </g>
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 36"
        className="lg:hidden w-4 h-9 self-center shrink-0"
      >
        <path
          d="M8 0V36"
          strokeWidth={1.5}
          strokeDasharray="4 4"
          className={planned}
        />
        <path d="M8 0V36" strokeWidth={2} className={travelled} />
      </svg>
    </>
  );
}

function Node({
  node,
  tile,
  isCurrent,
}: {
  node: FlowNode;
  tile: string;
  isCurrent: boolean;
}): React.JSX.Element {
  const Icon = icons[node.icon];
  return (
    <li
      className={cn(
        'relative flex items-start gap-3 p-3 rounded-xl bg-soft border border-soft',
        'lg:flex-col lg:gap-1.5 lg:p-2.5 lg:self-center',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute -inset-px rounded-xl border-2 border-purple-200 dark:border-pink',
          FADE,
          !isCurrent && 'opacity-0',
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          'grid place-items-center size-8 lg:size-6 shrink-0 rounded-lg text-text-primary',
          tile,
        )}
      >
        <Icon className="size-4.5 lg:size-3.5" strokeWidth={1.75} />
      </span>
      <div className="flex flex-col min-w-0">
        <p className="text-sm/5 font-semibold">{node.title}</p>
        <p className="text-xs/4 text-pretty break-words">
          <InlineText text={node.detail} />
        </p>
      </div>
    </li>
  );
}

/**
 * Stages side by side on wide screens and stacked on narrow ones. The text is
 * real HTML, so it wraps, zooms and reads in order; the SVG only draws lines.
 */
export function FlowDiagram({ flow }: { flow: Flow }): React.JSX.Element {
  return (
    <Scene
      caption={flow.caption}
      steps={flow.stages.map((stage) => stage.step)}
    >
      {(step) => (
        <ol className="flex flex-col lg:flex-row lg:items-end lg:-mx-6">
          {flow.stages.map((stage, index) => (
            <li
              key={stage.id}
              className={cn(
                'flex flex-col lg:flex-row lg:items-end grow min-w-0',
                // The connector's width, so the stages themselves share the rest
                index === 0 ? 'lg:basis-0' : 'lg:basis-10',
              )}
            >
              {index > 0 && (
                <Connector
                  previous={flow.stages[index - 1]}
                  stage={stage}
                  isReached={index <= step}
                />
              )}
              <div className="flex flex-col gap-2 flex-1 min-w-0">
                <p className="text-xs font-medium tracking-widest uppercase lg:text-center">
                  {stage.label}
                </p>
                <ul className="grid gap-3 sm:auto-cols-fr sm:grid-flow-col lg:grid-flow-row lg:auto-cols-auto lg:auto-rows-fr lg:h-80">
                  {stage.nodes.map((node) => (
                    <Node
                      key={node.id}
                      node={node}
                      tile={stageTiles[index % stageTiles.length]}
                      isCurrent={index === step}
                    />
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      )}
    </Scene>
  );
}
