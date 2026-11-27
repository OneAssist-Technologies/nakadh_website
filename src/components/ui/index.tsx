'use client';

import React, { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useModal } from '@/components/context/ModalContext';
import { NakadhLoader } from '@/lib/nakadh-loader';

const P: Record<string, ReactNode> = {
  bridge: (
    <>
      <path d="M3 18h18M5 18v-5a7 7 0 0 1 14 0v5M12 6v12M8 18v-6M16 18v-6" />
    </>
  ),
  cycle: (
    <>
      <path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3" />
      <path d="M18 3v4h-4M6 21v-4h4" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5M3 17.5l9 5 9-5" opacity=".7" />
    </>
  ),
  speed: (
    <>
      <path d="M4 16a8 8 0 1 1 16 0" />
      <path d="m12 16 4-5M4 16h2M18 16h2M12 8v1.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  network: (
    <>
      <circle cx="12" cy="5" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="m11 7-5 9M13 7l5 9M7 18h10" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="5" r="2" />
      <circle cx="18" cy="19" r="2" />
      <path d="M8 5h6a3.5 3.5 0 0 1 0 7h-4a3.5 3.5 0 0 0 0 7h6" />
    </>
  ),
  access: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8M12 8l4 4-4 4" />
    </>
  ),
  structure: (
    <>
      <rect x="4" y="4" width="7" height="7" />
      <rect x="13" y="13" width="7" height="7" />
      <path d="M11 7.5h4a2 2 0 0 1 2 2V13M7.5 11v4a2 2 0 0 0 2 2H13" />
    </>
  ),
  handshake: (
    <>
      <circle cx="8" cy="12" r="5" />
      <circle cx="16" cy="12" r="5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1Z" />,
  pin: (
    <>
      <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  x: <path d="m6 6 12 12M18 6 6 18" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  up: <path d="m6 15 6-6 6 6" />,
  linkedin: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 11v5M8 8v.01M12 16v-5m0 2a2.5 2.5 0 0 1 5 0v3" />
    </>
  ),
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M16.8 7.2v.01" />
    </>
  ),
  xsoc: <path d="m5 5 14 14M19 5 5 19" />,
  alert: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.5v.01" />
    </>
  ),
  spinner: (
    <>
      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
      <path d="M12 2a10 10 0 0 1 10 10" strokeOpacity="0.9" />
    </>
  ),
};

export function Icon({
  name,
  className = 'h-6 w-6',
  stroke = 1.4,
}: {
  name: string;
  className?: string;
  stroke?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {P[name] || P.arrow}
    </svg>
  );
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  from = 'up',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: 'up' | 'left' | 'right';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const baseCls =
    from === 'left' ? 'reveal-left' : from === 'right' ? 'reveal-right' : 'reveal';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${baseCls} ${on ? 'in' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

/** Concentric circular outline decoration in silver/blue theme. */
export function Rings({
  className = '',
  count = 5,
  opacity = 0.18,
  gap = 12,
}: {
  className?: string;
  count?: number;
  opacity?: number;
  gap?: number;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute aspect-square ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full border border-gold"
          style={{
            inset: `${i * gap}%`,
            opacity: opacity * (1 - i * 0.14),
          }}
        />
      ))}
    </div>
  );
}

export function Glow({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full ${className}`}
      style={{
        background:
          'radial-gradient(circle, rgba(197,203,211,0.18) 0%, rgba(197,203,211,0) 68%)',
      }}
    />
  );
}

type BtnProps = {
  children: ReactNode;
  to?: string;
  variant?: 'gold' | 'outline' | 'dark' | 'outlineDark';
  modal?: boolean;
  noLoader?: boolean;
  className?: string;
  arrow?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
};

const VAR = {
  gold: 'bg-gold-gradient text-forest font-semibold hover:brightness-110 border border-transparent shadow-[0_4px_18px_rgba(197,203,211,0.2)]',
  outline: 'border border-gold/60 text-champ hover:bg-gold/15 hover:border-champ',
  dark: 'bg-rich text-ivory hover:bg-forest border border-rich/80 shadow-[0_4px_16px_rgba(6,23,45,0.25)]',
  outlineDark: 'border border-rich/40 text-rich hover:bg-rich hover:text-ivory',
};

export function Button({
  children,
  to,
  variant = 'gold',
  modal,
  noLoader = false,
  className = '',
  arrow = true,
  type = 'button',
  disabled,
  onClick,
}: BtnProps) {
  const router = useRouter();
  const { openModal } = useModal();
  const [busy, setBusy] = useState(false);
  const darkTone = variant === 'gold';
  const inlineHtml = useMemo(
    () => (typeof window !== 'undefined' ? NakadhLoader.markup('nk-sm', false, darkTone) : ''),
    [darkTone]
  );

  const cls = `group inline-flex min-h-12 items-center justify-center gap-3 rounded-[3px] px-7 py-3 text-[13px] font-medium uppercase tracking-[0.14em] transition-all duration-300 disabled:opacity-75 cursor-pointer ${VAR[variant]} ${className}`;
  const inner = (
    <>
      {busy && (
        <span
          className="nk-inline"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: inlineHtml }}
        />
      )}
      <span>{children}</span>
      {!busy && arrow && (
        <Icon
          name="arrow"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  const BUTTON_LOADER_MS = 1200;

  if (noLoader && to && !modal) {
    return (
      <Link href={to} className={cls}>
        {inner}
      </Link>
    );
  }

  const handlePress = () => {
    if (busy || disabled) return;
    if (noLoader) {
      if (modal) {
        openModal();
      } else if (to) {
        router.push(to);
      } else {
        onClick?.();
      }
      return;
    }
    if (modal) {
      setBusy(true);
      setTimeout(() => {
        setBusy(false);
        openModal();
      }, BUTTON_LOADER_MS);
      return;
    }
    if (to) {
      setBusy(true);
      setTimeout(() => {
        setBusy(false);
        if (to.startsWith('#')) {
          const el = document.getElementById(to.slice(1));
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.location.hash = to;
          }
        } else {
          router.push(to);
        }
      }, BUTTON_LOADER_MS);
      return;
    }
    onClick?.();
  };

  return (
    <button
      type={type}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      onClick={handlePress}
      className={cls}
    >
      {inner}
    </button>
  );
}

export function Eyebrow({
  children,
  light = false,
  center = false,
}: {
  children: ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <p
      className={`mb-5 flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.3em] ${
        light ? 'text-champ' : 'text-mgold'
      } ${center ? 'justify-center' : ''}`}
    >
      <span className="h-px w-10 bg-current opacity-70" />
      <span>{children}</span>
      {center && <span className="h-px w-10 bg-current opacity-70" />}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  dark = true,
  center = false,
  as: H = 'h2',
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  dark?: boolean;
  center?: boolean;
  as?: 'h1' | 'h2';
}) {
  return (
    <div className={`max-w-4xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <Eyebrow light={dark} center={center}>
          {eyebrow}
        </Eyebrow>
      )}
      <H
        className={`font-serif text-[2.1rem] leading-[1.15] sm:text-4xl lg:text-5xl xl:text-[3.2rem] ${
          dark ? 'text-ivory' : 'text-rich'
        }`}
      >
        {title}
      </H>
      {sub && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg lg:text-xl ${
            dark ? 'text-ivory/70' : 'text-ink/80'
          }`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

export function Section({
  children,
  bg,
  className = '',
  id,
}: {
  children: ReactNode;
  bg: string;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden py-20 sm:py-24 lg:py-32 ${bg} ${className}`}
    >
      <div className="relative mx-auto max-w-[1600px] 2xl:max-w-[1760px] w-full px-6 sm:px-10 lg:px-16 2xl:px-24">
        {children}
      </div>
    </section>
  );
}

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  // Parse prefix (e.g. "₹"), target number (e.g. 5000 or 1650), suffix (e.g. " Cr+" or "+")
  const { prefix, target, suffix } = useMemo(() => {
    const m = value.match(/^(\D*)([\d,]+)(.*)$/);
    if (!m) return { prefix: '', target: 0, suffix: value };
    return {
      prefix: m[1] || '',
      target: parseInt(m[2].replace(/,/g, ''), 10) || 0,
      suffix: m[3] || '',
    };
  }, [value]);

  const [currentVal, setCurrentVal] = useState<number>(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (hasAnimated.current || target === 0) {
      setCurrentVal(target);
      setDone(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      hasAnimated.current = true;
      setCurrentVal(target);
      setDone(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          io.disconnect();

          const duration = 1500;
          const start = performance.now();

          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            // Ease-out cubic: decelerate smoothly into place
            const ease = 1 - Math.pow(1 - p, 3);
            const next = Math.round(target * ease);
            setCurrentVal(next);

            if (p < 1) {
              requestAnimationFrame(tick);
            } else {
              setCurrentVal(target);
              setDone(true);
            }
          };

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.15 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <span
      ref={ref}
      className="whitespace-nowrap inline-flex items-baseline justify-center tracking-normal font-serif"
    >
      <span>{prefix}</span>
      <span>{done ? target.toLocaleString('en-IN') : currentVal.toLocaleString('en-IN')}</span>
      <span>{suffix}</span>
    </span>
  );
}

export function Photo({
  name,
  alt,
  className = '',
  ratio = 'aspect-[4/5]',
}: {
  name: string;
  alt: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${ratio} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/img/${name}.jpg`}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
    </div>
  );
}

/** Framed photo with offset silver outline. */
export function FramedPhoto({
  name,
  alt,
  ratio = 'aspect-[4/5]',
  flip = false,
}: {
  name: string;
  alt: string;
  ratio?: string;
  flip?: boolean;
}) {
  return (
    <div className="relative">
      <div
        className={`absolute -bottom-4 ${
          flip ? '-left-4' : '-right-4'
        } top-4 ${flip ? 'right-4' : 'left-4'} border border-gold/60`}
        aria-hidden="true"
      />
      <Photo name={name} alt={alt} ratio={ratio} className="relative" />
    </div>
  );
}

export function Emblem({
  className = 'w-[min(80vw,420px)] lg:w-[460px] xl:w-[520px] 2xl:w-[580px]',
  animate = true,
}: {
  className?: string;
  animate?: boolean;
}) {
  return (
    <div className={`relative aspect-square ${className}`}>
      <Glow className="-inset-[25%]" />
      {animate && (
        <svg
          viewBox="0 0 600 600"
          fill="none"
          aria-hidden="true"
          className="emblem-waves pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          {[0, -3, -6, -9].map((begin) => (
            <circle
              key={begin}
              cx="300"
              cy="300"
              r="180"
              stroke="rgba(232, 235, 239, 0.65)"
              strokeWidth="1.25"
            >
              <animate
                attributeName="r"
                from="180"
                to="340"
                dur="12s"
                begin={`${begin}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.55;0.32;0"
                keyTimes="0;0.55;1"
                dur="12s"
                begin={`${begin}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </svg>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        id={animate ? 'hero-emblem-logo' : undefined}
        src="/img/logo.png"
        alt="Nakadh circular logo"
        width={400}
        height={400}
        style={{ width: '62%', height: '62%', objectFit: 'contain' }}
        className="absolute z-10 inset-[19%] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
      />
    </div>
  );
}
