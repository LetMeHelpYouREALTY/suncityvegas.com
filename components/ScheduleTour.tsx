'use client';

import { useEffect, useCallback, useRef } from 'react';
import { Calendar } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { calendlyUrlFor, isSellerCalendlyPath } from '@/lib/calendly';
import { Button } from './ui/button';

type ScheduleTourProps = {
  inline?: boolean;
  variant?: 'default' | 'accent' | 'outline';
  size?: 'sm' | 'default' | 'lg';
  className?: string;
  /** Override button label; defaults by page intent (tour vs seller consult). */
  label?: string;
  /** UTM medium for Calendly → FUB attribution (default: button | inline). */
  medium?: string;
};

const CALENDLY_SCRIPT = 'https://assets.calendly.com/assets/external/widget.js';

type CalendlyApi = {
  initPopupWidget: (o: { url: string }) => void;
  initInlineWidget?: (o: { url: string; parentElement: HTMLElement }) => void;
};

type CalendlyWindow = Window & {
  Calendly?: CalendlyApi;
};

function loadCalendlyScript(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') {
      resolve();
      return;
    }
    const win = window as CalendlyWindow;
    if (win.Calendly) {
      resolve();
      return;
    }
    const existing = document.querySelector(
      `script[src="${CALENDLY_SCRIPT}"]`
    ) as HTMLScriptElement | null;
    if (existing) {
      if (win.Calendly) resolve();
      else existing.addEventListener('load', () => resolve(), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = CALENDLY_SCRIPT;
    script.async = true;
    script.onload = () => resolve();
    document.body.appendChild(script);
  });
}

export default function ScheduleTour({
  inline = false,
  variant = 'accent',
  size = 'lg',
  className = '',
  label,
  medium,
}: ScheduleTourProps) {
  const pathname = usePathname() || '/';
  const calendlyUrl = calendlyUrlFor(
    pathname,
    medium ?? (inline ? 'inline' : 'button')
  );
  const inlineRef = useRef<HTMLDivElement>(null);
  const buttonLabel =
    label ??
    (isSellerCalendlyPath(pathname) ? 'Schedule a Consult' : 'Schedule a Tour');

  // Inline embed: load script + call initInlineWidget (needed on client navigations
  // when Calendly is already on window and will not re-scan the DOM).
  useEffect(() => {
    if (!inline) return;
    let cancelled = false;

    const initInline = () => {
      if (cancelled || !inlineRef.current) return;
      if (inlineRef.current.querySelector('iframe')) return;
      const win = window as CalendlyWindow;
      if (win.Calendly?.initInlineWidget) {
        win.Calendly.initInlineWidget({
          url: calendlyUrl,
          parentElement: inlineRef.current,
        });
      }
    };

    void loadCalendlyScript().then(() => {
      if (cancelled) return;
      // Small delay so Calendly finishes attaching after script load
      window.setTimeout(initInline, 100);
    });

    return () => {
      cancelled = true;
    };
  }, [inline, calendlyUrl]);

  const handleScheduleClick = useCallback(async () => {
    await loadCalendlyScript();
    const win = window as CalendlyWindow;
    if (win.Calendly) {
      win.Calendly.initPopupWidget({ url: calendlyUrl });
      return;
    }
    window.open(calendlyUrl, '_blank', 'noopener,noreferrer');
  }, [calendlyUrl]);

  if (inline) {
    return (
      <div className="w-full">
        {/* Calendly requires inline styles for proper widget rendering */}
        {/* eslint-disable-next-line react/forbid-dom-props */}
        <div
          ref={inlineRef}
          className="calendly-inline-widget rounded-lg overflow-hidden"
          data-url={calendlyUrl}
          style={{ minWidth: '320px', height: '700px' }}
        />
      </div>
    );
  }

  return (
    <Button
      onClick={handleScheduleClick}
      variant={variant}
      size={size}
      className={`${className} flex items-center gap-2 min-h-[48px] px-6`}
    >
      <Calendar className="w-5 h-5" aria-hidden />
      {buttonLabel}
    </Button>
  );
}
