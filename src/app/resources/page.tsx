import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@components/navbar";
import Footer from "@components/footer";
import LocalVisitSection from "@components/LocalVisitSection";
import Breadcrumbs from "@components/Breadcrumbs";
import PageHero from "@components/PageHero";
import { BookOpen, TrendingUp, Truck, Home, ArrowRight } from "lucide-react";
import ScrollAnimation from "@components/scroll-animation";

import RealScoutListings from "@components/RealScoutListings";
import CalendlyAfterListings from "@components/CalendlyAfterListings";
import { pageHeroImages } from "@/lib/page-heroes";
export const metadata: Metadata = {
  title: "Sun City Summerlin Resources | Guides, Market Insights & Moving Tips",
  description:
    "Free resources for Sun City Summerlin buyers and sellers: market insights, moving guide, first-time homebuyer tips, and expert advice from Dr. Jan Duffy.",
  alternates: {
    canonical: "https://www.suncityvegas.com/resources",
  },
  openGraph: {
    title: "Sun City Summerlin Resources | Guides & Market Insights",
    description:
      "Market insights, moving guide, first-time buyer tips, and expert advice for Sun City Summerlin.",
    url: "https://www.suncityvegas.com/resources",
    siteName: "Sun City Summerlin Homes for Sale | Dr. Jan Duffy",
    locale: "en_US",
    type: "website",
  },
};

const resources = [
  {
    href: "/resources/market-insights",
    title: "Market Insights",
    description:
      "Latest real estate market trends, mortgage rates, home prices, and expert forecasts for Las Vegas and Sun City Summerlin.",
    icon: TrendingUp,
  },
  {
    href: "/resources/moving-guide",
    title: "Moving Guide",
    description:
      "Complete relocation guide: timeline, utilities, HOA registration, and tips for a smooth move to Sun City Summerlin.",
    icon: Truck,
  },
  {
    href: "/resources/first-time-buyers",
    title: "First-Time Buyers",
    description:
      "Step-by-step guide for first-time homebuyers: financing, inspections, and what to expect in a 55+ community.",
    icon: Home,
  },
];

const resourcesWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.suncityvegas.com/resources",
  name: "Sun City Summerlin Resources | Guides, Market Insights & Moving Tips",
  description:
    "Free resources for Sun City Summerlin buyers and sellers: market insights, moving guide, first-time homebuyer tips, and expert advice from Dr. Jan Duffy.",
  url: "https://www.suncityvegas.com/resources",
};

export default function ResourcesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(resourcesWebPageSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <Breadcrumbs
        items={[
          { label: "Sun City Summerlin", href: "/" },
          { label: "Resources", href: "/resources" },
        ]}
      />
      <main className="pt-16 md:pt-20">
                <PageHero
          title="Sun City Summerlin Buyer & Seller Resources"
          subtitle="Market insights, moving checklists, and first-time 55+ buyer guidance for Las Vegas ZIP 89134—paired with specialized realtor services inside the gates."
          imageSrc={pageHeroImages["resources"].src}
          imageAlt={pageHeroImages["resources"].alt}
        />

        <RealScoutListings h2Text="Homes for Sale in Sun City Summerlin | Resources" />
        <CalendlyAfterListings />

        <section className="py-10 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1C1917] mb-4 font-playfair">
              Why These Guides Matter for 55+ Moves
            </h2>
            <p className="text-[#141210] text-lg leading-relaxed mb-4">
              Buying or selling in Sun City Summerlin is not a generic Las Vegas transaction.
              Age qualification, HOA resale packets, golf-course lot premiums, and recreation-center
              access all change pricing and timelines. Use these resources before you write an offer
              or list—then work with Dr. Jan Duffy for village-by-village comps and document review.
            </p>
            <p className="text-[#141210] leading-relaxed">
              Start with market context, then map your move logistics, then walk the first-time buyer
              path if you have not purchased in a decade. Pair any guide with{" "}
              <Link href="/services/buying-agent-services" className="text-[#1C1917] font-semibold underline">
                buyer representation
              </Link>{" "}
              or{" "}
              <Link href="/services/sellers-agent-services" className="text-[#1C1917] font-semibold underline">
                seller representation
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F7F6F4]">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <ScrollAnimation>
                <h2 className="text-2xl md:text-3xl font-bold text-[#1C1917] mb-8 text-center font-playfair">
                  Browse Sun City Summerlin Guides by Topic
                </h2>
              </ScrollAnimation>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {resources.map((r, i) => (
                  <ScrollAnimation key={r.href} delay={i * 100}>
                    <Link
                      href={r.href}
                      className="group block bg-white rounded-lg shadow-md p-6 md:p-8 hover:shadow-lg transition-shadow border border-[#B8A078]/20"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <r.icon className="w-10 h-10 text-[#1C1917]" />
                        <h3 className="text-xl font-bold text-[#1C1917] font-playfair group-hover:text-[#57534E] transition-colors">
                          {r.title}
                        </h3>
                      </div>
                      <p className="text-[#141210] leading-relaxed mb-4">{r.description}</p>
                      <span className="inline-flex items-center gap-2 text-[#1C1917] font-medium group-hover:gap-3 transition-all">
                        Read more
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </Link>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <ScrollAnimation>
                <h2 className="text-2xl md:text-3xl font-bold text-[#1C1917] mb-4 font-playfair text-center">
                  Related Sun City Summerlin Research
                </h2>
                <p className="text-lg text-[#141210] mb-6 text-center">
                  Continue with{" "}
                  <Link href="/amenities" className="text-[#1C1917] font-semibold hover:underline">
                    amenities
                  </Link>
                  ,{" "}
                  <Link href="/lifestyle" className="text-[#1C1917] font-semibold hover:underline">
                    lifestyle
                  </Link>
                  ,{" "}
                  <Link href="/blog/sun-city-summerlin-hoa-fees" className="text-[#1C1917] font-semibold hover:underline">
                    HOA fees
                  </Link>
                  , and the{" "}
                  <Link href="/blog" className="text-[#1C1917] font-semibold hover:underline">
                    full blog library
                  </Link>
                  .
                </p>
                <div className="text-center">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#1C1917] text-white rounded-md font-semibold hover:bg-[#1C1917]/90 transition-colors min-h-[44px]"
                  >
                    Contact Dr. Jan Duffy
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>
      </main>
      <LocalVisitSection heading="Get buyer and seller guides in Sun City Summerlin" />
      <Footer />
    </>
  );
}
