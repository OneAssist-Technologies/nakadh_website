'use client';

import React, { useEffect, useRef, useState } from 'react';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { Icon } from '@/components/ui';
import { useModal } from '@/components/context/ModalContext';

export default function EnquiryModal() {
  const { isOpen, closeModal } = useModal();
  const [mounted, setMounted] = useState(isOpen);
  const [closing, setClosing] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const prev = useRef<Element | null>(null);

  useEffect(() => {
    if (isOpen) {
      prev.current = document.activeElement;
      setMounted(true);
      setClosing(false);
      document.body.style.overflow = 'hidden';
      setTimeout(() => ref.current?.querySelector<HTMLElement>('input')?.focus(), 60);
    } else if (mounted) {
      setClosing(true);
      const t = setTimeout(() => {
        setMounted(false);
        setClosing(false);
        document.body.style.overflow = '';
        (prev.current as HTMLElement | null)?.focus?.();
      }, 250);
      return () => clearTimeout(t);
    }
  }, [isOpen, mounted]);

  useEffect(() => {
    if (!isOpen) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>(
          'button, input, select, textarea, a[href]'
        );
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [isOpen, closeModal]);

  if (!mounted) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
      style={{
        animation: `${closing ? 'fade-in .25s reverse forwards' : 'fade-in .25s'}`,
      }}
    >
      <div
        className="absolute inset-0 bg-forest/80 backdrop-blur-sm"
        onClick={closeModal}
        aria-hidden="true"
      />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enq-title"
        className="relative max-h-[94vh] w-full max-w-xl overflow-y-auto bg-cream shadow-2xl sm:max-h-[90vh]"
        style={{
          animation: closing
            ? 'modal-in .25s reverse forwards'
            : 'modal-in .4s cubic-bezier(.2,.7,.2,1)',
        }}
      >
        <div
          className="pointer-events-none absolute inset-2 border border-gold/50"
          aria-hidden="true"
        />
        <div className="relative px-6 pb-8 pt-10 sm:px-12 sm:pb-12 sm:pt-12">
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close enquiry form"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center text-rich transition-colors hover:text-mgold"
          >
            <Icon name="x" />
          </button>
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.3em] text-mgold">
            Get in Touch
          </p>
          <h2 id="enq-title" className="font-serif text-3xl text-rich sm:text-4xl">
            Grow with Nakadh.
          </h2>
          <p className="mb-8 mt-3 text-[15px] leading-relaxed text-ink/80">
            Tell us about your capital requirements and our team will get in touch.
          </p>
          <EnquiryForm onDone={closeModal} />
          <button
            type="button"
            onClick={closeModal}
            className="mt-6 text-[12px] font-medium uppercase tracking-[0.18em] text-sage hover:text-rich"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
