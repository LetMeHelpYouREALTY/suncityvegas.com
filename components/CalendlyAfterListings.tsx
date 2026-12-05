'use client';

import { usePathname } from 'next/navigation';
import { Calendar } from 'lucide-react';
import { calendlyUrlFor } from '@/lib/calendly';

/** Booking strip placed directly after the RealScout listings widget. */
export default function CalendlyAfterListings() {
  const pathname = usePathname() || '/';
  const url = calendlyUrlFor(pathname, 'after-listings');

  const open = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || !window.Calendly) return;
    event.preventDefault();
    window.Calendly.initPopupWidget({ url });
  };

  return (
    <div className="mx-auto my-8 max-w-5xl rounded-lg border border-stone-200 bg-[#F7F6F4] px-6 py-5">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div>
          <p className="text-base text-[#141210]">
            See a home you like? Pick a time to tour it with Dr. Jan Duffy.
          </p>
          <p className="mt-1 text-sm italic text-[#44403C]">
            “She went above and beyond to help us find the perfect property.” — Stephanie O.
          </p>
        </div>
        <a
          href={url}
          onClick={open}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-md bg-[#1C1917] px-6 py-3 text-sm font-semibold text-white hover:bg-black"
        >
          <Calendar className="h-5 w-5" aria-hidden="true" />
          Schedule a tour
        </a>
      </div>
    </div>
  );
}
