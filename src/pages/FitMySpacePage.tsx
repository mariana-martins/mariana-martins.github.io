import type React from 'react';

import {
  ArticleSection,
  CodeBlock,
  ImageFigure,
  Paragraphs,
  PictureFigure,
  StatList,
} from '@components/Article/Article';
import { BeforeAfter } from '@components/BeforeAfter/BeforeAfter';
import { CaseStudyHeader } from '@components/CaseStudyHeader/CaseStudyHeader';
import { MigrationScene } from '@components/MigrationScene/MigrationScene';
import { PageShell } from '@components/PageShell/PageShell';
import { SearchUrl } from '@components/SearchUrl/SearchUrl';
import { TableOfContents } from '@components/TableOfContents/TableOfContents';

import { PROJECTS_CRUMB } from '@/constants';
import { fitMySpace } from '@/data/pages/fitMySpace';
import { searchSchema } from '@/data/pages/snippets.generated';

const { product, search, pictures, workflow, migration, quality, wrapUp } =
  fitMySpace;

export default function FitMySpacePage(): React.JSX.Element {
  return (
    <PageShell
      breadcrumbs={[PROJECTS_CRUMB, { label: fitMySpace.title }]}
      firstSectionId={product.id}
    >
      <article>
        <CaseStudyHeader intro={fitMySpace} />
        <TableOfContents
          sections={[
            product,
            search,
            pictures,
            workflow,
            migration,
            quality,
            wrapUp,
          ]}
        />

        <ArticleSection id={product.id} title={product.title}>
          <Paragraphs paragraphs={product.paragraphs} />
          <ImageFigure
            caption={product.figure.caption}
            images={[product.figure.image]}
          />
        </ArticleSection>

        <ArticleSection id={search.id} title={search.title}>
          <Paragraphs paragraphs={search.paragraphs} />
          <SearchUrl search={search.url} />
          <Paragraphs paragraphs={search.validation} />
          <CodeBlock caption={search.codeCaption} lines={searchSchema} />
          <Paragraphs paragraphs={search.closing} />
        </ArticleSection>

        <ArticleSection id={pictures.id} title={pictures.title}>
          <Paragraphs paragraphs={pictures.paragraphs} />
          <PictureFigure figure={pictures.figure} />
        </ArticleSection>

        <ArticleSection id={workflow.id} title={workflow.title}>
          <Paragraphs paragraphs={workflow.paragraphs} />
          <MigrationScene scene={workflow.scene} />
        </ArticleSection>

        <ArticleSection id={migration.id} title={migration.title}>
          <Paragraphs paragraphs={migration.paragraphs} />
          <BeforeAfter changes={migration.outcome} />
          <Paragraphs paragraphs={migration.closing} />
        </ArticleSection>

        <ArticleSection id={quality.id} title={quality.title}>
          <StatList stats={quality.stats} />
          <Paragraphs paragraphs={quality.paragraphs} />
        </ArticleSection>

        <ArticleSection id={wrapUp.id} title={wrapUp.title}>
          <Paragraphs paragraphs={wrapUp.paragraphs} />
        </ArticleSection>
      </article>
    </PageShell>
  );
}
