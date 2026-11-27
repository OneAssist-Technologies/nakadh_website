'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Button, Icon, Rings } from '@/components/ui';
import { SERVICES } from '@/data/content';
import { useModal } from '@/components/context/ModalContext';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/' || pathname === '';
  const { openModal } = useModal();
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [dd, setDd] = useState(false);
  const [mSvc, setMSvc] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [logoFlipping, setLogoFlipping] = useState(false);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (logoFlipping) return;
    setLogoFlipping(true);
    setTimeout(() => {
      setLogoFlipping(false);
      if (isHome) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        router.push('/#top');
      }
    }, 850);
  };

  const NAV = [
    { to: isHome ? '#top' : '/#top', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/services', label: 'Services', children: true },
    { to: isHome ? '#why-nakadh' : '/#why-nakadh', label: 'Why Nakadh' },
    { to: isHome ? '#industries' : '/#industries', label: 'Industries We Serve' },
    { to: isHome ? '#faqs' : '/#faqs', label: 'FAQs' },
    { to: isHome ? '#contact' : '/#contact', label: 'Contact Us' },
  ];

  useEffect(() => {
    if (!isHome) return;

    const onScroll = () => {
      setSolid(window.scrollY > 24);

      const sections = ['top', 'services', 'why-nakadh', 'industries', 'faqs', 'contact'];
      const scrollPos = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    if (!isHome) {
      setSolid(true);
    }
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
  }, [menu]);

  const isActive = (itemTo: string) => {
    if (itemTo === '/about') {
      return pathname?.startsWith('/about');
    }
    if (itemTo === '/services') {
      return pathname?.startsWith('/services');
    }
    if (!isHome) return false;
    return itemTo.endsWith('#' + activeSection);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid || menu
          ? 'border-b border-gold/25 bg-rich/95 shadow-[0_10px_40px_rgba(0,0,0,0.3)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[80px] lg:h-[86px] max-w-[1600px] 2xl:max-w-[1760px] 3xl:max-w-[1920px] w-full items-center justify-between px-6 sm:px-10 lg:px-16 2xl:px-24"
      >
        <Link
          href="/#top"
          aria-label="Nakadh home"
          onClick={handleLogoClick}
          className={`logo-coin-link flex items-center ${logoFlipping ? 'is-flipping' : ''}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/logo.png"
            alt="Nakadh"
            width={56}
            height={56}
            style={{ width: 'auto', height: '100%', maxWidth: '56px', maxHeight: '56px', objectFit: 'contain' }}
            className="brand-logo-img h-12 w-12 lg:h-14 lg:w-14"
          />
        </Link>
        <ul className="hidden items-center gap-7 xl:gap-9 2xl:gap-11 lg:flex list-none">
          {NAV.map((n) => (
            <li
              key={n.to}
              className="relative"
              onMouseEnter={() => n.children && setDd(true)}
              onMouseLeave={() => n.children && setDd(false)}
            >
              <div className="flex items-center">
                <Link
                  href={n.to}
                  onClick={() => setDd(false)}
                  aria-current={isActive(n.to) ? 'page' : undefined}
                  className={`group relative block py-2 text-[13px] xl:text-[14px] tracking-[0.04em] transition-colors ${
                    isActive(n.to) ? 'text-champ' : 'text-ivory/85 hover:text-champ'
                  }`}
                >
                  {n.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-champ transition-transform duration-300 ${
                      isActive(n.to) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
                {n.children && (
                  <button
                    type="button"
                    aria-label="Toggle services menu"
                    aria-expanded={dd}
                    onClick={() => setDd(!dd)}
                    className="ml-1 p-1 text-ivory/70 hover:text-champ cursor-pointer"
                  >
                    <Icon
                      name="chevron"
                      className={`h-3.5 w-3.5 transition-transform ${dd ? 'rotate-180' : ''}`}
                    />
                  </button>
                )}
              </div>
              {n.children && dd && (
                <div
                  className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3"
                  style={{ animation: 'fade-in .2s' }}
                >
                  <ul className="border border-gold/30 bg-forest/98 py-2 shadow-2xl backdrop-blur list-none">
                    <li>
                      <Link
                        href="/services"
                        onClick={() => setDd(false)}
                        className="flex items-center gap-3 px-5 py-3 text-xs uppercase tracking-wider font-semibold text-champ border-b border-gold/20 hover:bg-gold/10"
                      >
                        All Services Overview →
                      </Link>
                    </li>
                    {SERVICES.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services#${s.slug}`}
                          onClick={() => setDd(false)}
                          className="flex items-center gap-3 px-5 py-3 text-sm text-ivory/85 transition-colors hover:bg-gold/10 hover:text-champ"
                        >
                          <Icon name={s.icon} className="h-4 w-4 text-gold" /> {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Button
            modal
            variant="gold"
            arrow={false}
            className="hidden !min-h-10 !px-6 !py-2.5 sm:inline-flex"
          >
            Get in Touch
          </Button>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center text-ivory lg:hidden cursor-pointer"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            <Icon name={menu ? 'x' : 'menu'} className="h-7 w-7" />
          </button>
        </div>
      </nav>
      <div
        className={`fixed inset-x-0 top-[76px] bottom-0 overflow-y-auto bg-rich transition-all duration-500 lg:hidden ${
          menu ? 'visible opacity-100' : 'invisible -translate-y-3 opacity-0'
        }`}
      >
        <Rings className="-right-40 top-10 w-[420px]" opacity={0.2} />
        <ul className="relative px-6 py-6 list-none">
          {NAV.map((n) => (
            <li key={n.to} className="border-b border-gold/15">
              <div className="flex items-center justify-between">
                <Link
                  href={n.to}
                  onClick={() => setMenu(false)}
                  className={`block flex-1 py-4 font-serif text-2xl ${
                    isActive(n.to) ? 'text-champ' : 'text-ivory'
                  }`}
                >
                  {n.label}
                </Link>
                {n.children && (
                  <button
                    type="button"
                    aria-label="Toggle services"
                    aria-expanded={mSvc}
                    onClick={() => setMSvc(!mSvc)}
                    className="p-3 text-champ"
                  >
                    <Icon
                      name="chevron"
                      className={`transition-transform ${mSvc ? 'rotate-180' : ''}`}
                    />
                  </button>
                )}
              </div>
              {n.children && mSvc && (
                <ul className="pb-3 pl-4 list-none">
                  <li>
                    <Link
                      href="/services"
                      onClick={() => setMenu(false)}
                      className="block py-2 text-xs uppercase tracking-wider text-champ font-medium"
                    >
                      All Services Detailed Page →
                    </Link>
                  </li>
                  {SERVICES.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services#${s.slug}`}
                        onClick={() => setMenu(false)}
                        className="block py-2.5 text-ivory/75 hover:text-champ"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="relative px-6 pb-10">
          <Button
            modal
            className="w-full"
            onClick={() => {
              setMenu(false);
              openModal();
            }}
          >
            Get in Touch
          </Button>
        </div>
      </div>
    </header>
  );
}
