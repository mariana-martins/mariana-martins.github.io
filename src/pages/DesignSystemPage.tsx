import type React from 'react';

import {
  ArticleSection,
  CodeBlock,
  HighlightedCode,
  ImageFigure,
  InlineText,
  Paragraphs,
  StatList,
} from '@components/Article/Article';
import { CaseStudyHeader } from '@components/CaseStudyHeader/CaseStudyHeader';
import { ComparisonTable } from '@components/ComparisonTable/ComparisonTable';
import { DecisionMap } from '@components/DecisionMap/DecisionMap';
import { FlowDiagram } from '@components/FlowDiagram/FlowDiagram';
import { GuideSteps } from '@components/GuideSteps/GuideSteps';
import { IconCards, type IconTile } from '@components/IconCards/IconCards';
import { PageShell } from '@components/PageShell/PageShell';
import {
  ArrowDown,
  BookOpen,
  Bot,
  Braces,
  Contrast,
  DoorClosed,
  Eye,
  FileCode,
  Layers,
  Paintbrush,
  Repeat,
  Target,
  TextCursorInput,
} from 'lucide-react';

import { PROJECTS_CRUMB } from '@/constants';
import { designSystem } from '@/data/pages/designSystem';
import { buttonTypes, tokenOutputs } from '@/data/pages/snippets.generated';
import { cn } from '@/lib/cn';
import type { AgentRuleId, DesignDecisionId, GuardrailId } from '@/types';

const {
  ai,
  workflow,
  building,
  tokens,
  types,
  guardrails,
  decisions,
  agents,
  lessons,
  inspection,
  quality,
  steps,
} = designSystem;

const agentRuleIcons: Record<AgentRuleId, IconTile> = {
  review: { icon: Eye, tile: 'bg-purple-50' },
  scope: { icon: Target, tile: 'bg-blue-50' },
  consistency: { icon: Repeat, tile: 'bg-green-50' },
  sources: { icon: BookOpen, tile: 'bg-warm-400' },
};

const guardrailIcons: Record<GuardrailId, IconTile> = {
  tiers: { icon: Layers, tile: 'bg-blue-50' },
  contrast: { icon: Contrast, tile: 'bg-warm-400' },
  tokens: { icon: Braces, tile: 'bg-green-50' },
  imports: { icon: DoorClosed, tile: 'bg-purple-50' },
};

const decisionIcons: Record<DesignDecisionId, IconTile> = {
  'source-of-truth': { icon: FileCode, tile: 'bg-green-50' },
  combobox: { icon: TextCursorInput, tile: 'bg-blue-50' },
  'css-modules': { icon: Paintbrush, tile: 'bg-warm-400' },
  'agent-docs': { icon: Bot, tile: 'bg-purple-50' },
};

function TokenFlow(): React.JSX.Element {
  return (
    <figure className="flex flex-col gap-3">
      <ol className="flex flex-col gap-2">
        {tokens.steps.map((step, index) => (
          <li key={step.tier} className="flex flex-col items-center gap-2">
            {index > 0 && (
              <ArrowDown size={18} aria-hidden="true" className="opacity-70" />
            )}
            <div
              className={cn(
                'w-full flex flex-col gap-1.5 p-4 rounded-xl',
                'bg-warm-100/60 dark:bg-indigo-50/40',
                'border border-pink/40 dark:border-blue-100/30',
              )}
            >
              <p className="text-xs font-medium tracking-widest uppercase">
                {step.tier}
              </p>
              <p className="flex items-center gap-2 font-medium break-all">
                {index === 0 && (
                  <span
                    aria-hidden="true"
                    className="size-4 shrink-0 rounded-full bg-[#335f3f] ring-1 ring-black/10 dark:ring-white/30"
                  />
                )}
                {step.token}
              </p>
              <code className="block px-3 py-2 rounded-md text-sm break-all bg-code-bg text-code-text">
                <HighlightedCode lines={[tokenOutputs[index]]} />
              </code>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="text-sm">
        <InlineText text={tokens.flowCaption} />
      </figcaption>
    </figure>
  );
}

export default function DesignSystemPage(): React.JSX.Element {
  return (
    <PageShell breadcrumbs={[PROJECTS_CRUMB, { label: designSystem.title }]}>
      <article>
        <CaseStudyHeader intro={designSystem} />

        <ArticleSection id={ai.id} title={ai.title}>
          <Paragraphs paragraphs={ai.paragraphs} />
          <StatList stats={ai.stats} />
          <ComparisonTable comparison={ai.roles} />
        </ArticleSection>

        <ArticleSection id={workflow.id} title={workflow.title}>
          <Paragraphs paragraphs={workflow.paragraphs} />
          <FlowDiagram flow={workflow.flow} />
        </ArticleSection>

        <ArticleSection id={building.id} title={building.title}>
          <Paragraphs paragraphs={building.paragraphs} />
          <IconCards
            cards={building.rules.map((rule) => ({
              ...rule,
              ...agentRuleIcons[rule.id],
            }))}
          />
          <ComparisonTable comparison={building.tools} />
        </ArticleSection>

        <ArticleSection id={agents.id} title={agents.title}>
          <Paragraphs paragraphs={agents.paragraphs} />
          <ComparisonTable comparison={agents.sources} />
          <Paragraphs paragraphs={agents.choosing} />
          <DecisionMap scene={agents.map} />
        </ArticleSection>

        <ArticleSection id={lessons.id} title={lessons.title}>
          <Paragraphs paragraphs={lessons.paragraphs} />
          <ComparisonTable comparison={lessons.fixes} />
          <Paragraphs paragraphs={lessons.closing} />
        </ArticleSection>

        <ArticleSection id={inspection.id} title={inspection.title}>
          <Paragraphs paragraphs={inspection.paragraphs} />
          <ComparisonTable comparison={inspection.scores} />
          <Paragraphs paragraphs={inspection.closing} />
        </ArticleSection>

        <ArticleSection id={tokens.id} title={tokens.title}>
          <Paragraphs paragraphs={tokens.paragraphs} />
          <TokenFlow />
          <ImageFigure
            caption={tokens.palette.caption}
            images={[tokens.palette.image]}
          />
        </ArticleSection>

        <ArticleSection id={types.id} title={types.title}>
          <Paragraphs paragraphs={types.paragraphs} />
          <CodeBlock caption={types.codeCaption} lines={buttonTypes} />
          <ImageFigure
            caption={types.states.caption}
            images={types.states.images}
          />
          <Paragraphs paragraphs={types.field.paragraphs} />
          <ImageFigure
            caption={types.field.caption}
            images={[types.field.image]}
          />
        </ArticleSection>

        <ArticleSection id={guardrails.id} title={guardrails.title}>
          <Paragraphs paragraphs={guardrails.paragraphs} />
          <IconCards
            cards={guardrails.checks.map(({ id, rule, check }) => ({
              id,
              title: rule,
              text: check,
              ...guardrailIcons[id],
            }))}
          />
        </ArticleSection>

        <ArticleSection id={decisions.id} title={decisions.title}>
          <Paragraphs paragraphs={decisions.paragraphs} />
          <IconCards
            cards={decisions.records.map((record) => ({
              ...record,
              ...decisionIcons[record.id],
            }))}
          />
        </ArticleSection>

        <ArticleSection id={quality.id} title={quality.title}>
          <StatList stats={quality.stats} />
          <Paragraphs paragraphs={quality.paragraphs} />
        </ArticleSection>

        <ArticleSection id={steps.id} title={steps.title}>
          <Paragraphs paragraphs={steps.paragraphs} />
          <GuideSteps steps={steps.items} />
        </ArticleSection>
      </article>
    </PageShell>
  );
}
