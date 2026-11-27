import type { Metadata } from 'next';
import {
  IndustryCard,
  ServiceCard,
  StatsBand,
  Timeline,
  FundingStages,
  FaqTabs,
} from '@/components/blocks';
import {
  Button,
  Emblem,
  Eyebrow,
  FramedPhoto,
  Glow,
  Icon,
  Reveal,
  Rings,
  Section,
  SectionHead,
} from '@/components/ui';
import { CONTACT, INDUSTRIES, SERVICES, WHY } from '@/data/content';
import CtaBand from '@/components/layout/CtaBand';
import EnquiryForm from '@/components/forms/EnquiryForm';

export const metadata: Metadata = {
  title: 'Capital When It Matters Most | Nakadh',
  description:
    'Nakadh is a capital facilitation platform connecting businesses with private funding partners for bridge funding, working capital, and structured debt solutions.',
};

export default function HomePage() {
  const differentiators = [
    {
      title: 'Requirement-driven approach',
      desc: 'Every engagement starts with your exact liquidity timeline, cash-flow profile, and commercial objective.',
    },
    {
      title: 'Customised funding arrangements',
      desc: 'Tailored bridge, working capital, and debt structures rather than rigid one-size-fits-all products.',
    },
    {
      title: 'Understanding of banking and structured debt',
      desc: 'Deep familiarity with institutional underwriting, covenants, and alternative credit avenues.',
    },
    {
      title: 'Access to a network of funding partners',
      desc: 'Curated introductions to private capital providers, NBFCs, and structured credit desks.',
    },
    {
      title: 'Relationship-driven facilitation',
      desc: 'Hands-on coordination from initial structuring and documentation through to disbursement.',
    },
  ];

  return (
    <>
      {/* 1. Home Hero - Full Screen on all displays (100dvh), fully responsive on mobile */}
      <section
        id="top"
        className="relative overflow-hidden bg-rich min-h-[100dvh] flex items-center justify-center pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-24 lg:pb-16 scroll-mt-20"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/tower.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-rich via-rich/90 to-rich/60" />
        <div className="relative mx-auto grid max-w-[1600px] 2xl:max-w-[1760px] 3xl:max-w-[1920px] w-full items-center gap-10 sm:gap-12 lg:gap-16 xl:gap-24 px-6 sm:px-10 lg:px-16 2xl:px-24 lg:grid-cols-[1.18fr_0.82fr] xl:grid-cols-[1.22fr_0.78fr]">
          <div id="hero-content-col" className="relative z-10 flex flex-col justify-center">
            <Eyebrow light>Your Capital. Your Next Opportunity.</Eyebrow>
            <h1 className="font-serif text-[2.35rem] leading-[1.08] text-ivory sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[5.2rem] max-w-4xl tracking-tight">
              Capital When It{' '}
              <span className="text-gold-gradient italic">Matters Most.</span>
            </h1>
            <h2 className="mt-5 max-w-3xl font-accent text-xl sm:text-2xl xl:text-3xl leading-snug text-champ">
              Structured Capital Solutions for Businesses Ready to Move Forward.
            </h2>
            <p className="mt-5 max-w-3xl text-[15px] sm:text-base xl:text-lg leading-relaxed text-ivory/75">
              Nakadh connects businesses with private capital partners through customised funding
              arrangements designed around immediate liquidity requirements, working capital gaps,
              expansion plans and structured debt needs.
            </p>
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Button to="/services" noLoader>Explore Our Services</Button>
              <Button modal variant="outline">
                Get in Touch
              </Button>
            </div>
            <p className="mt-8 border-l border-gold pl-4 font-accent text-lg sm:text-xl italic text-ivory/80">
              Bridge Funds. Working Capital. Structured Debt.
            </p>
          </div>
          <div className="relative z-20 flex justify-center lg:justify-end">
            <Emblem className="w-[min(70vw,320px)] sm:w-[380px] lg:w-[460px] xl:w-[520px] 2xl:w-[580px]" />
          </div>
        </div>
      </section>

      {/* 2. Stats Band */}
      <StatsBand />

      {/* 3. Services Section */}
      <Section id="services" bg="bg-rich" className="scroll-mt-20">
        <Rings className="-right-60 -top-20 w-[800px] 2xl:w-[1000px]" opacity={0.14} count={6} />
        <Glow className="left-0 top-1/3 h-[500px] w-[500px]" />
        <SectionHead
          eyebrow="What We Do"
          title="Funding Solutions That Move Business Forward."
          sub="Capital structures designed to address your business requirements."
        />
        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.slug} s={s} i={i} />
          ))}
        </div>
        <div className="mt-14 text-center">
          <Button to="/services" variant="outline">
            Explore All Services & Structures in Detail
          </Button>
        </div>
      </Section>

      {/* 5. The Nakadh Difference */}
      <Section id="why-nakadh" bg="bg-ivory" className="scroll-mt-20">
        <SectionHead
          eyebrow="The Nakadh Difference"
          title="A Different Kind of Capital Partner."
          dark={false}
        />
        <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-28">
          {WHY.map((w, i) => (
            <div key={w.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-24">
              <Reveal from={i % 2 ? 'right' : 'left'} className={i % 2 ? 'lg:order-2' : ''}>
                <FramedPhoto
                  name={w.img}
                  alt={w.title}
                  ratio="aspect-[4/3]"
                  flip={i % 2 === 1}
                />
              </Reveal>
              <Reveal from={i % 2 ? 'left' : 'right'} delay={80}>
                <div className="flex items-end gap-5">
                  <span className="text-numeral-navy font-serif text-7xl leading-none sm:text-8xl lg:text-9xl font-semibold">
                    0{i + 1}
                  </span>
                  <Icon name={w.icon} className="mb-3 h-10 w-10 text-rich" />
                </div>
                <div className="my-6 h-px w-full bg-gradient-to-r from-rich/40 via-steel/20 to-transparent" />
                <h3 className="font-serif text-2xl uppercase tracking-wide text-rich sm:text-3xl lg:text-4xl">
                  {w.title}
                </h3>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink">{w.text}</p>
              </Reveal>
            </div>
          ))}
        </div>

        {/* What Sets Nakadh Apart Differentiators */}
        <div className="mt-24 pt-16 border-t border-rich/15">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
              <SectionHead
                eyebrow="Our Commitment"
                title="What Sets Nakadh Apart."
                sub="Five principles that guide how we structure, connect, and facilitate capital for growing businesses."
                dark={false}
              />
              <div className="relative mt-10 overflow-hidden bg-rich p-8 sm:p-10 text-ivory shadow-[0_24px_60px_rgba(6,23,45,0.18)] border border-gold/25">
                <Rings className="-right-24 -bottom-24 w-[280px]" opacity={0.14} count={4} gap={14} />
                <div className="relative">
                  <div className="mb-5 h-px w-14 bg-gold-gradient" />
                  <p className="font-accent text-xl sm:text-2xl italic leading-snug text-champ">
                    “Capital arranged around your business reality — not forced into standard templates.”
                  </p>
                  <div className="mt-7">
                    <Button modal variant="gold">
                      Discuss Your Requirement
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>

            <ul className="lg:col-span-7 space-y-4 list-none">
              {differentiators.map((d, i) => (
                <Reveal key={d.title} delay={i * 70}>
                  <li className="group relative flex items-start gap-6 sm:gap-8 bg-cream p-6 sm:p-8 border border-rich/12 transition-all duration-300 hover:-translate-y-0.5 hover:border-rich/35 hover:shadow-[0_18px_40px_rgba(6,23,45,0.08)]">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-rich scale-y-0 origin-top transition-transform duration-300 group-hover:scale-y-100"
                    />
                    <span className="text-numeral-navy font-serif text-3xl sm:text-4xl font-semibold leading-none shrink-0 pt-0.5">
                      0{i + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl sm:text-2xl text-rich leading-snug">
                        {d.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink/75">
                        {d.desc}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 6. Approach Timeline */}
      <Section id="approach" bg="bg-forest" className="scroll-mt-20">
        <Rings
          className="left-1/2 top-1/2 w-[1000px] -translate-x-1/2 -translate-y-1/2 2xl:w-[1300px]"
          opacity={0.1}
          count={7}
          gap={8}
        />
        <SectionHead
          eyebrow="Our Approach"
          title="A Structured Approach to Capital."
          sub="Every business requirement is different. Our approach begins with understanding the requirement and identifying a suitable funding structure."
          center
        />
        <Timeline />
      </Section>

      {/* 7. Industries We Serve */}
      <Section id="industries" bg="bg-ivory" className="scroll-mt-20">
        <SectionHead
          eyebrow="Industries We Serve"
          title="Capital Expertise Across Industries."
          sub="Sector-agnostic expertise, with funding structures shaped around how each industry operates."
          dark={false}
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((i, n) => (
            <Reveal key={i.name} delay={(n % 3) * 100}>
              <IndustryCard i={i} detailed />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 8. Funding Stages with Flow Graphics */}
      <FundingStages />

      {/* 9. FAQs Section with Complete Category Filters */}
      <Section id="faqs" bg="bg-ivory" className="scroll-mt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.8fr] lg:gap-20">
          <div>
            <SectionHead
              eyebrow="FAQs"
              title="Frequently Asked Questions."
              sub="Clear answers about how Nakadh connects businesses with capital partners and what to expect."
              dark={false}
            />
            <div className="mt-8">
              <Button modal variant="dark">
                Have a Question? Ask Us
              </Button>
            </div>
          </div>
          <Reveal>
            <FaqTabs />
          </Reveal>
        </div>
      </Section>

      {/* 10. Contact Us Section */}
      <Section id="contact" bg="bg-cream" className="scroll-mt-20 border-t border-rich/10">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
          <Reveal>
            <Eyebrow>Contact Details</Eyebrow>
            <h2 className="font-serif text-3xl text-rich sm:text-4xl lg:text-5xl">
              Speak with the Nakadh team.
            </h2>
            <ul className="mt-10 space-y-8 list-none">
              {[
                ['mail', 'Email', CONTACT.email],
                ['phone', 'Phone', CONTACT.phone],
                ['pin', 'Office Address', CONTACT.address],
              ].map(([i, l, v]) => (
                <li key={l} className="flex gap-5 items-center">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-rich/30 text-rich bg-rich/5">
                    <Icon name={i} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-rich/80 font-semibold">
                      {l}
                    </p>
                    <p className="mt-1 text-lg sm:text-xl text-rich font-medium">{v}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10 border-l border-rich/40 bg-ivory p-6 shadow-sm">
              <h3 className="font-serif text-xl sm:text-2xl text-rich">Business enquiries</h3>
              <p className="mt-2 text-[15px] sm:text-base leading-relaxed text-ink/80">
                Share your requirement and our team will review it and connect with you regarding next
                steps. Funding is subject to partner assessment, due diligence, eligibility,
                documentation and approval.
              </p>
            </div>
          </Reveal>
          <Reveal
            delay={120}
            className="relative bg-ivory p-6 shadow-[0_30px_80px_rgba(6,23,45,0.08)] sm:p-12 border border-rich/10"
          >
            <div
              className="pointer-events-none absolute inset-2 border border-rich/15"
              aria-hidden="true"
            />
            <div className="relative">
              <h2 className="font-serif text-2xl text-rich sm:text-3xl lg:text-4xl">Enquiry Form</h2>
              <p className="mb-8 mt-2 text-sm text-ink/70">All fields are required.</p>
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 11. CTA Band */}
      <CtaBand
        title="Ready to Unlock Capital?"
        text="Tell us about your requirement and we will work towards structuring a suitable funding solution."
        secondary={['Explore Our Services', '#services']}
      />
    </>
  );
}
