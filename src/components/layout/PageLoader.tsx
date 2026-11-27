'use client';

import { useEffect, useRef, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { NakadhLoader } from '@/lib/nakadh-loader';

/**
 * Nakadh Loader Integration for Next.js App Router
 *
 * Features:
 *  1. Hides the SSR pre-splash cover once the animated splash is mounted
 *  2. Splash screen on every page load / refresh
 *  3. Page transition loader: shows the ₹ page loader first, then navigates to the target page
 *  4. Top progress bar during transitions
 */
export default function PageLoader() {
  const pathname = usePathname();
  const router = useRouter();
  const prevPath = useRef(pathname);
  const initialized = useRef(false);
  const navTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ─── 1. Splash & reset scroll to top on first mount / refresh ───
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

    const splashPromise = NakadhLoader.splash.init(
      Promise.all([
        document.fonts?.ready,
        new Promise<void>((r) =>
          document.readyState === 'complete'
            ? r()
            : window.addEventListener('load', () => r(), { once: true })
        ),
      ])
    );

    // Wait two frames so the animated splash (z-index 10000) is painted on top
    // before hiding the SSR pre-splash cover underneath
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const cover = document.getElementById('nk-ssr-cover');
        if (cover) cover.style.display = 'none';
      });
    });

    void splashPromise;
  }, []);

  // ─── 2. Hide page loader when pathname changes (navigation complete) ───
  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      NakadhLoader.page.hide(true);
    }
  }, [pathname]);

  // ─── 3. Intercept internal cross-page link clicks: load first, then navigate ───
  const handleClick = useCallback(
    (e: MouseEvent) => {
      // Ignore modified clicks (new tab, context menu, etc.)
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const link = (e.target as Element).closest?.('a');
      if (!link) return;

      const href = link.getAttribute('href');
      if (!href) return;

      // Skip: anchor-only links (#section), external links, mailto, tel, downloads
      if (
        href.startsWith('#') ||
        href.startsWith('http') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        link.hasAttribute('download') ||
        link.target === '_blank'
      ) {
        return;
      }

      const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
      const linkPath = href.split('#')[0].split('?')[0].replace(/\/$/, '') || '/';

      // Only intercept cross-page navigations
      if (linkPath !== currentPath && linkPath !== '') {
        e.preventDefault();
        if (navTimer.current) clearTimeout(navTimer.current);

        NakadhLoader.page.show('Loading...', true);

        const reduce =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        navTimer.current = setTimeout(() => {
          router.push(href);
        }, reduce ? 10 : 420);
      }
    },
    [router]
  );

  useEffect(() => {
    document.addEventListener('click', handleClick, true);
    return () => {
      document.removeEventListener('click', handleClick, true);
      if (navTimer.current) clearTimeout(navTimer.current);
    };
  }, [handleClick]);

  return <div id="nk-root" className="nk-root" />;
}
