import type React from 'react';

import {
  ArticleSection,
  CodeBlock,
  FigureCaption,
  HighlightedCode,
  ImageFigure,
  Paragraphs,
  PictureFigure,
  StatList,
} from '@components/Article/Article';
import { ButtonLink } from '@components/ButtonLink/ButtonLink';
import { CaseStudyHeader } from '@components/CaseStudyHeader/CaseStudyHeader';
import { FlowDiagram } from '@components/FlowDiagram/FlowDiagram';
import { GuideSteps } from '@components/GuideSteps/GuideSteps';
import { IconCards, type IconTile } from '@components/IconCards/IconCards';
import { LayerCake } from '@components/LayerCake/LayerCake';
import { PageShell } from '@components/PageShell/PageShell';
import { ReviewComic } from '@components/ReviewComic/ReviewComic';
import { ScoreBars } from '@components/ScoreBars/ScoreBars';
import { TableOfContents } from '@components/TableOfContents/TableOfContents';
import {
  ArrowDown,
  ArrowRight,
  Braces,
  Contrast,
  DoorClosed,
  Layers,
} from 'lucide-react';

import { PROJECTS_CRUMB } from '@/constants';
import { designSystem } from '@/data/pages/designSystem';
import { buttonTypes, tokenOutputs } from '@/data/pages/snippets.generated';
import type { GuardrailId } from '@/types';

const {
  ai,
  team,
  workflow,
  tokens,
  types,
  guardrails,
  quality,
  inspection,
  steps,
} = designSystem;

const guardrailIcons: Record<GuardrailId, IconTile> = {
  tiers: { icon: Layers, tile: 'bg-blue-50' },
  contrast: { icon: Contrast, tile: 'bg-warm-400' },
  tokens: { icon: Braces, tile: 'bg-green-50' },
  imports: { icon: DoorClosed, tile: 'bg-purple-50' },
};

function TokenFlow(): React.JSX.Element {
  return (
    <figure className="flex flex-col gap-3">
      <ol className="flex flex-col gap-2">
        {tokens.steps.map((step, index) => (
          <li key={step.tier} className="flex flex-col items-center gap-2">
            {index > 0 && <ArrowDown size={18} aria-hidden="true" />}
            <div
              className={
                'w-full flex flex-col gap-1.5 p-4 rounded-xl figure-panel'
              }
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
      <FigureCaption text={tokens.flowCaption} />
    </figure>
  );
}

export default function DesignSystemPage(): React.JSX.Element {
  return (
    <PageShell
      breadcrumbs={[PROJECTS_CRUMB, { label: designSystem.title }]}
      firstSectionId={ai.id}
    >
      <article>
        <CaseStudyHeader intro={designSystem} />
        <TableOfContents
          sections={[
            ai,
            team,
            workflow,
            tokens,
            types,
            guardrails,
            quality,
            inspection,
            steps,
          ]}
        />

        <div className="pt-10">
          <PictureFigure figure={designSystem.cover} isCover />
        </div>

        <ArticleSection id={ai.id} title={ai.title}>
          <Paragraphs paragraphs={ai.paragraphs} />
          <ReviewComic comic={ai.comic} />
          <Paragraphs paragraphs={ai.closing} />
        </ArticleSection>

        <ArticleSection id={team.id} title={team.title}>
          <Paragraphs paragraphs={team.paragraphs} />
          <ButtonLink
            href={team.link.href}
            variant="secondary"
            icon={ArrowRight}
            className="self-start"
          >
            {team.link.label}
          </ButtonLink>
        </ArticleSection>

        <ArticleSection id={workflow.id} title={workflow.title}>
          <Paragraphs paragraphs={workflow.paragraphs} />
          <FlowDiagram flow={workflow.flow} />
          <Paragraphs paragraphs={workflow.closing} />
        </ArticleSection>

        <ArticleSection id={tokens.id} title={tokens.title}>
          <Paragraphs paragraphs={tokens.paragraphs} />
          <LayerCake cake={tokens.cake} />
          <Paragraphs paragraphs={tokens.build} />
          <TokenFlow />
          <ImageFigure
            caption={tokens.palette.caption}
            images={[tokens.palette.image]}
          />
        </ArticleSection>

        <ArticleSection id={types.id} title={types.title}>
          <Paragraphs paragraphs={types.paragraphs} />
          <CodeBlock caption={types.codeCaption} lines={buttonTypes} />
          <Paragraphs paragraphs={types.field.paragraphs} />
          <ImageFigure
            caption={types.field.caption}
            images={[types.field.image]}
          />
          <Paragraphs paragraphs={types.closing} />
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

        <ArticleSection id={quality.id} title={quality.title}>
          <StatList stats={quality.stats} />
          <Paragraphs paragraphs={quality.paragraphs} />
        </ArticleSection>

        <ArticleSection id={inspection.id} title={inspection.title}>
          <Paragraphs paragraphs={inspection.paragraphs} />
          <ScoreBars card={inspection.scores} />
          <Paragraphs paragraphs={inspection.closing} />
        </ArticleSection>

        <ArticleSection id={steps.id} title={steps.title}>
          <Paragraphs paragraphs={steps.paragraphs} />
          <GuideSteps steps={steps.items} />
        </ArticleSection>
      </article>
    </PageShell>
  );
}
