'use client';

import type { ReactNode, MouseEvent } from 'react';
import { cn } from '@/lib/utils';

type ScrollToIdButtonProps = {
  targetId: string;
  className?: string;
  children: ReactNode;
  /** Accessible name when children are not plain text */
  'aria-label'?: string;
};

/** Scrolls to an in-page id even when the hash is already set. */
export default function ScrollToIdButton({
  targetId,
  className,
  children,
  'aria-label': ariaLabel,
}: ScrollToIdButtonProps) {
  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Keep URL hash in sync without stacking fragments
    if (window.location.hash !== `#${targetId}`) {
      window.history.replaceState(null, '', `#${targetId}`);
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(className)}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
