import Link from "next/link";
import CdnImage from "@components/CdnImage";
import ScrollAnimation from "@components/scroll-animation";
import ScheduleTour from "@components/ScheduleTour";
import ScrollToIdButton from "@components/ScrollToIdButton";
import { siteConfig } from "@/lib/site-config";

const blurDataURL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q==";

/**
 * Editorial browse paths — not live MLS quotes.
 * Prices and counts stay on RealScout; tags frame fairway / village fit.
 */
const fairwayPaths = [
  {
    tag: "Near Palm Valley",
    holeHint: "Championship fairways",
    title: "Golf-course & view lots",
    specs: "Often 1,800–2,900+ sq ft · single-story",
    detail:
      "Homes that put Palm Valley or Highland Falls within a short cart or drive—confirm lot premiums and HOA docs before you write.",
    image: "/images/homes/fairway-golf-view-lot.jpg",
    href: "/homes-for-sale#listings",
  },
  {
    tag: "Near Eagle Crest",
    holeHint: "Executive round nearby",
    title: "Lock-and-leave mid-size plans",
    specs: "Often 1,400–2,000 sq ft · guest-ready",
    detail:
      "Practical Del Webb footprints when you want a full round in under three hours and a home that travels well between seasons.",
    image: "/images/homes/fairway-midsize-eagle.jpg",
    href: "/#listings",
  },
  {
    tag: "Near Desert Vista",
    holeHint: "Rec campus walk",
    title: "Interior lots by the hubs",
    specs: "Often 1,000–1,600 sq ft · low upkeep",
    detail:
      "Shorter walks to pools, pickleball, and club calendars—match the village to the campus you will use most weeks.",
    image: "/images/homes/fairway-interior-rec.jpg",
    href: "/#listings",
  },
] as const;

export default function FairwayHomesSection() {
  return (
    <section
      id="fairway-homes"
      className="py-16 md:py-20 lg:py-24 bg-[#F7F6F4]"
      aria-labelledby="fairway-homes-heading"
    >
      <div className="container mx-auto px-4">
        <ScrollAnimation>
          <h2
            id="fairway-homes-heading"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#1C1917] text-center font-playfair mb-3 md:mb-4 px-2"
          >
            Start with what feels right
          </h2>
          <p
            className="text-center text-base md:text-lg text-[#141210] mb-10 md:mb-14 max-w-2xl mx-auto px-2"
            data-aeo-answer
          >
            Filter Sun City Summerlin by course adjacency or rec-campus walk—then open live MLS
            inventory with {siteConfig.agent.name}. Tags below are browse paths, not priced listings.
          </p>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mb-10">
          {fairwayPaths.map((path, index) => (
            <ScrollAnimation key={path.tag} delay={index * 90}>
              <Link
                href={path.href}
                className="group block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]"
              >
                <div className="relative mb-5 aspect-[4/3] overflow-hidden bg-[#E7E5E4]">
                  <CdnImage
                    src={path.image}
                    alt={`${path.title} near ${path.tag} in Sun City Summerlin Las Vegas`}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    placeholder="blur"
                    blurDataURL={blurDataURL}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute left-0 top-0 m-3 bg-[#1C1917] px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-white">
                    {path.tag}
                  </div>
                </div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#57534E] mb-1">
                  {path.holeHint}
                </p>
                <h3 className="font-playfair text-xl md:text-2xl font-bold text-[#1C1917] mb-2 group-hover:underline underline-offset-4">
                  {path.title}
                </h3>
                <p className="text-sm font-semibold text-[#1C1917] mb-2">{path.specs}</p>
                <p className="text-sm md:text-base text-[#141210] leading-relaxed">{path.detail}</p>
              </Link>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation delay={280}>
          <p className="text-center text-sm text-[#57534E] mb-6">
            {siteConfig.priceRange.asOfNote}
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
            <ScrollToIdButton
              targetId="listings"
              className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center rounded-md bg-[#1C1917] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#1C1917]/90"
            >
              Open live MLS search
            </ScrollToIdButton>
            <ScheduleTour
              variant="outline"
              size="lg"
              medium="fairway-homes"
              label="Tour a fairway-matched home"
              className="w-full sm:w-auto min-h-[48px] border-[#1C1917] text-[#1C1917]"
            />
            <a
              href={siteConfig.phoneHref}
              className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center rounded-md px-6 py-3 text-base font-semibold text-[#1C1917] underline-offset-4 hover:underline"
            >
              Call {siteConfig.phoneDisplay}
            </a>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
