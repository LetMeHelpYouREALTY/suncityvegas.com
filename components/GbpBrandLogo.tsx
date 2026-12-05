import Link from 'next/link';
import AgentMark from '@components/AgentMark';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

type GbpBrandLogoProps = {
  /** Visual density for header vs footer */
  variant?: 'nav' | 'footer';
  className?: string;
};

/**
 * Site brand mark aligned to the Google Business Profile:
 * “Sun City Summerlin 55+ Real Estate | Homes by Dr. Jan Duffy”
 * https://share.google/4rJ2ZUQZBJ9KM45Mh
 */
export default function GbpBrandLogo({
  variant = 'nav',
  className,
}: GbpBrandLogoProps) {
  const isFooter = variant === 'footer';

  return (
    <Link
      href="/"
      className={cn(
        'flex min-h-[44px] items-center gap-2 sm:gap-3',
        isFooter ? 'flex-col items-start sm:flex-row sm:items-center' : '',
        className
      )}
      aria-label={siteConfig.siteName}
      title={siteConfig.siteName}
    >
      <AgentMark size={isFooter ? 'footer' : 'nav'} />
      <span
        className={cn(
          'flex min-w-0 flex-col leading-tight',
          isFooter ? 'text-left' : ''
        )}
      >
        <span
          className={cn(
            'font-playfair font-bold tracking-tight',
            isFooter
              ? 'text-lg text-[#C9A962] sm:text-xl'
              : 'text-sm text-[#1C1917] sm:text-base md:text-lg'
          )}
        >
          <span className="sm:hidden">Sun City Summerlin 55+</span>
          <span className="hidden sm:inline">Sun City Summerlin 55+ Real Estate</span>
        </span>
        <span
          className={cn(
            'font-sans font-medium',
            isFooter
              ? 'text-sm text-gray-300'
              : 'text-[11px] text-[#57534E] sm:text-xs'
          )}
        >
          Homes by {siteConfig.agent.name}
        </span>
      </span>
    </Link>
  );
}
