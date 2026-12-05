'use client';

import { useEffect, useCallback } from 'react';
import { Calendar } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { calendlyUrlFor } from '@/lib/calendly';
import { Button } from './ui/button';

type ScheduleTourProps = {
  inline?: boolean;
  variant?: 'default' | 'accent' | 'outline';
  size?: 'sm' | 'default' | 'lg';
  className?: string;
};

const CALENDLY_SCRIPT = 'https://assets.calendly.com/assets/external/widget.js';

type CalendlyWindow = Window & {
  Calendly?: { initPopupWidget: (o: { url: string }) => void };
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
}: ScheduleTourProps) {
  const pathname = usePathname() || '/';
  const calendlyUrl = calendlyUrlFor(pathname, inline ? 'inline' : 'button');

  // Inline embed needs the script on mount; popup buttons load on click only (TBT).
  useEffect(() => {
    if (!inline) return;
    void loadCalendlyScript();
  }, [inline]);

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
      <Calendar className="w-5 h-5" />
      Schedule a Tour
    </Button>
  );
}
