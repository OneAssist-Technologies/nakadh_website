import type { Metadata } from 'next';
import PageHero from '@/components/layout/PageHero';
import CtaBand from '@/components/layout/CtaBand';
import {
  Button,
  Eyebrow,
  FramedPhoto,
  Icon,
  Reveal,
  Rings,
  Section,
} from '@/components/ui';

export const metadata: Metadata = {
  title: 'About Nakadh | Capital Facilitation Platform',
  description:
    'Learn about Nakadh, a capital facilitation platform focused on working capital, short-term business funding, and structured debt solutions.',
};

const PHILOSOPHY = [
  {
    icon: 'access',
    title: 'Accessibility',
    desc: 'Capital should reach businesses that need it, including where conventional funding avenues fall short.',
  },
  {
    icon: 'structure',
    title: 'Structure',
    desc: 'Every arrangement is shaped around the requirement, growth stage and repayment capacity.',
  },
  {
    icon: 'handshake',
    title: 'Relationships',
    desc: 'Meaningful, long-standing connections between businesses and capital providers.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Nakadh"
        title="Capital Solutions Built Around Your Business."
        sub="Nakadh is a capital facilitation platform focused on working capital requirements, short-term business funding, and structured debt solutions."
      />

      <Section bg="bg-ivory">
        <Rings className="-left-72 -top-40 w-[760px] 2xl:w-[950px]" opacity={0.28} count={5} />
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="font-serif text-[2.1rem] leading-[1.15] text-rich sm:text-4xl lg:text-5xl xl:text-[3.2rem]">
              Bridging Businesses and Private Capital Partners.
            </h2>
            <div className="my-8 h-px w-24 bg-gradient-to-r from-rich/40 via-steel/20 to-transparent" />
            <div className="space-y-5 leading-relaxed text-ink text-base sm:text-lg">
              <p>
                Nakadh is a capital facilitation platform focused on working capital requirements,
                short-term business funding and structured debt solutions.
              </p>
              <p>
                We specialise in facilitating private capital for businesses facing immediate
                liquidity requirements, cash-flow gaps, expansion needs, debt restructuring or
                time-sensitive funding opportunities.
              </p>
              <p>
                Our focus is on connecting businesses seeking capital with private funding partners
                through customised and structured funding arrangements. With an understanding of
                the banking and structured debt ecosystem, Nakadh also facilitates alternative
                financing solutions wherever conventional funding avenues may not adequately address
                the requirement.
              </p>
              <p>
                At Nakadh, we believe capital should be accessible, structured and aligned with the
                business requirement. We aim to bridge the gap between capital providers and
                businesses through a relationship-driven approach to funding.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button modal variant="dark">
                Consult With Us
              </Button>
              <Button to="/services" variant="outlineDark">
                Explore Our Services
              </Button>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <FramedPhoto
              name="boardroom"
              alt="Nakadh advisers reviewing a funding structure in a boardroom"
            />
          </Reveal>
        </div>

        {/* Philosophy pillars */}
        <div className="mt-20 pt-16 border-t border-rich/15">
          <h3 className="font-serif text-2xl sm:text-3xl text-rich text-center mb-12">
            Our Core Principles
          </h3>
          <div className="grid gap-6 sm:grid-cols-3">
            {PHILOSOPHY.map((p, idx) => (
              <Reveal key={p.title} delay={idx * 100} className="bg-cream p-8 shadow-sm border border-rich/10">
                <span className="flex h-12 w-12 items-center justify-center border border-rich/30 text-rich bg-rich/5 mb-6">
                  <Icon name={p.icon} className="h-6 w-6" />
                </span>
                <h4 className="font-serif text-xl sm:text-2xl text-rich">{p.title}</h4>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        title="Ready to Unlock Capital?"
        text="Tell us about your requirement and we will work towards structuring a suitable funding solution."
        secondary={['Explore Our Services', '/services']}
      />
    </>
  );
}
