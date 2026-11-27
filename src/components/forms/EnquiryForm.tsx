'use client';

import React, { useId, useMemo, useState, type FormEvent } from 'react';
import { Icon } from '@/components/ui';
import { NakadhLoader } from '@/lib/nakadh-loader';

const SOLUTIONS = ['Banking Solutions', 'Private Financial Services', 'Others'];

type FormData = {
  name: string;
  email: string;
  phone: string;
  solution: string;
  message: string;
};

const EMPTY: FormData = {
  name: '',
  email: '',
  phone: '',
  solution: '',
  message: '',
};

function validate(v: FormData) {
  const e: Partial<Record<keyof FormData, string>> = {};
  if (!v.name.trim()) e.name = 'Please enter the name of the client.';
  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = 'Please enter a valid email address.';
  const digits = v.phone.replace(/[\s-]/g, '');
  if (!digits) e.phone = 'Please enter a contact number.';
  else if (!/^(\+91|91|0)?[6-9]\d{9}$/.test(digits))
    e.phone = 'Enter a valid 10-digit Indian mobile number.';
  if (!v.solution) e.solution = 'Please select a kind of solution.';
  if (!v.message.trim()) e.message = 'Please tell us a little about your requirement.';
  return e;
}

export default function EnquiryForm({
  onDone,
  tone = 'light',
}: {
  onDone?: () => void;
  tone?: 'light' | 'dark';
}) {
  const id = useId();
  const [v, setV] = useState<FormData>(EMPTY);
  const [err, setErr] = useState<ReturnType<typeof validate>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const dark = tone === 'dark';
  const inlineLoaderHtml = useMemo(
    () => (typeof window !== 'undefined' ? NakadhLoader.markup('nk-sm') : ''),
    []
  );

  const set = (k: keyof FormData, val: string) => {
    setV((p) => ({ ...p, [k]: val }));
    if (err[k]) setErr((p) => ({ ...p, [k]: undefined }));
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(v);
    setErr(e);
    if (Object.keys(e).length > 0) return setStatus('error');
    setStatus('loading');
    setTimeout(() => {
      NakadhLoader.fullscreen.show('Submitting your enquiry...');
      setTimeout(() => {
        NakadhLoader.fullscreen.hide();
        setStatus('success');
      }, 1000);
    }, 450);
  };

  if (status === 'success') {
    return (
      <div role="status" className="py-10 text-center">
        <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold text-mgold">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <h3 className="font-serif text-2xl text-rich">Thank you for your enquiry.</h3>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-ink/75">
          Your capital requirement details have been validated. Our team will review your requirement and connect with you shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setV(EMPTY);
            setStatus('idle');
            onDone?.();
          }}
          className="mt-8 text-[13px] font-medium uppercase tracking-[0.14em] text-rich underline decoration-gold underline-offset-8"
        >
          {onDone ? 'Close' : 'Submit another enquiry'}
        </button>
      </div>
    );
  }

  const field =
    'w-full border-0 border-b border-rich/25 bg-transparent px-0 py-3 text-[15px] text-obs placeholder:text-sage/70 transition-colors focus:border-gold focus:outline-none focus:ring-0';
  const label = 'mb-1 block text-[11px] font-medium uppercase tracking-[0.2em] text-rich';
  const E = ({ k }: { k: keyof FormData }) =>
    err[k] ? (
      <p id={`${id}-${k}-e`} className="mt-1.5 text-[13px] text-red-700">
        {err[k]}
      </p>
    ) : null;
  const a = (k: keyof FormData) => ({
    id: `${id}-${k}`,
    'aria-invalid': !!err[k],
    'aria-describedby': err[k] ? `${id}-${k}-e` : undefined,
    disabled: status === 'loading',
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-6" data-tone={dark ? 'dark' : 'light'}>
      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-red-800/30 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0" />
          Please correct the highlighted fields and submit again.
        </div>
      )}
      <div>
        <label htmlFor={`${id}-name`} className={label}>
          Name of the Client <span aria-hidden="true">*</span>
        </label>
        <input
          {...a('name')}
          value={v.name}
          onChange={(e) => set('name', e.target.value)}
          autoComplete="name"
          required
          placeholder="Full name or business name"
          className={field}
        />
        <E k="name" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-email`} className={label}>
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            {...a('email')}
            type="email"
            value={v.email}
            onChange={(e) => set('email', e.target.value)}
            autoComplete="email"
            required
            placeholder="you@company.com"
            className={field}
          />
          <E k="email" />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={label}>
            Contact Number <span aria-hidden="true">*</span>
          </label>
          <input
            {...a('phone')}
            type="tel"
            inputMode="tel"
            value={v.phone}
            onChange={(e) => set('phone', e.target.value)}
            autoComplete="tel"
            required
            placeholder="+91 98765 43210"
            className={field}
          />
          <E k="phone" />
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-solution`} className={label}>
          Kind of Solution <span aria-hidden="true">*</span>
        </label>
        <select
          {...a('solution')}
          value={v.solution}
          onChange={(e) => set('solution', e.target.value)}
          required
          className={`${field} ${v.solution ? '' : 'text-sage/70'}`}
        >
          <option value="">Select a solution</option>
          {SOLUTIONS.map((s) => (
            <option key={s} value={s} className="text-obs">
              {s}
            </option>
          ))}
        </select>
        <E k="solution" />
      </div>
      <div>
        <label htmlFor={`${id}-message`} className={label}>
          Any Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          {...a('message')}
          rows={3}
          value={v.message}
          onChange={(e) => set('message', e.target.value)}
          required
          placeholder="Briefly describe your capital requirement"
          className={`${field} resize-none`}
        />
        <E k="message" />
      </div>
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-[3px] bg-rich px-8 py-3 text-[13px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-forest disabled:opacity-70"
        >
          {status === 'loading' ? (
            <>
              <span
                className="nk-inline"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: inlineLoaderHtml }}
              />
              Processing...
            </>
          ) : (
            <>
              Submit Enquiry{' '}
              <Icon
                name="arrow"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </div>
      <p className="text-xs leading-relaxed text-ink/60">
        Enquiries are not a commitment to fund. Funding is subject to partner assessment, due diligence, eligibility, documentation and approval.
      </p>
    </form>
  );
}
