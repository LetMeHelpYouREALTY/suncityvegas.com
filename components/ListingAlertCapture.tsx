'use client';

import { useState, type FormEvent } from 'react';
import { Bell, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

const REALSCOUT_ONBOARDING = 'https://drjanduffy.realscout.com/onboarding';

/**
 * Lightweight capture after listings — posts to /api/contact and offers RealScout alerts.
 */
export default function ListingAlertCapture() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message:
            'Listing alerts request — Sun City Summerlin (89134). Source: listings engagement capture.',
        }),
      });
      if (!res.ok) throw new Error('submit failed');
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'done') {
    return (
      <div className="mt-8 rounded-lg border border-[#B8A078]/20 bg-[#F7F6F4] p-6 md:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1C1917]" aria-hidden />
          <div>
            <h3 className="font-playfair text-xl font-bold text-[#1C1917]">You&apos;re on the list</h3>
            <p className="mt-2 text-[#141210]">
              Dr. Jan Duffy will follow up about new Sun City Summerlin homes. For instant MLS alerts,
              finish setup in RealScout.
            </p>
            <a
              href={REALSCOUT_ONBOARDING}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#1C1917] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1C1917]/90"
            >
              Open RealScout alerts
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 rounded-lg border border-[#B8A078]/20 bg-[#F7F6F4] p-6 md:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-md">
          <div className="mb-2 inline-flex items-center gap-2 text-[#1C1917]">
            <Bell className="h-5 w-5" aria-hidden />
            <span className="text-sm font-semibold uppercase tracking-wide">New listing alerts</span>
          </div>
          <h3 className="font-playfair text-xl font-bold text-[#1C1917] md:text-2xl">
            Get Sun City Summerlin matches first
          </h3>
          <p className="mt-2 text-[#141210]">
            Leave your contact and we&apos;ll watch ZIP {siteConfig.zip} for you—or set filters yourself
            in RealScout.
          </p>
        </div>

        <form onSubmit={onSubmit} className="w-full max-w-md space-y-3">
          <label className="block">
            <span className="sr-only">Name</span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="min-h-[44px] w-full rounded-lg border border-[#B8A078]/40 bg-white px-3 py-2 text-[#141210] placeholder:text-[#57534E]"
            />
          </label>
          <label className="block">
            <span className="sr-only">Email</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="min-h-[44px] w-full rounded-lg border border-[#B8A078]/40 bg-white px-3 py-2 text-[#141210] placeholder:text-[#57534E]"
            />
          </label>
          <label className="block">
            <span className="sr-only">Phone</span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone"
              className="min-h-[44px] w-full rounded-lg border border-[#B8A078]/40 bg-white px-3 py-2 text-[#141210] placeholder:text-[#57534E]"
            />
          </label>
          {status === 'error' && (
            <p className="text-sm text-red-700" role="alert">
              Something went wrong. Call {siteConfig.phoneDisplay} or try again.
            </p>
          )}
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-lg bg-[#1C1917] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1C1917]/90 disabled:opacity-60"
            >
              {status === 'loading' ? 'Sending…' : 'Notify me of new homes'}
            </button>
            <a
              href={REALSCOUT_ONBOARDING}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-lg border-2 border-[#1C1917] px-5 py-3 text-sm font-semibold text-[#1C1917] hover:bg-[#1C1917]/5"
            >
              Self-serve alerts
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
