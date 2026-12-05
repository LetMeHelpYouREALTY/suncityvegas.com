import ScheduleTour from "./ScheduleTour";
import CdnImage from "@components/CdnImage";
import GbpActions from "@components/GbpActions";
import AgentMark from "@components/AgentMark";
import ScrollToIdButton from "@components/ScrollToIdButton";
import { siteConfig } from "@/lib/site-config";

const blurDataURL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q==";

export default function Hero() {
  return (
    <section className="relative min-h-[500px] md:min-h-[600px] lg:min-h-[700px] flex items-center justify-center bg-[#141210] text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <CdnImage
          src="/images/hero/hero-bg.jpg"
          alt="Sun City Summerlin golf fairway with Red Rock Canyon mountain views in Las Vegas"
          fill
          preload
          fetchPriority="high"
          className="object-cover"
          placeholder="blur"
          blurDataURL={blurDataURL}
          sizes="(max-width: 768px) 100vw, 1920px"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/55" />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-4 flex justify-center">
            <AgentMark size="hero" />
          </div>
          <p className="text-sm md:text-base uppercase tracking-[0.2em] text-[#C9A962] mb-4 font-semibold drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]">
            Dr. Jan Duffy · Sun City Summerlin Specialist
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 font-playfair leading-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
            Sun City Summerlin Homes for Sale
          </h1>
          <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light italic mb-4 md:mb-6 text-[#C9A962] leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)]">
            Las Vegas&apos; Premier 55+ Community
          </p>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 text-gray-100 leading-relaxed px-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]">
            Local help for buyers and sellers inside the gates—golf-course homes,
            Red Rock views, HOA guidance, and 55+ move planning in ZIP 89134.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center px-4">
            <div className="w-full sm:w-auto sm:min-w-[200px]">
              <ScheduleTour
                variant="accent"
                size="lg"
                className="w-full sm:w-auto text-base md:text-lg px-6 py-4 bg-[#1C1917] hover:bg-[#1C1917]/90 min-h-[48px]"
              />
            </div>
            <ScrollToIdButton
              targetId="listings"
              className="inline-flex w-full sm:w-auto sm:min-w-[200px] min-h-[48px] items-center justify-center rounded-md border-2 border-[#C9A962] px-6 py-4 text-base md:text-lg font-semibold text-[#C9A962] transition-colors hover:bg-[#C9A962] hover:text-[#141210]"
            >
              Browse Available Homes
            </ScrollToIdButton>
          </div>
          <p className="mt-5 text-sm md:text-base text-gray-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]">
            Licensed since 2008 · 35 years in Las Vegas ·{' '}
            <a
              href={siteConfig.google.reviewUrl}
              className="underline decoration-[#C9A962]/80 underline-offset-2 hover:text-[#C9A962]"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Reviews
            </a>
          </p>
          <p className="mt-3 mx-auto max-w-2xl text-sm italic text-gray-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
            “Her expertise in Sun City Summerlin is unparalleled.” — Kelly P.
          </p>
          <div className="mt-6 text-sm text-gray-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
            <a href={siteConfig.phoneHref} className="hover:text-[#C9A962] transition-colors">
              Call {siteConfig.agent.name}: {siteConfig.phoneDisplay}
            </a>
            <span className="mx-2">·</span>
            <span>{siteConfig.address}</span>
            <span className="mx-2">·</span>
            <span>{siteConfig.hoursDisplay}</span>
          </div>
          <GbpActions variant="dark" className="mt-6 justify-center" />
        </div>
      </div>
    </section>
  );
}
