import type React from 'react';

import {
  ArticleSection,
  ImageFigure,
  Paragraphs,
  StatList,
} from '@components/Article/Article';
import { CaseStudyHeader } from '@components/CaseStudyHeader/CaseStudyHeader';
import { ComparisonTable } from '@components/ComparisonTable/ComparisonTable';
import { IconCards, type IconTile } from '@components/IconCards/IconCards';
import { MigrationScene } from '@components/MigrationScene/MigrationScene';
import { PageShell } from '@components/PageShell/PageShell';
import { Puzzle, Route } from 'lucide-react';

import { PROJECTS_CRUMB } from '@/constants';
import { fitMySpace } from '@/data/pages/fitMySpace';
import type { MigrationDecisionId } from '@/types';

const { product, workflow, migration, localModels, quality } = fitMySpace;

const decisionIcons: Record<MigrationDecisionId, IconTile> = {
  'smart-components': { icon: Puzzle, tile: 'bg-purple-50' },
  journeys: { icon: Route, tile: 'bg-warm-400' },
};

export default function FitMySpacePage(): React.JSX.Element {
  return (
    <PageShell breadcrumbs={[PROJECTS_CRUMB, { label: fitMySpace.title }]}>
      <article>
        <CaseStudyHeader intro={fitMySpace} />

        <ArticleSection id={product.id} title={product.title}>
          <Paragraphs paragraphs={product.paragraphs} />
          <ImageFigure
            caption={product.figure.caption}
            images={[product.figure.image]}
          />
        </ArticleSection>

        <ArticleSection id={workflow.id} title={workflow.title}>
          <Paragraphs paragraphs={workflow.paragraphs} />
          <MigrationScene scene={workflow.scene} />
        </ArticleSection>

        <ArticleSection id={migration.id} title={migration.title}>
          <Paragraphs paragraphs={migration.paragraphs} />
          <ComparisonTable comparison={migration.plan} />
          <IconCards
            cards={migration.records.map((record) => ({
              ...record,
              ...decisionIcons[record.id],
            }))}
          />
          <ComparisonTable comparison={migration.outcome} />
          <Paragraphs paragraphs={migration.closing} />
        </ArticleSection>

        <ArticleSection id={localModels.id} title={localModels.title}>
          <Paragraphs paragraphs={localModels.paragraphs} />
          <ComparisonTable comparison={localModels.tradeoffs} />
          <ComparisonTable comparison={localModels.models} />
        </ArticleSection>

        <ArticleSection id={quality.id} title={quality.title}>
          <StatList stats={quality.stats} />
          <Paragraphs paragraphs={quality.paragraphs} />
        </ArticleSection>
      </article>
    </PageShell>
  );
}
