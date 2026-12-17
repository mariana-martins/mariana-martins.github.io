import type React from 'react';

import {
  ArticleSection,
  CodeBlock,
  Paragraphs,
} from '@components/Article/Article';
import { CaseStudyHeader } from '@components/CaseStudyHeader/CaseStudyHeader';
import { ComparisonTable } from '@components/ComparisonTable/ComparisonTable';
import { JobTable } from '@components/JobTable/JobTable';
import { PageShell } from '@components/PageShell/PageShell';
import { PromptNotes } from '@components/PromptNotes/PromptNotes';
import { TableOfContents } from '@components/TableOfContents/TableOfContents';
import { TokenAppetite } from '@components/TokenAppetite/TokenAppetite';

import { PROJECTS_CRUMB } from '@/constants';
import { agentRules, testBrief } from '@/data/pages/snippets.generated';
import { workingWithAgents } from '@/data/pages/workingWithAgents';

const { intro, models, jobs, prompts, rules, docs, docsTest, wrapUp } =
  workingWithAgents;

export default function WorkingWithAgentsPage(): React.JSX.Element {
  return (
    <PageShell
      breadcrumbs={[PROJECTS_CRUMB, { label: workingWithAgents.title }]}
      firstSectionId={intro.id}
    >
      <article>
        <CaseStudyHeader intro={workingWithAgents} />
        <TableOfContents
          sections={[
            intro,
            models,
            jobs,
            prompts,
            rules,
            docs,
            docsTest,
            wrapUp,
          ]}
        />

        <ArticleSection id={intro.id} title={intro.title}>
          <Paragraphs paragraphs={intro.paragraphs} />
        </ArticleSection>

        <ArticleSection id={models.id} title={models.title}>
          <Paragraphs paragraphs={models.paragraphs} />
          <TokenAppetite appetite={models.appetite} />
        </ArticleSection>

        <ArticleSection id={jobs.id} title={jobs.title}>
          <Paragraphs paragraphs={jobs.paragraphs} />
          <JobTable table={jobs.table} />
        </ArticleSection>

        <ArticleSection id={prompts.id} title={prompts.title}>
          <Paragraphs paragraphs={prompts.paragraphs} />
          <PromptNotes notes={prompts.notes} />
        </ArticleSection>

        <ArticleSection id={rules.id} title={rules.title}>
          <Paragraphs paragraphs={rules.paragraphs} />
          <CodeBlock caption={rules.rulesCaption} lines={agentRules} />
          <Paragraphs paragraphs={rules.closing} />
        </ArticleSection>

        <ArticleSection id={docs.id} title={docs.title}>
          <Paragraphs paragraphs={docs.paragraphs} />
          <ComparisonTable comparison={docs.sources} />
          <Paragraphs paragraphs={docs.choosing} />
        </ArticleSection>

        <ArticleSection id={docsTest.id} title={docsTest.title}>
          <Paragraphs paragraphs={docsTest.paragraphs} />
          <CodeBlock caption={docsTest.briefCaption} lines={testBrief} />
          <Paragraphs paragraphs={docsTest.closing} />
        </ArticleSection>

        <ArticleSection id={wrapUp.id} title={wrapUp.title}>
          <Paragraphs paragraphs={wrapUp.paragraphs} />
        </ArticleSection>
      </article>
    </PageShell>
  );
}
