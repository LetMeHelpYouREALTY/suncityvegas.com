'use client';

import { useState, useEffect, useCallback } from 'react';
import { Calendar, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { calendlyUrlFor } from '@/lib/calendly';

type CalendlyButtonProps = {
  url?: string;
  text?: string;
};

const CALENDLY_SCRIPT = 'https://assets.calendly.com/assets/external/widget.js';

/** Pages that already have primary Schedule CTAs — skip the floater. */
const HIDDEN_PATHS = new Set(['/contact', '/schedule', '/signin', '/signup']);

export default function CalendlyButton({
  url: urlProp,
  text = 'Schedule My Tour',
}: CalendlyButtonProps) {
  const pathname = usePathname() || '/';
  const url = urlProp ?? calendlyUrlFor(pathname, 'floating-button');
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const hideOnPage = HIDDEN_PATHS.has(pathname);

  useEffect(() => {
    if (hideOnPage) return;
    const dismissed = localStorage.getItem('calendly-button-dismissed');
    if (dismissed === 'true') {
      setIsDismissed(true);
      return;
    }
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, [hideOnPage]);

  const handleDismiss = () => {
    setIsDismissed(true);
    setIsVisible(false);
    localStorage.setItem('calendly-button-dismissed', 'true');
  };

  const handleClick = useCallback(() => {
    if (typeof window === 'undefined') return;
    const win = window as unknown as {
      Calendly?: { initPopupWidget: (o: { url: string }) => void };
    };
    if (win.Calendly) {
      win.Calendly.initPopupWidget({ url });
      return;
    }
    const existing = document.querySelector(`script[src="${CALENDLY_SCRIPT}"]`);
    if (existing) {
      const check = () => {
        if (win.Calendly) win.Calendly.initPopupWidget({ url });
        else window.open(url, '_blank', 'noopener,noreferrer');
      };
      if (win.Calendly) check();
      else existing.addEventListener('load', check);
      return;
    }
    const script = document.createElement('script');
    script.src = CALENDLY_SCRIPT;
    script.async = true;
    script.onload = () => win.Calendly?.initPopupWidget({ url });
    document.body.appendChild(script);
  }, [url]);

  if (hideOnPage || isDismissed) {
    return null;
  }

  return (
    <div
      className={`fixed z-50 bottom-4 right-4 pb-[env(safe-area-inset-bottom)] transition-all duration-500 ease-out ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <div className="relative">
        <button
          type="button"
          onClick={handleClick}
          className="group flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-primary/90 hover:shadow-xl sm:px-6 sm:py-4 sm:text-base"
          aria-label={text}
        >
          <Calendar className="h-5 w-5 shrink-0" aria-hidden />
          <span>{text}</span>
        </button>

        {/* Hit target sits above the pill so taps don't miss Schedule My Tour */}
        <button
          type="button"
          onClick={handleDismiss}
          className="absolute bottom-full right-0 mb-1 flex min-h-[44px] min-w-[44px] items-center justify-center text-white"
          aria-label="Dismiss schedule button"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-800 shadow-md transition-colors hover:bg-gray-900">
            <X className="h-3.5 w-3.5" aria-hidden />
          </span>
        </button>
      </div>
    </div>
  );
}
