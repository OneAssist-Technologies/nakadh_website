import type { Metadata } from 'next';
import PageHero from '@/components/layout/PageHero';
import { Section } from '@/components/ui';
import { LEGAL_PAGES } from '@/data/content';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Nakadh',
  description: 'Terms and conditions governing the use of the Nakadh platform.',
};

export default function TermsPage() {
  const d = LEGAL_PAGES.terms;
  return (
    <>
      <PageHero
        title={d.title}
        sub="Editable terms governing use of the Nakadh website and enquiry experience."
      />
      <Section bg="bg-ivory">
        <div className="mx-auto max-w-3xl space-y-10">
          <p className="border-l border-gold bg-cream p-5 leading-relaxed text-ink/80">
            Nakadh is a capital facilitation platform. It is not a bank or a direct lender. All
            funding arrangements are subject to relevant funding partner assessment, due
            diligence, eligibility, documentation and approval. Nothing on this website is a
            guarantee of funding, loan approval, interest rate or disbursement timeline.
          </p>
          {d.sections.map((sec, i) => (
            <div key={sec.title}>
              <h2 className="font-serif text-2xl text-rich">
                {i + 1}. {sec.title}
              </h2>
              <p className="mt-3 leading-relaxed text-ink/80">{sec.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
