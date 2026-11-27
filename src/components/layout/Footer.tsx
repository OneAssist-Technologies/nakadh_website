'use client';

import React from 'react';
import Link from 'next/link';
import { Icon, Rings, Glow } from '@/components/ui';
import { CONTACT, SERVICES } from '@/data/content';

const FOOT = {
  Company: [
    ['Home', '/#top'],
    ['About Us', '/about'],
    ['Why Nakadh', '/#why-nakadh'],
    ['Industries We Serve', '/#industries'],
  ],
  'Our Services': SERVICES.map((s) => [s.title, `/services#${s.slug}`]),
  Resources: [
    ['FAQs', '/#faqs'],
    ['Contact Us', '/#contact'],
    ['Privacy Policy', '/privacy-policy/'],
    ['Terms and Conditions', '/terms/'],
    ['Disclaimer', '/disclaimer/'],
  ],
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/30 bg-forest text-ivory/80">
      <Rings className="-left-48 -top-40 w-[640px]" opacity={0.12} count={6} />
      <Glow className="-bottom-60 right-0 h-[600px] w-[600px]" />
      <div className="relative mx-auto max-w-[1600px] 2xl:max-w-[1760px] w-full px-6 sm:px-10 lg:px-16 2xl:px-24 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="relative mb-7 h-32 w-32">
              <span className="absolute inset-0 rounded-full border border-gold/60" />
              <span className="absolute -inset-2.5 rounded-full border border-gold/25" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/logo.png"
                alt="Nakadh circular logo"
                width={114}
                height={114}
                style={{ width: 'calc(100% - 14px)', height: 'calc(100% - 14px)', objectFit: 'contain' }}
                className="absolute inset-[7px]"
              />
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed">
              Arranging bridge funds, working capital, and structured debt for businesses that need capital when it matters most.
            </p>
            <div className="mt-7 flex gap-3">
              {[
                ['linkedin', 'LinkedIn'],
                ['instagram', 'Instagram'],
                ['xsoc', 'X (Twitter)'],
              ].map(([i, l]) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label={`${l} (link to be added)`}
                  className="flex h-10 w-10 items-center justify-center border border-gold/35 text-champ transition-colors hover:border-champ hover:bg-gold/15"
                >
                  <Icon name={i} className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {Object.entries(FOOT).map(([h, links]) => (
              <div key={h}>
                <h2 className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-champ">
                  {h}
                </h2>
                <ul className="space-y-3 text-sm list-none">
                  {links.map(([l, to]) => (
                    <li key={l}>
                      <Link href={to} className="transition-colors hover:text-champ">
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-champ">
                Contact
              </h2>
              <ul className="space-y-4 text-sm list-none">
                <li className="flex gap-3">
                  <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{CONTACT.email}</span>
                </li>
                <li className="flex gap-3">
                  <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{CONTACT.phone}</span>
                </li>
                <li className="flex gap-3">
                  <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{CONTACT.address}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-14 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
        <div className="mt-6 flex flex-col gap-3 text-xs text-ivory/60 sm:flex-row sm:justify-between">
          <p>Copyright © 2026 Nakadh. All Rights Reserved.</p>
          <p>Nakadh is a capital facilitation platform. It is not a bank or direct lender.</p>
        </div>
      </div>
    </footer>
  );
}
