import type { Metadata } from "next";
import Navbar from "@components/navbar";
import Footer from "@components/footer";
import Breadcrumbs from "@components/Breadcrumbs";
import PageHero from "@components/PageHero";
import Link from "next/link";
import { Home, TrendingUp, Calculator, Phone } from "lucide-react";
import { Button } from "@components/ui/button";
import RealScoutListings from "@components/RealScoutListings";
import CalendlyAfterListings from "@components/CalendlyAfterListings";
import RealScoutHomeValue from "@components/RealScoutHomeValue";
import ScheduleTour from "@components/ScheduleTour";
import { pageHeroImages } from "@/lib/page-heroes";
import LocalVisitSection from "@components/LocalVisitSection";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Sun City Summerlin Home Value Estimate | Sun City Summerlin | Dr. Jan Duffy",
  description:
    "Get a free home value estimate for Sun City Summerlin and Las Vegas 55+ homes. Dr. Jan Duffy provides local pricing guidance. Call (702) 718-0043.",
  alternates: {
    canonical: "https://www.suncityvegas.com/home-value",
  },
  openGraph: {
    title: "Free Home Value Estimate | Sun City Summerlin | Dr. Jan Duffy",
    description:
      "Get a free, instant home value estimate for your property in Sun City Summerlin and Las Vegas.",
    url: "https://www.suncityvegas.com/home-value",
    siteName: "Sun City Summerlin Homes for Sale | Dr. Jan Duffy",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.suncityvegas.com/images/homes/mid-size.jpg",
        width: 1200,
        height: 630,
        alt: "Sun City Summerlin home exterior for a free home value estimate in Las Vegas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Home Value Estimate | Sun City Summerlin | Dr. Jan Duffy",
    description: "Get a free, instant home value estimate for your property.",
    images: ["https://www.suncityvegas.com/images/homes/mid-size.jpg"],
  },
};

const homeValueWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.suncityvegas.com/home-value",
  name: "Free Home Value Estimate | Sun City Summerlin | Dr. Jan Duffy",
  description:
    "Get a free, instant home value estimate for your property. Dr. Jan Duffy provides accurate home valuations for Sun City Summerlin and Las Vegas area homes.",
  url: "https://www.suncityvegas.com/home-value",
};

export default function HomeValuePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeValueWebPageSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <Breadcrumbs
        items={[
          { label: "Sun City Summerlin", href: "/" },
          { label: "Home Value", href: "/home-value" },
        ]}
      />
      <main className="pt-16 md:pt-20">
        <PageHero
          title="Sun City Summerlin Home Value Estimate"
          subtitle="Get a local estimate for your 89134 home based on recent sales—golf-course lots, single-story plans, and similar Del Webb homes—from Dr. Jan Duffy."
          imageSrc={pageHeroImages["home-value"].src}
          imageAlt={pageHeroImages["home-value"].alt}
        >
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="min-h-[48px] bg-[#1C1917] text-white hover:bg-[#1C1917]/90">
              <a href="#home-value-tool">Start free estimate</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="min-h-[48px] border-white text-white hover:bg-white/10">
              <a href={siteConfig.phoneHref}>
                <Phone className="mr-2 h-5 w-5" aria-hidden />
                Call {siteConfig.phoneDisplay}
              </a>
            </Button>
          </div>
        </PageHero>

        {/* Widget first — primary conversion job for this page */}
        <section id="home-value-tool" className="bg-white py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <div className="mb-6 text-center">
                <h2 className="font-playfair text-2xl font-bold text-[#1C1917] md:text-3xl">
                  Instant estimate for ZIP {siteConfig.zip}
                </h2>
                <p className="mt-2 text-[#141210]">
                  Enter your address below. Then book a consult to review comps and a listing plan.
                </p>
              </div>
              <div className="rounded-lg border border-[#B8A078]/20 bg-white p-6 shadow-three md:p-8">
                <RealScoutHomeValue />
              </div>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 rounded-lg border border-[#B8A078]/20 bg-[#F7F6F4] p-6 sm:flex-row">
                <p className="text-center text-[#141210] sm:text-left">
                  Want a human read on your number? Schedule a seller consult with Dr. Jan Duffy.
                </p>
                <ScheduleTour
                  size="lg"
                  label="Schedule a Seller Consult"
                  className="min-h-[48px] shrink-0 bg-[#1C1917] text-white hover:bg-[#1C1917]/90"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F7F6F4] py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-6xl">
              <h2 className="mb-8 text-center font-playfair text-2xl font-bold text-[#1C1917] md:text-3xl">
                Why Get a Home Value Estimate?
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
                <div className="rounded-lg bg-white p-6 text-center shadow-two">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#1C1917]/10">
                    <Home className="h-8 w-8 text-[#1C1917]" aria-hidden />
                  </div>
                  <h3 className="mb-3 font-playfair text-xl font-bold text-[#1C1917]">Plan Your Move</h3>
                  <p className="text-[#141210]">
                    Understand your home&apos;s value before you list or buy your next Sun City Summerlin home.
                  </p>
                </div>
                <div className="rounded-lg bg-white p-6 text-center shadow-two">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#1C1917]/10">
                    <TrendingUp className="h-8 w-8 text-[#1C1917]" aria-hidden />
                  </div>
                  <h3 className="mb-3 font-playfair text-xl font-bold text-[#1C1917]">Market Insights</h3>
                  <p className="text-[#141210]">
                    Compare recent sales and similar Del Webb homes in the 55+ community.
                  </p>
                </div>
                <div className="rounded-lg bg-white p-6 text-center shadow-two">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#1C1917]/10">
                    <Calculator className="h-8 w-8 text-[#1C1917]" aria-hidden />
                  </div>
                  <h3 className="mb-3 font-playfair text-xl font-bold text-[#1C1917]">Accurate Estimates</h3>
                  <p className="text-[#141210]">
                    Data-driven estimates based on recent sales, market trends, and property details.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#1C1917] py-12 text-white md:py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="mb-4 font-playfair text-2xl font-bold md:text-3xl">
                Ready to Explore Sun City Summerlin?
              </h2>
              <p className="mb-6 text-lg text-gray-100">
                Once you know your home&apos;s value, let&apos;s discuss listing options or your next 55+ home.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-white px-8 py-3 font-semibold text-[#1C1917] transition-colors hover:bg-gray-100"
                >
                  Call {siteConfig.phoneDisplay}
                </a>
                <Button asChild variant="outline" size="lg" className="min-h-[48px] border-white text-white hover:bg-white/10">
                  <Link href="/selling">Seller services</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <RealScoutListings h2Text="Homes for Sale in Sun City Summerlin | Home Value" />
        <CalendlyAfterListings />

        <section className="bg-[#F7F6F4] py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-6 text-center font-playfair text-2xl font-bold text-[#1C1917] md:text-3xl">
                Explore More
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <Link
                  href="/homes-for-sale"
                  className="rounded-lg bg-white p-6 text-center shadow-two transition-shadow hover:shadow-three"
                >
                  <h3 className="mb-2 font-playfair text-lg font-bold text-[#1C1917]">Homes for Sale</h3>
                  <p className="text-sm text-[#141210]">View current listings in Sun City Summerlin</p>
                </Link>
                <Link
                  href="/amenities"
                  className="rounded-lg bg-white p-6 text-center shadow-two transition-shadow hover:shadow-three"
                >
                  <h3 className="mb-2 font-playfair text-lg font-bold text-[#1C1917]">Amenities</h3>
                  <p className="text-sm text-[#141210]">4 golf courses, 3 rec centers, 80+ clubs</p>
                </Link>
                <Link
                  href="/lifestyle"
                  className="rounded-lg bg-white p-6 text-center shadow-two transition-shadow hover:shadow-three"
                >
                  <h3 className="mb-2 font-playfair text-lg font-bold text-[#1C1917]">Lifestyle</h3>
                  <p className="text-sm text-[#141210]">Active adult community living</p>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <LocalVisitSection heading="Get a home value with Dr. Jan Duffy in Las Vegas" />
      <Footer />
    </>
  );
}
