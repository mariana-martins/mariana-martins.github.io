import type React from 'react';

import { ButtonLink } from '@components/ButtonLink/ButtonLink';
import { SocialLinks } from '@components/SocialLinks/SocialLinks';
import { Mail } from 'lucide-react';

import { SECTIONS } from '@/constants';
import { data } from '@/data';

export function Contact(): React.JSX.Element {
  return (
    <section
      aria-labelledby={SECTIONS.contact.id}
      className="w-full flex flex-col items-center gap-5 px-2 pt-12 text-center text-body"
    >
      <h2 id={SECTIONS.contact.id} tabIndex={-1} className="section-heading">
        {SECTIONS.contact.label}
      </h2>
      <p className="max-w-[52ch] text-base/7 md:text-lg/8 text-balance">
        {data.contact.invitation}
      </p>
      <ButtonLink
        href={`mailto:${data.contact.email}`}
        icon={Mail}
        iconMotion="bounce"
      >
        Email me
      </ButtonLink>
      <p className="text-sm text-muted">Based in {data.contact.address}.</p>
      <SocialLinks />
    </section>
  );
}
