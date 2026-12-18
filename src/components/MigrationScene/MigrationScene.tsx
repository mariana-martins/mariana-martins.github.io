import type React from 'react';

import { Scene } from '@components/Scene/Scene';
import { Check } from 'lucide-react';

import { cn } from '@/lib/cn';
import type {
  MigrationScene as MigrationSceneData,
  MigrationStepId,
} from '@/types';

const FADE =
  'transition-[opacity,visibility] duration-300 motion-reduce:transition-none';

/** Eight small steps, so each is shorter than in the other scenes */
const STEP_MS = 1500;

type Progress = (id: MigrationStepId) => boolean;

/** One drawn part: dashed while legacy, green once it is migrated */
function Part({
  isDone,
  className,
  children,
}: {
  isDone: boolean;
  className?: string;
  children?: React.ReactNode;
}): React.JSX.Element {
  return (
    <span
      className={cn(
        'block rounded border transition-colors duration-300 motion-reduce:transition-none',
        isDone
          ? 'border-green-100 bg-green-25 dark:bg-green-400'
          : 'border-dashed border-text-primary/50 dark:border-white/50',
        className,
      )}
    >
      {children}
    </span>
  );
}

/** A drawing only: the plan beside it and the steps under it say it in words */
function AppSketch({
  reached,
  products,
}: {
  reached: Progress;
  products: MigrationSceneData['products'];
}): React.JSX.Element {
  const isLive = reached('live');
  return (
    <div
      aria-hidden="true"
      className={cn(
        'flex flex-col rounded-xl overflow-hidden select-none shadow-sm',
        'bg-white text-text-primary dark:bg-indigo-100 dark:text-text-primary-dark',
        'border border-text-primary/15 dark:border-white/15',
      )}
    >
      <div className="flex items-center gap-2 px-3 py-2 bg-warm-100 dark:bg-indigo-200 text-xs">
        <span className="flex gap-1">
          {['close', 'minimise', 'zoom'].map((button) => (
            <span
              key={button}
              className="size-2 rounded-full bg-text-primary/30 dark:bg-white/40"
            />
          ))}
        </span>
        <span className="flex-1 truncate px-2 py-0.5 rounded-full bg-white dark:bg-indigo-100">
          {isLive ? 'fitmyspace.vercel.app' : 'localhost:3200'}
        </span>
        <span
          className={cn(
            'px-2 py-0.5 rounded-full bg-green-50 text-text-primary font-medium dark:bg-green-400 dark:text-white',
            FADE,
            !isLive && 'invisible opacity-0',
          )}
        >
          Live
        </span>
      </div>
      <div className="p-3">
        <Part
          isDone={reached('layout')}
          className="flex flex-col gap-2.5 p-2.5 rounded-lg bg-transparent dark:bg-transparent"
        >
          <span className="flex items-center justify-between gap-2">
            <Part isDone={reached('page-parts')} className="h-4 w-12" />
            <span className="flex gap-1.5">
              <Part isDone={reached('page-parts')} className="h-3 w-8" />
              <Part isDone={reached('page-parts')} className="h-3 w-10" />
            </span>
          </span>
          <Part isDone={reached('drop-ins')} className="h-2.5 w-24" />
          <span className="flex gap-1.5">
            <Part isDone={reached('forms')} className="h-7 flex-1" />
            <Part isDone={reached('forms')} className="h-7 w-14" />
          </span>
          <span className="flex items-center gap-1.5">
            {['w-11', 'w-14', 'w-9'].map((width) => (
              <Part
                key={width}
                isDone={reached('page-parts')}
                className={cn('h-5 rounded-full', width)}
              />
            ))}
            <Part isDone={reached('forms')} className="h-5 w-14 ml-auto" />
          </span>
          <span className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {products.map(({ id, src }) => (
              <Part
                key={id}
                isDone={reached('page-parts')}
                className="flex flex-col gap-1.5 p-1.5 rounded-md"
              >
                <span className="relative block aspect-square rounded-sm overflow-hidden bg-text-primary/10 dark:bg-white/15">
                  <img
                    src={src}
                    alt=""
                    width={160}
                    height={160}
                    loading="lazy"
                    className={cn(
                      'absolute inset-0 size-full object-cover',
                      FADE,
                      !reached('images') && 'invisible opacity-0',
                    )}
                  />
                </span>
                <Part
                  isDone={reached('drop-ins')}
                  className="h-2.5 w-3/5 rounded-full bg-white dark:bg-indigo-100"
                />
                <span className="block h-1.5 w-4/5 rounded-full bg-text-primary/30 dark:bg-white/50" />
              </Part>
            ))}
          </span>
          <Part
            isDone={reached('drop-ins')}
            className="h-3.5 w-24 self-center"
          />
          <Part isDone={reached('page-parts')} className="h-4" />
        </Part>
        <p className="pt-2 text-xs text-center">
          Styles: {reached('styles') ? 'CSS Modules' : 'Tailwind'}
        </p>
      </div>
    </div>
  );
}

/** The plan is ticked off while the sketched page changes part by part */
export function MigrationScene({
  scene: { caption, planTitle, modelsTitle, models, products, steps },
}: {
  scene: MigrationSceneData;
}): React.JSX.Element {
  const tasks = steps.flatMap(({ id, task }, index) =>
    task === undefined ? [] : [{ id, task, index }],
  );

  return (
    <Scene
      caption={caption}
      steps={steps.map((step) => step.text)}
      stepMs={STEP_MS}
    >
      {(step) => (
        <div
          className={cn(
            'grid gap-6 items-start p-4 sm:p-6 rounded-2xl figure-panel',
            'md:grid-cols-[15rem_1fr] md:items-center',
          )}
        >
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold">{planTitle}</h3>
              <ol className="flex flex-col gap-1">
                {tasks.map(({ id, task, index }) => (
                  <li
                    key={id}
                    className={cn(
                      'flex items-center gap-2 px-2 py-1 rounded-md text-sm/5',
                      'transition-colors duration-300 motion-reduce:transition-none',
                      index === step &&
                        'bg-purple-25 dark:bg-purple-50 text-text-primary',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'grid place-items-center size-4 shrink-0 rounded border-2',
                        'border-text-primary/70',
                        index !== step && 'dark:border-text-primary-dark/70',
                      )}
                    >
                      <Check
                        size={12}
                        strokeWidth={4}
                        className={cn(
                          FADE,
                          index > step && 'invisible opacity-0',
                        )}
                      />
                    </span>
                    {task}
                  </li>
                ))}
              </ol>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold">{modelsTitle}</h3>
              <ul className="flex flex-wrap md:flex-col gap-1 text-xs/5">
                {models.map((model) => {
                  const isWorking = steps[step].models?.includes(model.id);
                  return (
                    <li
                      key={model.id}
                      className={cn(
                        'flex justify-between gap-x-2 px-2 py-0.5 rounded-md',
                        'transition-colors duration-300 motion-reduce:transition-none',
                        isWorking && 'bg-warm-400 text-text-primary',
                      )}
                    >
                      <span className="font-medium">{model.name}</span>
                      <span>{model.role}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <AppSketch
            products={products}
            reached={(id) => steps.findIndex((item) => item.id === id) <= step}
          />
        </div>
      )}
    </Scene>
  );
}
