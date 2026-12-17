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

/** The first stage has no lines to draw, so it hands over quickly */
const START_MS = 700;

const FADE = 'transition-opacity duration-300 motion-reduce:transition-none';
const DRAW =
  'transition-[stroke-dashoffset] duration-500 motion-reduce:transition-none';

interface Edge {
  id: string;
  from: string;
  to: string;
  path: string;
}

/** The lines into a stage, in the order they are drawn: one source at a time */
function edgesInto(stage: FlowStage, previous?: FlowStage): Edge[] {
  if (!previous) {
    return [];
  }
  return previous.nodes.flatMap((source, fromIndex) =>
    stage.nodes.flatMap((target, toIndex) =>
      target.from?.includes(source.id)
        ? [
            {
              id: `${source.id}-${target.id}`,
              from: source.id,
              to: target.id,
              path: connectorPath(
                nodeCentre(fromIndex, previous.nodes.length),
                nodeCentre(toIndex, stage.nodes.length),
              ),
            },
          ]
        : [],
    ),
  );
}

function Connector({
  edges,
  drawnCount,
}: {
  edges: Edge[];
  /** How many lines are there; past the last one, none of them is the newest */
  drawnCount: number;
}): React.JSX.Element {
  const planned =
    'fill-none stroke-text-primary/60 dark:stroke-text-primary-dark/60';
  const drawn = 'fill-none stroke-purple-100 dark:stroke-pink';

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
        <g className={drawn}>
          {edges.map(({ id, path }, index) => {
            const isDrawn = index < drawnCount;
            return (
              <path
                key={id}
                d={path}
                data-drawn={isDrawn}
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={isDrawn ? 0 : 1}
                strokeWidth={index === drawnCount - 1 ? 3.5 : 2}
                // Only on the way in: starting over clears the lines at once
                className={cn(isDrawn ? DRAW : 'opacity-0')}
              />
            );
          })}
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
        <path
          d="M8 0V36"
          strokeWidth={2}
          className={cn(drawn, FADE, drawnCount === 0 && 'opacity-0')}
        />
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
        'relative flex items-start gap-3 p-3 rounded-xl figure-panel',
        'lg:flex-col lg:gap-1.5 lg:p-2.5 lg:self-center',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute -inset-px rounded-xl border-2 border-purple-100 dark:border-pink',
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
  const edges = flow.stages.map((stage, index) =>
    edgesInto(stage, flow.stages[index - 1]),
  );

  return (
    <Scene
      caption={flow.caption}
      steps={flow.stages.map((stage) => stage.step)}
      startMs={START_MS}
      // One line at a time, then a beat with the whole stage at rest
      beats={edges.map((lines) => lines.length + 1)}
    >
      {(step, beat) => {
        const arrived = edges[step].slice(0, beat + 1);
        const newest = edges[step][beat] as Edge | undefined;
        const isLit = (nodeId: string, stageIndex: number): boolean =>
          nodeId === newest?.from ||
          (stageIndex === step &&
            (step === 0 || arrived.some(({ to }) => to === nodeId)));
        const drawnCount = (index: number): number => {
          if (index === step) {
            return beat + 1;
          }
          return index < step ? edges[index].length + 1 : 0;
        };

        return (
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
                    edges={edges[index]}
                    drawnCount={drawnCount(index)}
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
                        isCurrent={isLit(node.id, index)}
                      />
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        );
      }}
    </Scene>
  );
}
