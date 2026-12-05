import Link from "next/link";
import CdnImage from "@components/CdnImage";
import ScrollAnimation from "@components/scroll-animation";
import ScheduleTour from "@components/ScheduleTour";
import ScrollToIdButton from "@components/ScrollToIdButton";
import { getRecreationCenters } from "@/lib/communityData";
import { siteConfig } from "@/lib/site-config";

const blurDataURL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q==";

const campusMedia: Record<
  string,
  { phase: string; image: string; href: string; oneLiner: string }
> = {
  "Mountain Shadows": {
    phase: "Campus A",
    image: "/images/amenities/rec-mountain-shadows.jpg",
    href: "/amenities/mountain-shadows",
    oneLiner: "Fitness, indoor pool, racquetball, and arts studios.",
  },
  "Desert Vista": {
    phase: "Campus B",
    image: "/images/amenities/rec-desert-vista.jpg",
    href: "/amenities/desert-vista",
    oneLiner: "Pickleball, ballroom nights, pool & spa, and the largest footprint.",
  },
  Pinnacle: {
    phase: "Campus C",
    image: "/images/amenities/rec-pinnacle.jpg",
    href: "/amenities/pinnacle",
    oneLiner: "Tennis, bocce, card rooms, and valley-facing outdoor time.",
  },
};

export default function RecCentersLifestyleSection() {
  const centers = getRecreationCenters();

  return (
    <section
      id="rec-centers"
      className="py-16 md:py-20 lg:py-24 bg-white"
      aria-labelledby="rec-centers-heading"
    >
      <div className="container mx-auto px-4">
        <ScrollAnimation>
          <h2
            id="rec-centers-heading"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#1C1917] text-center font-playfair mb-3 md:mb-4 px-2"
          >
            Community centers close to home
          </h2>
          <p
            className="text-center text-base md:text-lg text-[#141210] mb-10 md:mb-14 max-w-2xl mx-auto px-2"
            data-aeo-answer
          >
            Mountain Shadows, Desert Vista, and Pinnacle—three recreation campuses totaling over
            125,000 sq ft. {siteConfig.agent.name} helps you buy near the hub you will actually use.
          </p>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {centers.map((center, index) => {
            const media = campusMedia[center.name];
            if (!media) return null;
            return (
              <ScrollAnimation key={center.name} delay={index * 90}>
                <Link
                  href={media.href}
                  className="group block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]"
                >
                  <div className="relative mb-5 aspect-[16/10] overflow-hidden bg-[#F7F6F4]">
                    <CdnImage
                      src={media.image}
                      alt={`${center.name} recreation center in Sun City Summerlin, Las Vegas`}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      placeholder="blur"
                      blurDataURL={blurDataURL}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#57534E] mb-1">
                    {media.phase} · {center.size}
                  </p>
                  <h3 className="font-playfair text-xl md:text-2xl font-bold text-[#1C1917] mb-2 group-hover:underline underline-offset-4">
                    {center.name}
                  </h3>
                  <p className="text-sm md:text-base text-[#141210] leading-relaxed mb-2">
                    {media.oneLiner}
                  </p>
                  <ul className="text-sm text-[#57534E] space-y-1">
                    {center.features.slice(0, 4).map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </Link>
              </ScrollAnimation>
            );
          })}
        </div>

        <ScrollAnimation delay={260}>
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-center border-t border-[#E7E5E4] pt-10">
            <div>
              <h3 className="font-playfair text-xl md:text-2xl font-bold text-[#1C1917] mb-3">
                Plus Sun Shadows pool campus
              </h3>
              <p className="text-[#141210] leading-relaxed mb-4" data-aeo-answer>
                Olympic indoor pool, spa, aerobics, and bocce—another place-specific filter when
                you compare villages inside ZIP {siteConfig.zip}.
              </p>
              <Link
                href="/amenities/sun-shadows"
                className="inline-flex min-h-[44px] items-center font-semibold text-[#1C1917] underline-offset-4 hover:underline"
              >
                Tour Sun Shadows details
              </Link>
            </div>
            <Link
              href="/amenities/sun-shadows"
              className="relative block aspect-[16/10] overflow-hidden bg-[#F7F6F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1917]"
            >
              <CdnImage
                src="/images/amenities/rec-sun-shadows-pool.jpg"
                alt="Sun Shadows Olympic indoor pool at Sun City Summerlin Las Vegas"
                fill
                className="object-cover"
                placeholder="blur"
                blurDataURL={blurDataURL}
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </Link>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
            <ScheduleTour
              variant="default"
              size="lg"
              medium="rec-centers"
              label="Tour homes near a rec campus"
              className="w-full sm:w-auto min-h-[48px] bg-[#1C1917] text-white hover:bg-[#1C1917]/90"
            />
            <ScrollToIdButton
              targetId="listings"
              className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center rounded-md border border-[#1C1917] px-6 py-3 text-base font-semibold text-[#1C1917] hover:bg-[#1C1917]/5"
            >
              Browse MLS near amenities
            </ScrollToIdButton>
            <Link
              href="/amenities"
              className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center rounded-md px-6 py-3 text-base font-semibold text-[#1C1917] underline-offset-4 hover:underline"
            >
              All amenities
            </Link>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
