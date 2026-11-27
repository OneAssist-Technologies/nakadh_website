import React from 'react';
import { Rings, Glow } from '@/components/ui';

export default function PageHero({
  title,
  sub,
  eyebrow,
}: {
  title: string;
  sub?: string;
  eyebrow?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-rich pb-20 pt-36 sm:pb-24 sm:pt-44 lg:pb-28">
      <Rings
        className="-right-40 top-1/2 w-[620px] -translate-y-1/2 lg:-right-20 lg:w-[760px] 2xl:w-[900px]"
        opacity={0.22}
        count={6}
        gap={10}
      />
      <Glow className="-right-20 top-0 h-[600px] w-[600px] 2xl:h-[800px] 2xl:w-[800px]" />
      <div className="relative mx-auto max-w-[1600px] 2xl:max-w-[1760px] w-full px-6 sm:px-10 lg:px-16 2xl:px-24">
        <div className="max-w-4xl 2xl:max-w-5xl">
          {eyebrow && (
            <p className="mb-5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.3em] text-champ">
              {eyebrow}
            </p>
          )}
          <h1 className="font-serif text-[2.25rem] leading-[1.1] text-ivory sm:text-5xl lg:text-6xl xl:text-[3.8rem] 2xl:text-[4.2rem]">
            {title}
          </h1>
          {sub && (
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-ivory/75 sm:text-lg lg:text-xl">
              {sub}
            </p>
          )}
          <div className="mt-8 h-px w-28 bg-gold-gradient" />
        </div>
      </div>
    </section>
  );
}
