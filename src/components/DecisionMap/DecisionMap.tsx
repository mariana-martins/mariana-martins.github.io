import type React from 'react';

import { Scene } from '@components/Scene/Scene';
import { Check, X } from 'lucide-react';

import { cn } from '@/lib/cn';
import type { DecisionMapScene, DecisionStepId } from '@/types';

const FADE =
  'transition-[opacity,visibility] duration-500 motion-reduce:transition-none';
const LINE = 'block h-2 rounded-full bg-text-primary/25 dark:bg-white/30';
const OUTLINE = 'border-text-primary/60 dark:border-white/60';

/** A gap in the drawn form, with the part that fills it on top */
function Slot({
  brief,
  component,
  isFilled,
  isCurrent,
  children,
}: {
  brief: string;
  component: string;
  isFilled: boolean;
  isCurrent: boolean;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <div className="relative grid min-h-16">
      <div
        className={cn(
          'col-start-1 row-start-1 grid place-items-center rounded-lg border-2 border-dashed text-xs',
          OUTLINE,
          FADE,
          isFilled && 'invisible opacity-0',
        )}
      >
        {brief}
      </div>
      <div
        className={cn(
          'col-start-1 row-start-1 flex flex-col justify-center gap-2 p-2.5 rounded-lg',
          'border-2',
          isCurrent
            ? 'border-purple-200 dark:border-pink'
            : 'border-transparent',
          FADE,
          !isFilled && 'invisible opacity-0',
        )}
      >
        {children}
        <code className="absolute top-1.5 right-1.5 px-1.5 rounded bg-code-bg text-code-text text-[0.6875rem]/5">
          {component}
        </code>
      </div>
    </div>
  );
}

/** A drawing only: the steps under it say the same in words */
function FormSketch({
  reached,
  current,
}: {
  reached: (id: DecisionStepId) => boolean;
  current: DecisionStepId;
}): React.JSX.Element {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'flex flex-col gap-1.5 p-3 rounded-xl select-none',
        'bg-white text-text-primary dark:bg-indigo-100 dark:text-text-primary-dark',
        'border border-text-primary/15 dark:border-white/15 shadow-sm',
      )}
    >
      <p className="px-2.5 pt-1 font-semibold text-sm">Room preferences</p>
      <Slot
        brief="A typed answer"
        component="TextField"
        isFilled={reached('text')}
        isCurrent={current === 'text'}
      >
        <span className={cn(LINE, 'w-16')} />
        <span className={cn('block h-6 rounded-md border-2', OUTLINE)} />
      </Slot>
      <Slot
        brief="One of three"
        component="RadioGroup"
        isFilled={reached('choice')}
        isCurrent={current === 'choice'}
      >
        {['w-12', 'w-16', 'w-20'].map((width, index) => (
          <span key={width} className="flex items-center gap-2">
            <span
              className={cn(
                'size-3.5 rounded-full',
                index === 0
                  ? 'border-4 border-green-400 dark:border-green-100'
                  : cn('border-2', OUTLINE),
              )}
            />
            <span className={cn(LINE, width)} />
          </span>
        ))}
      </Slot>
      <Slot
        brief="A switch?"
        component="Checkbox"
        isFilled={reached('setting')}
        isCurrent={current === 'setting'}
      >
        <span className="flex items-center gap-2">
          <span className="grid place-items-center size-4.5 rounded bg-green-400 text-white dark:bg-green-100 dark:text-blue-300">
            <Check size={12} strokeWidth={3} />
          </span>
          <span className={cn(LINE, 'w-20')} />
        </span>
      </Slot>
      <span className="mx-2.5 my-1 grid place-items-center h-8 rounded-full bg-green-400 text-white dark:bg-green-100 dark:text-blue-300 text-xs font-medium">
        Save
      </span>
      <Slot
        brief="Say it was saved"
        component="Alert"
        isFilled={reached('save')}
        isCurrent={current === 'save'}
      >
        <span className="flex items-center gap-2 p-2 rounded-md bg-green-50 text-text-primary text-xs">
          <Check size={14} /> Saved
        </span>
      </Slot>
      <p
        className={cn(
          'flex flex-wrap gap-x-3 px-2.5 pt-1 text-xs font-medium',
          FADE,
          !reached('checks') && 'invisible opacity-0',
        )}
      >
        {['Types', 'ESLint', 'Stylelint'].map((check) => (
          <span key={check} className="inline-flex items-center gap-1">
            <Check size={12} strokeWidth={3} /> {check}
          </span>
        ))}
      </p>
    </div>
  );
}

/** A form that fills in while the rule behind each choice lights up */
export function DecisionMap({
  scene: { caption, title, columns, rules, steps },
}: {
  scene: DecisionMapScene;
}): React.JSX.Element {
  return (
    <Scene caption={caption} steps={steps.map((step) => step.text)}>
      {(step) => (
        <div
          className={cn(
            'grid gap-6 items-center p-4 sm:p-6 rounded-2xl bg-soft border border-soft',
            'sm:grid-cols-[14rem_1fr]',
          )}
        >
          <FormSketch
            current={steps[step].id}
            reached={(id) => steps.findIndex((item) => item.id === id) <= step}
          />
          <table className="w-full text-left text-xs/5 lg:text-sm/5">
            <caption className="pb-2 text-left text-base font-semibold">
              {title}
            </caption>
            <thead>
              <tr>
                {columns.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="pb-2 pr-2 first:pl-2 font-medium"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rules.map((rule) => (
                <tr
                  key={rule.id}
                  data-current={rule.id === steps[step].rule}
                  className={cn(
                    'border-t border-accent transition-colors duration-500 motion-reduce:transition-none',
                    rule.id === steps[step].rule &&
                      'bg-purple-50 dark:bg-purple-50 text-text-primary',
                  )}
                >
                  <th
                    scope="row"
                    className="w-2/5 py-2.5 pl-2 pr-3 font-normal text-pretty"
                  >
                    {rule.job}
                  </th>
                  <td className="py-2.5 pr-2 font-semibold break-words">
                    <Check
                      size={14}
                      aria-hidden="true"
                      className="hidden sm:inline mr-1 -mt-0.5"
                    />
                    {rule.use}
                  </td>
                  <td className="py-2.5 pr-2 break-words">
                    <X
                      size={14}
                      aria-hidden="true"
                      className="hidden sm:inline mr-1 -mt-0.5"
                    />
                    {rule.not}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Scene>
  );
}
