import type React from 'react';

import { ArticleHeader } from '@components/Article/Article';
import { ButtonLink } from '@components/ButtonLink/ButtonLink';
import { ArrowRight, ExternalLink } from 'lucide-react';

import { cn } from '@/lib/cn';
import type { CaseStudyIntro, CaseStudyLink } from '@/types';

// UTC, so the server and the browser print the same day
const UPDATED_FORMAT = new Intl.DateTimeFormat('en-AU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

function HeaderLink({
  link,
  isPrimary,
}: {
  link: CaseStudyLink;
  isPrimary: boolean;
}): React.JSX.Element {
  const isExternal = link.href.startsWith('https://');
  return (
    <ButtonLink
      href={link.href}
      variant={isPrimary ? 'primary' : 'secondary'}
      icon={isExternal ? ExternalLink : ArrowRight}
      {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {link.label}
      {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
    </ButtonLink>
  );
}

export function CaseStudyHeader({
  intro,
}: {
  intro: CaseStudyIntro;
}): React.JSX.Element {
  return (
    <ArticleHeader
      eyebrow={intro.eyebrow}
      title={intro.title}
      lead={intro.lead}
    >
      <p
        className={cn(
          'max-w-[65ch] p-4 rounded-xl text-base/7 text-pretty',
          'border-2 border-dashed border-accent',
        )}
      >
        <strong className="font-semibold">{intro.status.label}.</strong>{' '}
        {intro.status.text}
      </p>
      <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-[auto_1fr] text-base">
        <dt className="font-medium">Role</dt>
        <dd>{intro.role}</dd>
        <dt className="font-medium">Built with</dt>
        <dd>{intro.builtWith}</dd>
        <dt className="font-medium">Last updated</dt>
        <dd>
          <time dateTime={intro.updated}>
            {UPDATED_FORMAT.format(new Date(intro.updated))}
          </time>
        </dd>
      </dl>
      <div className="flex flex-wrap gap-3 pt-2">
        {intro.links.map((link, index) => (
          <HeaderLink key={link.href} link={link} isPrimary={index === 0} />
        ))}
      </div>
    </ArticleHeader>
  );
}
