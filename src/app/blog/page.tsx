import type { Metadata } from "next";
import CdnImage from "@components/CdnImage";
import Link from "next/link";
import Navbar from "@components/navbar";
import Footer from "@components/footer";
import LocalVisitSection from "@components/LocalVisitSection";
import Breadcrumbs from "@components/Breadcrumbs";
import PageHero from "@components/PageHero";
import ScrollAnimation from "@components/scroll-animation";
import RealScoutListings from "@components/RealScoutListings";
import CalendlyAfterListings from "@components/CalendlyAfterListings";
import { pageHeroImages } from "@/lib/page-heroes";
import { Calendar, ArrowRight } from "lucide-react";
import { blogPosts as dynamicBlogPosts } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "Blog | Sun City Summerlin 55+ Real Estate Guides | Dr. Jan Duffy",
  description:
    "Sun City Summerlin buyer and seller guides for Las Vegas 55+ living: HOA fees, golf communities, recreation centers, Nevada taxes, and specialized realtor advice from Dr. Jan Duffy.",
  alternates: {
    canonical: "https://www.suncityvegas.com/blog",
  },
  openGraph: {
    title: "Blog | Sun City Summerlin 55+ Real Estate Guides | Dr. Jan Duffy",
    description:
      "Hyperlocal guides for buying and selling in Sun City Summerlin, Las Vegas’ premier 55+ community.",
    url: "https://www.suncityvegas.com/blog",
    siteName: "Sun City Summerlin Homes for Sale | Dr. Jan Duffy",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.suncityvegas.com/images/heroes/blog-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Sun City Summerlin blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Sun City Summerlin | Dr. Jan Duffy",
    description: "Community news and insights about Las Vegas' premier 55+ community.",
    images: ["https://www.suncityvegas.com/images/heroes/blog-hero.jpg"],
  },
};

const blogIndexSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Sun City Summerlin Blog | 55+ Real Estate Guides",
  description:
    "Guides for buyers and sellers in Sun City Summerlin, Las Vegas ZIP 89134, from Dr. Jan Duffy.",
  url: "https://www.suncityvegas.com/blog",
};

const blogPosts = [
  {
    slug: "pros-and-cons-sun-city-summerlin",
    title: "Pros and Cons of Living in Sun City Summerlin (2026)",
    excerpt:
      "An honest look at Sun City Summerlin pros and cons from Dr. Jan Duffy, a 30-year Las Vegas real estate expert. What you need to know before buying a home in this 55+ community.",
    date: "2026-01-27",
    image: "/images/blog/pros-cons-hero.jpg",
    category: "Pillar Guide",
  },
  {
    slug: "sun-city-summerlin-hoa-fees",
    title: "Sun City Summerlin HOA Fees 2025: Complete Breakdown",
    excerpt:
      "Complete guide to Sun City Summerlin HOA fees. Learn what's included in the ~$165/month fee, what costs extra, and how it compares to other 55+ communities in Las Vegas.",
    date: "2025-01-26",
    image: "/images/blog/hoa-fees-hero.jpg",
    category: "Financial Guide",
  },
  {
    slug: "sun-city-summerlin-vs-sun-city-anthem",
    title: "Sun City Summerlin vs Sun City Anthem: Which is Better? (2025)",
    excerpt:
      "Compare Sun City Summerlin and Sun City Anthem, two of Las Vegas' premier 55+ communities. Learn the differences in location, amenities, home prices, HOA fees, and lifestyle.",
    date: "2025-01-26",
    image: "/images/blog/comparison-hero.jpg",
    category: "Community Comparison",
  },
  {
    slug: "sun-city-summerlin-vs-other-55-communities",
    title: "Sun City Summerlin vs Other Las Vegas 55+ Communities (2026)",
    excerpt:
      "Compare Sun City Summerlin to Aliante, Siena, and other Las Vegas 55+ communities. Location, amenities, HOA fees, and lifestyle from Dr. Jan Duffy.",
    date: "2026-01-27",
    image: "/images/blog/vs-other-55-hero.jpg",
    category: "Pillar Guide",
  },
  {
    slug: "what-55-buyers-spend-sun-city-summerlin",
    title: "What 55+ Buyers Actually Spend Each Month in Sun City Summerlin (2026)",
    excerpt:
      "Real monthly costs for 55+ buyers: HOA fees, utilities, property taxes, and more. Budget accurately with Dr. Jan Duffy.",
    date: "2026-01-27",
    image: "/images/blog/monthly-budget-hero.jpg",
    category: "Pillar Guide",
  },
  {
    slug: "selling-home-sun-city-summerlin",
    title: "Selling a Home in Sun City Summerlin: Timing, Pricing, and Updates (2026)",
    excerpt:
      "When to sell, how to price, and which updates actually pay off. Expert selling advice from Dr. Jan Duffy.",
    date: "2026-01-27",
    image: "/images/blog/selling-home-hero.jpg",
    category: "Pillar Guide",
  },
  {
    slug: "sun-city-summerlin-floor-plans",
    title: "Sun City Summerlin Floor Plans: Complete Guide (2025)",
    excerpt:
      "Explore Sun City Summerlin floor plans from 1,200 to 3,500+ sq ft. Learn about single-story designs, popular models, and find the perfect home layout for your 55+ lifestyle.",
    date: "2025-01-26",
    image: "/images/blog/floor-plans-hero.jpg",
    category: "Home Guide",
  },
  {
    slug: "california-to-sun-city-summerlin",
    title: "Moving from California to Sun City Summerlin: Complete Relocation Guide (2025)",
    excerpt:
      "Thinking of relocating from California to Sun City Summerlin? Learn about taxes, cost of living, climate, and why thousands of Californians choose Las Vegas for retirement.",
    date: "2025-01-26",
    image: "/images/blog/california-relocation-hero.jpg",
    category: "Relocation Guide",
  },
  {
    slug: "sun-city-summerlin-gates-and-security",
    title: "Sun City Summerlin Gates and Security Features (2025)",
    excerpt:
      "Guard-gated 55+ living in Sun City Summerlin: 24/7 staffed entries and rec-path lighting in Las Vegas ZIP 89134. Dr. Jan Duffy.",
    date: "2025-01-26",
    image: "/images/blog/safety-hero.jpg",
    category: "Community Guide",
  },
  {
    slug: "best-sun-city-summerlin-neighborhoods",
    title: "Best Neighborhoods in Sun City Summerlin: Complete Guide (2025)",
    excerpt:
      "Discover the best neighborhoods in Sun City Summerlin. Learn about different areas, home styles, price ranges, and find the perfect neighborhood for your 55+ lifestyle.",
    date: "2025-01-26",
    image: "/images/blog/neighborhoods-hero.jpg",
    category: "Neighborhood Guide",
  },
  ...Object.values(dynamicBlogPosts).map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    image: post.image,
    category: post.category,
  })),
];

const blurDataURL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q==";

function BlogCard({
  post,
  index,
}: {
  post: (typeof blogPosts)[0];
  index: number;
}) {
  return (
    <ScrollAnimation delay={index * 50}>
      <article className="bg-white rounded-lg shadow-two hover:shadow-three transition-shadow overflow-hidden h-full flex flex-col">
        <Link href={`/blog/${post.slug}`}>
          <div className="relative h-48 bg-[#F7F6F4]">
            <CdnImage
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              placeholder="blur"
              blurDataURL={blurDataURL}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute top-4 left-4 bg-[#1C1917] text-white px-3 py-1 rounded text-sm font-semibold">
              {post.category}
            </div>
          </div>
        </Link>
        <div className="p-6 flex-grow flex flex-col">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
            <Calendar className="w-4 h-4" />
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          </div>
          <Link href={`/blog/${post.slug}`}>
            <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair hover:text-[#57534E] transition-colors">
              {post.title}
            </h3>
          </Link>
          <p className="text-[#141210] leading-relaxed mb-4 flex-grow">
            {post.excerpt}
          </p>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-2 text-[#1C1917] font-semibold hover:text-[#57534E] transition-colors"
          >
            Read More
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </article>
    </ScrollAnimation>
  );
}

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogIndexSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <Breadcrumbs
        items={[
          { label: "Sun City Summerlin", href: "/" },
          { label: "Blog", href: "/blog" },
        ]}
      />
      <main className="pt-16 md:pt-20">
        <PageHero
          title="Sun City Summerlin Blog | 55+ Buyer & Seller Guides"
          subtitle="Practical guides for buying, selling, and relocating inside Las Vegas’ premier 55+ community—written for active adults working with a Sun City Summerlin specialist."
          imageSrc={pageHeroImages["blog"].src}
          imageAlt={pageHeroImages["blog"].alt}
        />

        <RealScoutListings h2Text="Homes for Sale in Sun City Summerlin | Blog" />
        <CalendlyAfterListings />

        <section className="py-10 bg-[#F7F6F4]">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1C1917] mb-4 font-playfair text-center">
              Hyperlocal Answers for Sun City Summerlin Moves
            </h2>
            <p className="text-[#141210] text-lg leading-relaxed text-center">
              These articles cover HOA dues, recreation centers, golf-course vs interior lots,
              Nevada tax context, and the specialized realtor services buyers and sellers need
              inside the gates—before you schedule a tour with Dr. Jan Duffy.
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1C1917] mb-8 font-playfair text-center">
              Latest Sun City Summerlin Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {blogPosts.map((post, index) => (
                <BlogCard key={post.slug} post={post} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F7F6F4]">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1C1917] mb-4 font-playfair">
                Need Advice Beyond the Blog?
              </h2>
              <p className="text-lg text-[#141210] mb-6">
                Talk through buyer representation, listing strategy, or HOA review with Dr. Jan
                Duffy—Sun City Summerlin specialist at Sun City Summerlin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#1C1917] text-[#1C1917] rounded-md font-semibold hover:bg-[#1C1917]/5 transition-colors min-h-[48px]"
                >
                  View realtor services
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#1C1917] text-white rounded-md font-semibold hover:bg-[#1C1917]/90 transition-colors min-h-[48px]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <LocalVisitSection heading="Read, then tour Sun City Summerlin with Dr. Jan Duffy" />
      <Footer />
    </>
  );
}
