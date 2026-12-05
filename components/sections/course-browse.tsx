import Link from "next/link";
import CdnImage from "@components/CdnImage";
import ScrollAnimation from "@components/scroll-animation";
import ScheduleTour from "@components/ScheduleTour";
import ScrollToIdButton from "@components/ScrollToIdButton";
import { siteConfig } from "@/lib/site-config";

const blurDataURL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q==";

const courses = [
  {
    number: "01",
    name: "Eagle Crest",
    mood: "Quick 18 under three hours",
    detail: "18-hole executive layout—six par fours and twelve par threes—with valley views from the range.",
    image: "/images/amenities/course-eagle-crest.jpg",
    href: "/amenities/golf#eagle-crest",
  },
  {
    number: "02",
    name: "Highland Falls",
    mood: "Championship morning with city views",
    detail: "18-hole championship course by Billy Casper & Greg Nash; the 14th overlooks the Las Vegas Valley.",
    image: "/images/amenities/course-highland-falls.jpg",
    href: "/amenities/golf#highland-falls",
  },
  {
    number: "03",
    name: "Palm Valley",
    mood: "Traditional fairways, mountain backdrop",
    detail: "18-hole championship routing over mild rolls—bunkers, large greens, and Red Rock sightlines.",
    image: "/images/amenities/course-palm-valley.jpg",
    href: "/amenities/golf#palm-valley",
  },
] as const;

export default function CourseBrowseSection() {
  return (
    <section
      id="golf-courses"
      className="relative overflow-hidden py-16 md:py-20 lg:py-24 bg-[#141210] text-white"
      aria-labelledby="course-browse-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #C9A962 0%, transparent 45%), radial-gradient(circle at 80% 70%, #57534E 0%, transparent 40%)",
        }}
      />
      <div className="container relative z-10 mx-auto px-4">
        <ScrollAnimation>
          <p className="text-center text-sm uppercase tracking-[0.22em] text-[#C9A962] mb-3 font-semibold">
            Golf Summerlin · ZIP {siteConfig.zip}
          </p>
          <h2
            id="course-browse-heading"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center font-playfair mb-3 md:mb-4 px-2"
          >
            Three courses. Three moods.
          </h2>
          <p
            className="text-center text-base md:text-lg text-gray-200 mb-10 md:mb-14 max-w-2xl mx-auto px-2"
            data-aeo-answer
          >
            Browse Sun City Summerlin homes by the fairway you want nearby—Eagle Crest, Highland
            Falls, or Palm Valley—then tour with {siteConfig.agent.name}.
          </p>
        </ScrollAnimation>

        <ol className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-10 md:mb-12 list-none">
          {courses.map((course, index) => (
            <li key={course.name}>
              <ScrollAnimation delay={index * 80}>
                <Link
                  href={course.href}
                  className="group flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A962]"
                >
                  <div className="relative mb-5 aspect-[16/10] overflow-hidden bg-[#1C1917]">
                    <CdnImage
                      src={course.image}
                      alt={`${course.name} Golf Course fairway in Sun City Summerlin, Las Vegas`}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      placeholder="blur"
                      blurDataURL={blurDataURL}
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <span className="absolute bottom-3 left-4 font-playfair text-3xl text-[#C9A962]/90">
                      {course.number}
                    </span>
                  </div>
                  <h3 className="font-playfair text-xl md:text-2xl font-bold mb-1 group-hover:text-[#C9A962] transition-colors">
                    {course.name}
                  </h3>
                  <p className="text-sm uppercase tracking-wide text-[#C9A962] mb-2">{course.mood}</p>
                  <p className="text-sm md:text-base text-gray-300 leading-relaxed flex-grow">
                    {course.detail}
                  </p>
                  <span className="mt-4 inline-flex min-h-[44px] items-center text-sm font-semibold text-[#C9A962] underline-offset-4 group-hover:underline">
                    Course notes &amp; nearby homes
                  </span>
                </Link>
              </ScrollAnimation>
            </li>
          ))}
        </ol>

        <ScrollAnimation delay={240}>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center items-stretch sm:items-center">
            <ScheduleTour
              variant="accent"
              size="lg"
              medium="course-browse"
              label="Tour homes near a course"
              className="w-full sm:w-auto min-h-[48px] bg-[#C9A962] text-[#141210] hover:bg-[#C9A962]/90"
            />
            <ScrollToIdButton
              targetId="listings"
              className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center rounded-md border border-[#C9A962]/60 px-6 py-3 text-base font-semibold text-[#C9A962] transition-colors hover:bg-[#C9A962]/10"
            >
              Browse MLS by fairway
            </ScrollToIdButton>
            <Link
              href="/amenities/golf"
              className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center rounded-md px-6 py-3 text-base font-semibold text-gray-300 underline-offset-4 hover:text-[#C9A962] hover:underline"
            >
              Full golf guide
            </Link>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
