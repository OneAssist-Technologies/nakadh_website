'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Button, CountUp, Icon, Reveal, Rings, Section, SectionHead } from '@/components/ui';
import { INDUSTRIES, STATS, STEPS, SERVICES, FAQS, FAQ_CATS } from '@/data/content';
import { IndustryItem, ServiceItem } from '@/types';
import { useModal } from '@/components/context/ModalContext';
import { NakadhLoader } from '@/lib/nakadh-loader';

export function StatsBand({ id }: { id?: string }) {
  return (
    <section
      id={id}
      className="relative overflow-hidden border-y border-rich/15 bg-ivory py-10 sm:py-12 lg:py-14"
    >
      <Rings className="-left-40 top-1/2 w-[560px] -translate-y-1/2" opacity={0.18} />
      <Rings className="-right-40 top-1/2 w-[560px] -translate-y-1/2" opacity={0.18} />
      <div className="relative mx-auto grid max-w-[1600px] 2xl:max-w-[1760px] w-full gap-8 px-6 sm:px-10 lg:px-16 2xl:px-24 md:grid-cols-3 md:gap-0">
        {STATS.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 120}
            className={`text-center md:px-6 lg:px-10 ${i > 0 ? 'md:border-l md:border-rich/15' : ''}`}
          >
            <p className="text-numeral-navy font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight whitespace-nowrap flex items-center justify-center">
              <CountUp value={s.value} />
            </p>
            <p className="mt-2.5 sm:mt-3 text-xs sm:text-[13px] font-medium uppercase tracking-[0.25em] sm:tracking-[0.3em] text-rich/80 whitespace-nowrap">
              {s.label}
            </p>
          </Reveal>
        ))}
      </div>
      <p className="relative mt-6 text-center text-[11px] sm:text-xs tracking-wide text-ink/50">
        Figures are editable placeholders and must be verified before publication.
      </p>
    </section>
  );
}

export function IndustryCard({ i, detailed = false }: { i: IndustryItem; detailed?: boolean }) {
  return (
    <article className="group relative overflow-hidden bg-forest flex flex-col h-full">
      <div className="relative aspect-[4/3] overflow-hidden flex-shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/img/${i.img}.jpg`}
          alt={`${i.name} industry`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-rich/55 to-rich/10" />
        <div className="absolute inset-3 border border-gold/0 transition-colors duration-500 group-hover:border-gold/60" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
        <div className="mb-3 h-px w-10 bg-gold transition-all duration-500 group-hover:w-20" />
        <h3 className="font-serif text-xl sm:text-2xl text-ivory">{i.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ivory/75 line-clamp-3">{i.desc}</p>
        {detailed && (
          <ul className="mt-4 flex flex-wrap gap-2 list-none">
            {i.needs.map((n) => (
              <li
                key={n}
                className="border border-gold/40 px-2.5 py-1 text-[11px] uppercase tracking-wider text-champ bg-rich/60 backdrop-blur-sm"
              >
                {n}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function Accordion({ items, light = true }: { items: { q: string; a: string }[]; light?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-rich/15 border-y border-rich/15">
      {items.map((f, i) => {
        const o = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                aria-expanded={o}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(o ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span
                  className={`font-serif text-lg sm:text-xl lg:text-2xl ${
                    o ? 'text-deep font-semibold' : light ? 'text-rich' : 'text-ivory'
                  }`}
                >
                  {f.q}
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center border border-gold/60 text-mgold transition-all duration-300 ${
                    o ? 'rotate-180 bg-gold/15' : ''
                  }`}
                >
                  <Icon name={o ? 'minus' : 'plus'} className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={`faq-${i}`}
              role="region"
              className={`grid transition-all duration-500 ease-out ${
                o ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-4xl pb-7 leading-relaxed text-ink/85 text-base sm:text-lg">
                  {f.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Timeline() {
  return (
    <ol className="relative mt-16 lg:mt-24 list-none max-w-5xl mx-auto">
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-[27px] top-0 w-px bg-gradient-to-b from-gold/0 via-gold/60 to-gold/0 md:left-1/2"
      />
      {STEPS.map((s, i) => {
        const left = i % 2 === 0;
        return (
          <li key={s.title} className="relative pb-14 last:pb-0 md:grid md:grid-cols-2 md:gap-24">
            <span className="absolute left-0 top-0 z-10 flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-rich font-serif text-lg text-champ shadow-[0_0_30px_rgba(197,203,211,0.25)] md:left-1/2 md:-translate-x-1/2">
              0{i + 1}
            </span>
            <Reveal className={`pl-20 md:pl-0 ${left ? 'md:text-right' : 'md:col-start-2'}`}>
              <h3 className="font-serif text-2xl lg:text-3xl text-ivory">{s.title}</h3>
              <p className={`mt-3 max-w-md leading-relaxed text-ivory/70 text-base sm:text-lg ${left ? 'md:ml-auto' : ''}`}>
                {s.text}
              </p>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}

export function FlowGraphic({ kind }: { kind: 0 | 1 | 2 }) {
  const c = 'stroke-gold';
  return (
    <svg viewBox="0 0 320 140" fill="none" className="h-32 w-full max-w-xs" aria-hidden="true">
      <circle cx="160" cy="70" r="66" className="stroke-gold/20" />
      <circle cx="160" cy="70" r="46" className="stroke-gold/15" />
      {kind === 0 && (
        <>
          <path d="M10 110C80 110 90 40 160 40s90 70 150 70" className={c} strokeWidth="1.3" />
          <circle cx="10" cy="110" r="4" className="fill-champ" />
          <circle cx="160" cy="40" r="4" className="fill-champ" />
          <circle cx="310" cy="110" r="4" className="fill-champ" />
        </>
      )}
      {kind === 1 && (
        <>
          <path d="M20 120h280" className="stroke-gold/40" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={40 + i * 55}
              y={110 - (i + 1) * 18}
              width="22"
              height={(i + 1) * 18}
              className="stroke-gold"
              fill="rgba(197,203,211,0.15)"
            />
          ))}
        </>
      )}
      {kind === 2 && (
        <>
          <path d="M10 25C90 25 100 70 160 70M10 115C90 115 100 70 160 70M160 70h150" className={c} strokeWidth="1.3" />
          <circle cx="10" cy="25" r="4" className="fill-champ" />
          <circle cx="10" cy="115" r="4" className="fill-champ" />
          <circle cx="160" cy="70" r="5" className="fill-champ" />
          <path d="m300 63 10 7-10 7" className={c} />
        </>
      )}
    </svg>
  );
}

export function FundingStages() {
  const items = [
    {
      t: 'Immediate Liquidity',
      d: 'Facilitating capital arrangements for businesses facing immediate cash-flow gaps and short-term liquidity requirements.',
    },
    {
      t: 'Business Expansion',
      d: 'Supporting funding requirements associated with business expansion, operational growth and time-sensitive opportunities.',
    },
    {
      t: 'Debt Restructuring',
      d: 'Exploring structured debt arrangements aligned with business requirements and repayment capacity.',
    },
  ];
  return (
    <Section bg="bg-rich">
      <Rings className="-left-60 top-0 w-[700px]" opacity={0.12} />
      <SectionHead eyebrow="Business Funding Requirements" title="Capital for Every Stage of Business." />
      <div className="mt-14 grid gap-px bg-gold/25 lg:mt-20 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.t} delay={i * 120} className="relative bg-rich p-8 sm:p-10 lg:p-12">
            <p className="text-gold-gradient font-serif text-6xl lg:text-7xl">0{i + 1}</p>
            <h3 className="mt-6 font-serif text-2xl text-ivory sm:text-3xl lg:text-4xl">{it.t}</h3>
            <p className="mt-4 leading-relaxed text-ivory/70 text-base sm:text-lg">{it.d}</p>
            <div className="mt-8">
              <FlowGraphic kind={i as 0 | 1 | 2} />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function ServiceCard({ s, i }: { s: ServiceItem; i: number }) {
  const { openModal } = useModal();
  const [busy, setBusy] = useState(false);
  const inlineHtml = useMemo(
    () => (typeof window !== 'undefined' ? NakadhLoader.markup('nk-sm') : ''),
    []
  );
  const handleEnquire = () => {
    if (busy) return;
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      openModal();
    }, 1200);
  };
  return (
    <Reveal delay={i * 120} className="h-full">
      <article
        id={s.slug}
        className="group relative flex h-full flex-col overflow-hidden border border-gold/35 bg-deep p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-champ/70 hover:shadow-[0_30px_60px_rgba(0,0,0,0.5)] sm:p-10 lg:p-12 scroll-mt-28"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/img/${s.img}.jpg`}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.07] transition-opacity duration-700 group-hover:opacity-[0.16]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep/40 to-deep" />
        <div className="relative flex flex-1 flex-col">
          <div className="flex items-start justify-between">
            <span className="flex h-14 w-14 items-center justify-center border border-gold/50 text-champ">
              <Icon name={s.icon} className="h-7 w-7" />
            </span>
            <span className="font-serif text-4xl lg:text-5xl text-gold/30">0{i + 1}</span>
          </div>
          <h3 className="mt-8 font-serif text-3xl lg:text-4xl text-ivory">{s.title}</h3>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-ivory/70">{s.short}</p>
          <ul className="mt-6 space-y-2.5 border-t border-gold/20 pt-6 list-none">
            {s.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm sm:text-[15px] text-ivory/85">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-8 border-t border-gold/20 flex flex-col gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={handleEnquire}
              className="inline-flex items-center justify-between w-full border border-gold/40 bg-gold/10 px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-champ hover:bg-gold/20 hover:text-white transition-all cursor-pointer disabled:opacity-70"
            >
              <span className="inline-flex items-center">
                {busy && (
                  <span
                    className="nk-inline"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: inlineHtml }}
                  />
                )}
                Enquire for {s.title}
              </span>
              {!busy && <Icon name="arrow" className="h-3.5 w-3.5" />}
            </button>
            <Link
              href={`/services#${s.slug}`}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-ivory/60 hover:text-champ transition-colors pt-1"
            >
              <span>Full Details & Criteria</span>
              <Icon name="arrow" className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function FaqTabs() {
  const [cat, setCat] = useState<string>('All');

  const filtered = useMemo(() => {
    if (cat === 'All') return FAQS;
    return FAQS.filter((f) => f.cat === cat);
  }, [cat]);

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="FAQ categories">
        {['All', ...FAQ_CATS].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`border px-4 py-2 text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] transition-all cursor-pointer ${
              cat === c
                ? 'border-rich bg-rich text-ivory shadow-sm'
                : 'border-rich/25 text-rich hover:border-rich/60 hover:bg-rich/5'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <Accordion items={filtered} />
    </div>
  );
}
