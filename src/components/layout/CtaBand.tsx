import React from 'react';
import { Button, Rings, Glow } from '@/components/ui';

export default function CtaBand({
  title,
  text,
  primary = 'Get in Touch',
  secondary,
}: {
  title: string;
  text?: string;
  primary?: string;
  secondary?: [string, string];
}) {
  return (
    <section className="relative overflow-hidden bg-rich py-24 text-center lg:py-32">
      <Rings
        className="left-1/2 top-1/2 w-[900px] -translate-x-1/2 -translate-y-1/2 sm:w-[1200px] 2xl:w-[1500px]"
        opacity={0.2}
        count={7}
        gap={8}
      />
      <Glow className="left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2" />
      <div className="relative mx-auto max-w-5xl px-6 sm:px-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/logo.png"
          alt=""
          width={64}
          height={64}
          style={{ width: '64px', height: '64px', objectFit: 'contain' }}
          className="mx-auto mb-8 h-16 w-16 opacity-90"
        />
        <h2 className="font-serif text-4xl leading-tight text-ivory sm:text-5xl lg:text-6xl xl:text-7xl">
          {title}
        </h2>
        {text && <p className="mx-auto mt-6 max-w-2xl text-lg text-ivory/75 sm:text-xl">{text}</p>}
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Button modal>{primary}</Button>
          {secondary && (
            <Button to={secondary[1]} variant="outline">
              {secondary[0]}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
