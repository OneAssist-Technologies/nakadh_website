import type { Metadata } from 'next';
import PageHero from '@/components/layout/PageHero';
import CtaBand from '@/components/layout/CtaBand';
import { FundingStages } from '@/components/blocks';
import {
  Button,
  Eyebrow,
  FramedPhoto,
  Icon,
  Reveal,
  Rings,
  Section,
  SectionHead,
} from '@/components/ui';
import { SERVICES } from '@/data/content';

export const metadata: Metadata = {
  title: 'Detailed Capital Solutions & Services | Nakadh',
  description:
    'Comprehensive structured private debt, working capital arrangements, and bridge funding solutions facilitated by Nakadh.',
};

const SERVICE_DETAILS: Record<
  string,
  {
    overview: string;
    useCases: string[];
    criteria: string[];
    timeline: string;
  }
> = {
  'bridge-funds': {
    overview:
      'Bridge financing provides temporary, immediate liquidity to capitalise on time-critical business opportunities or sustain operations until long-term capital, equity infusions, or institutional financing is finalised.',
    useCases: [
      'Liquidity gaps between major receivable or settlement cycles',
      'Immediate down-payments or acquisition of distressed assets',
      'Pending disbursements from banking or institutional debt channels',
      'Short-term execution of high-margin corporate purchase orders',
    ],
    criteria: [
      'Clear, defined exit or takeout strategy (receivables, refinance, equity)',
      'Operational track record with viable commercial revenue',
      'Tangible cash flow or asset backing for the interim period',
    ],
    timeline: 'Expedited structuring & partner assessment within 5–10 business days.',
  },
  'working-capital': {
    overview:
      'Working capital facilities unlock liquidity trapped in your operational cycle. We connect growing enterprises with private funding partners offering flexible lines, inventory advances, and structured trade receivables finance.',
    useCases: [
      'Seasonal surges in inventory procurement and raw material purchasing',
      'Managing extended client payment terms (60–120 days)',
      'Supplier discounting opportunities requiring upfront cash',
      'Rapid scale-up of production capacity without diluting equity',
    ],
    criteria: [
      'Minimum operating history of 2+ years in active commercial trade',
      'Verifiable billing, debtor books, and audited balance sheets',
      'Healthy gross margins and predictable receivables turnover',
    ],
    timeline: 'Structured facility arrangement tailored to the operating business cycle.',
  },
  'structured-debt': {
    overview:
      'Structured debt solutions offer tailored non-dilutive capital configurations designed around custom covenants, flexible amortisation profiles, and revenue milestones where traditional vanilla term loans are inadequate.',
    useCases: [
      'Mid-market corporate expansions, capex buildouts, and plant modernization',
      'Refinancing existing high-cost liabilities or consolidating debt',
      'Management buyouts, co-investment funding, or shareholder transitions',
      'Growth capital for asset-light or high-growth tech and service enterprises',
    ],
    criteria: [
      'Strong EBITDA generation or demonstrable path to near-term profitability',
      'Robust corporate governance and transparent compliance records',
      'Comprehensive financial projections and business model defensibility',
    ],
    timeline: 'Bespoke structure designed with institutional and private credit partners.',
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Capital Solutions for Every Business Requirement."
        sub="From immediate liquidity requirements to structured long-term financing, Nakadh facilitates customised capital arrangements aligned with your business model."
      />

      {/* Services Navigation Pills */}
      <section className="border-b border-gold/25 bg-forest py-6">
        <div className="mx-auto flex max-w-[1600px] 2xl:max-w-[1760px] w-full flex-wrap items-center justify-center gap-3 px-6 sm:px-10 lg:px-16">
          <span className="text-xs uppercase tracking-[0.2em] text-ivory/60 mr-2">Jump to:</span>
          {SERVICES.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="border border-gold/40 bg-rich/60 px-4 py-2 text-xs uppercase tracking-[0.15em] text-champ transition-colors hover:border-champ hover:bg-gold/15"
            >
              {s.title}
            </a>
          ))}
        </div>
      </section>

      {/* Deep Dive Section for each Service */}
      {SERVICES.map((s, i) => {
        const details = SERVICE_DETAILS[s.slug];
        const isDark = i % 2 === 1;

        return (
          <Section
            key={s.slug}
            id={s.slug}
            bg={isDark ? 'bg-rich' : 'bg-ivory'}
            className="scroll-mt-24 border-b border-gold/20"
          >
            {isDark && (
              <Rings className="-left-60 top-0 w-[700px] 2xl:w-[900px]" opacity={0.14} />
            )}
            <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-24">
              <Reveal className={isDark ? 'lg:order-2' : ''}>
                <div className="sticky top-28">
                  <FramedPhoto
                    name={s.img}
                    alt={`${s.title} for businesses`}
                    ratio="aspect-[4/3]"
                    flip={isDark}
                  />
                  <div
                    className={`mt-6 p-6 border ${
                      isDark
                        ? 'border-gold/30 bg-forest/80 text-ivory'
                        : 'border-rich/20 bg-cream text-rich shadow-sm'
                    }`}
                  >
                    <p className="text-xs uppercase tracking-[0.2em] font-semibold opacity-75">
                      Indicative Timeline
                    </p>
                    <p className="mt-2 text-base font-serif font-medium">{details.timeline}</p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="flex items-center gap-4">
                  <span
                    className={`flex h-14 w-14 items-center justify-center border ${
                      isDark ? 'border-gold/60 text-champ' : 'border-rich/40 text-rich bg-rich/5'
                    }`}
                  >
                    <Icon name={s.icon} className="h-7 w-7" />
                  </span>
                  <div>
                    <span
                      className={`text-xs sm:text-sm font-medium uppercase tracking-[0.3em] ${
                        isDark ? 'text-champ' : 'text-rich/80 font-semibold'
                      }`}
                    >
                      Service 0{i + 1}
                    </span>
                    <h3
                      className={`font-serif text-2xl sm:text-3xl ${
                        isDark ? 'text-ivory' : 'text-rich'
                      }`}
                    >
                      {s.title}
                    </h3>
                  </div>
                </div>

                <h2
                  className={`mt-6 font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl ${
                    isDark ? 'text-ivory' : 'text-rich'
                  }`}
                >
                  {s.heading}
                </h2>

                <div
                  className={`my-6 h-px w-24 ${
                    isDark
                      ? 'bg-gold-gradient'
                      : 'bg-gradient-to-r from-rich/40 via-steel/20 to-transparent'
                  }`}
                />

                <p
                  className={`text-lg sm:text-xl leading-relaxed ${
                    isDark ? 'text-ivory/80' : 'text-ink'
                  }`}
                >
                  {details.overview}
                </p>

                {/* Key Use Cases */}
                <div className="mt-8">
                  <h4
                    className={`text-sm font-semibold uppercase tracking-[0.2em] ${
                      isDark ? 'text-champ' : 'text-rich'
                    }`}
                  >
                    Primary Use Cases
                  </h4>
                  <ul className="mt-4 space-y-3 list-none">
                    {details.useCases.map((u) => (
                      <li
                        key={u}
                        className={`flex gap-3 text-[15px] sm:text-base leading-relaxed ${
                          isDark ? 'text-ivory/85' : 'text-ink'
                        }`}
                      >
                        <Icon
                          name="check"
                          className={`mt-1 h-4 w-4 shrink-0 ${isDark ? 'text-gold' : 'text-deep'}`}
                        />
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Eligibility Considerations */}
                <div className="mt-8">
                  <h4
                    className={`text-sm font-semibold uppercase tracking-[0.2em] ${
                      isDark ? 'text-champ' : 'text-rich'
                    }`}
                  >
                    Evaluation Criteria
                  </h4>
                  <ul className="mt-4 space-y-3 list-none">
                    {details.criteria.map((c) => (
                      <li
                        key={c}
                        className={`flex gap-3 text-[15px] sm:text-base leading-relaxed ${
                          isDark ? 'text-ivory/85' : 'text-ink'
                        }`}
                      >
                        <Icon
                          name="check"
                          className={`mt-1 h-4 w-4 shrink-0 ${isDark ? 'text-gold' : 'text-deep'}`}
                        />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 flex flex-wrap gap-4">
                  <Button modal variant={isDark ? 'gold' : 'dark'}>
                    {s.cta}
                  </Button>
                  <Button to="/#contact" variant={isDark ? 'outline' : 'outlineDark'}>
                    Submit Detailed Enquiry
                  </Button>
                </div>
              </Reveal>
            </div>
          </Section>
        );
      })}

      {/* Funding Stages Flow Section */}
      <FundingStages />

      {/* Solutions Comparison Matrix */}
      <Section bg="bg-ivory">
        <SectionHead
          eyebrow="Solution Matrix"
          title="Choosing the Right Capital Structure."
          sub="Identify the optimal financing path based on your capital horizon, priority and stage."
          dark={false}
          center
        />

        <div className="mt-14 overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse bg-cream shadow-sm text-left">
            <thead>
              <tr className="border-b border-rich/20 bg-rich text-ivory">
                <th className="p-5 font-serif text-lg font-medium">Structure</th>
                <th className="p-5 font-serif text-lg font-medium">Tenor Horizon</th>
                <th className="p-5 font-serif text-lg font-medium">Key Driver</th>
                <th className="p-5 font-serif text-lg font-medium">Repayment Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rich/10 text-ink text-sm sm:text-base">
              <tr className="hover:bg-ivory/50 transition-colors">
                <td className="p-5 font-serif font-semibold text-rich">Bridge Funds</td>
                <td className="p-5">3 to 12 months</td>
                <td className="p-5">Immediate liquidity & urgent execution</td>
                <td className="p-5">Bullet repayment upon liquidity event / takeout</td>
              </tr>
              <tr className="hover:bg-ivory/50 transition-colors">
                <td className="p-5 font-serif font-semibold text-rich">Working Capital</td>
                <td className="p-5">Revolving / 12 months renew</td>
                <td className="p-5">Inventory, raw materials & receivables</td>
                <td className="p-5">Matched to business cash cycles & collections</td>
              </tr>
              <tr className="hover:bg-ivory/50 transition-colors">
                <td className="p-5 font-serif font-semibold text-rich">Structured Debt</td>
                <td className="p-5">1 to 5+ years</td>
                <td className="p-5">Expansion, capex & corporate restructuring</td>
                <td className="p-5">Custom amortisation / milestone-linked</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      {/* Final CTA */}
      <CtaBand
        title="Ready to Structure Your Capital Requirement?"
        text="Discuss your financing goals directly with our structuring team to explore partner alignment."
        primary="Consult With Our Team"
        secondary={['Back to Overview', '/#top']}
      />
    </>
  );
}
