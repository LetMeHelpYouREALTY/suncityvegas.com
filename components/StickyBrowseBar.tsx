'use client';

import { useEffect, useState } from 'react';
import { Home } from 'lucide-react';
import { usePathname } from 'next/navigation';
import ScrollToIdButton from '@components/ScrollToIdButton';

/**
 * After the hero, keep a slim path to listings without covering the
 * Schedule My Tour floater (bottom-right).
 */
export default function StickyBrowseBar() {
  const pathname = usePathname() || '/';
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pathname !== '/') return;

    const onScroll = () => {
      const listings = document.getElementById('listings');
      const pastHero = window.scrollY > Math.min(window.innerHeight * 0.55, 420);
      let listingsInView = false;
      if (listings) {
        const rect = listings.getBoundingClientRect();
        listingsInView = rect.top < window.innerHeight * 0.7 && rect.bottom > 120;
      }
      setVisible(pastHero && !listingsInView);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  if (pathname !== '/' || !visible) return null;

  return (
    <div
      className="fixed z-40 bottom-4 left-4 max-w-[min(100%-5.5rem,20rem)] pb-[env(safe-area-inset-bottom)] transition-all duration-300"
      role="complementary"
      aria-label="Browse homes shortcut"
    >
      <ScrollToIdButton
        targetId="listings"
        aria-label="Browse homes in 89134"
        className="flex min-h-[48px] items-center gap-2 rounded-full bg-[#F7F6F4] px-4 py-3 text-sm font-semibold text-[#1C1917] shadow-lg ring-1 ring-[#1C1917]/15 transition hover:bg-white"
      >
        <Home className="h-4 w-4 shrink-0" aria-hidden />
        <span>Browse homes in 89134</span>
      </ScrollToIdButton>
    </div>
  );
}
