import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Navbar from "@components/navbar";
import Hero from "@components/hero";
import ProblemSection from "@components/sections/problem-section";
import SolutionSection from "@components/sections/solution-section";
import ValuePropsSection from "@components/sections/value-props";
import TestimonialSection from "@components/sections/testimonial";
import AmenitiesPreviewSection from "@components/sections/amenities-preview";
import NearbyAmenitiesSection from "@components/sections/nearby-amenities-section";
import HomeCollectionsSection from "@components/sections/home-collections";
import AboutAgentSection from "@components/sections/about-agent";
import CalendlyAfterListings from "@components/CalendlyAfterListings";
import StickyBrowseBar from "@components/StickyBrowseBar";
import ExploreCommunitySection from "@components/sections/explore-community";
import FeaturedListingSection from "@components/sections/featured-listing";
import CourseBrowseSection from "@components/sections/course-browse";
import FairwayHomesSection from "@components/sections/fairway-homes";
import RecCentersLifestyleSection from "@components/sections/rec-centers-lifestyle";
import MarketStatsSection from "@components/sections/market-stats";
import ServicesAeoSection from "@components/sections/services-aeo";
import AeoBuyerAnswersSection from "@components/sections/aeo-buyer-answers";
import HyperlocalProofSection from "@components/sections/hyperlocal-proof";
import FaqJsonLd from "@components/FaqJsonLd";
import { homepageFaqs } from "@/lib/faqData";

// Below-the-fold sections: lazy-load to improve LCP and reduce initial JS (PageSpeed / Core Web Vitals)
const RealScoutListings = dynamic(() => import("@components/RealScoutListings"), {
  ssr: true,
  loading: () => (
    <section id="listings" className="py-12 md:py-16 lg:py-20 bg-white" aria-busy="true">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#1C1917] mb-4 font-playfair">
          Browse Homes for Sale in Sun City Summerlin | Las Vegas 55+ Community
        </h2>
        <p className="text-[#141210]">Loading current listings…</p>
      </div>
    </section>
  ),
});
const MarketInsights = dynamic(() => import("@/components/MarketInsights"), { ssr: true });
const VirtualTours = dynamic(() => import("@components/VirtualTours"), { ssr: true });
const Testimonials = dynamic(() => import("@components/Testimonials"), { ssr: true });
const MortgageCalculator = dynamic(() => import("@components/MortgageCalculator"), { ssr: true });
const QuickFAQ = dynamic(() => import("@components/QuickFAQ"), { ssr: true });
const FlyersSection = dynamic(() => import("@components/sections/flyers-section"), { ssr: true });
const FinalCTASection = dynamic(() => import("@components/sections/final-cta"), { ssr: true });

// Homepage metadata - optimized for SEO and target keywords (Del Webb, 55+ community homes for sale)
export const metadata: Metadata = {
  title: "Sun City Summerlin 55+ Homes for Sale | Las Vegas",
  description:
    "Sun City Summerlin 55+ community homes for sale in Las Vegas, NV 89134. Buyer, seller, HOA, VA, and relocation services from Dr. Jan Duffy. Call (702) 718-0043.",
  keywords: [
    "Sun City Summerlin homes for sale",
    "Sun City Summerlin 55+ community homes for sale",
    "Del Webb Summerlin homes for sale",
    "Del Webb Las Vegas Summerlin",
    "55 and over communities in Las Vegas for sale",
    "Sun City Summerlin Las Vegas NV 89134",
  ],
  alternates: {
    canonical: "https://www.suncityvegas.com/",
  },
  openGraph: {
    title: "Sun City Summerlin Homes for Sale | Las Vegas 55+ Community | Dr. Jan Duffy",
    description:
      "Find your dream home in Sun City Summerlin, Las Vegas' premier 55+ community. Buyer, seller, and relocation services. Call (702) 718-0043.",
    url: "https://www.suncityvegas.com/",
    siteName: "Sun City Summerlin 55+ Real Estate | Homes by Dr. Jan Duffy",
    images: [
      {
        url: "https://www.suncityvegas.com/images/hero/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "Sun City Summerlin Del Webb 55+ golf course community with mountain views in Las Vegas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sun City Summerlin Homes for Sale | Las Vegas 55+ Community | Dr. Jan Duffy",
    description:
      "Find your dream home in Sun City Summerlin, Las Vegas' premier 55+ community. Buyer, seller, and relocation services. Call (702) 718-0043.",
    images: ["/images/hero/hero-bg.jpg"],
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <StickyBrowseBar />
      <main id="main-content" className="pt-16 md:pt-20">
        <Hero />

        <RealScoutListings h2Text="Browse Homes for Sale in Sun City Summerlin | Las Vegas 55+ Community" />
        <CalendlyAfterListings />

        <CourseBrowseSection />
        <FairwayHomesSection />

        {/* Featured Listing Section - Enable in component when listing is available */}
        <FeaturedListingSection />
        {/* Explore Community Section - Prominent internal linking for sitelinks */}
        <ExploreCommunitySection />
        <ServicesAeoSection />
        <AeoBuyerAnswersSection />
        <HyperlocalProofSection />
        {/* Market Statistics */}
        <MarketStatsSection />
        {/* Market Insights - Latest Real Estate News */}
        <MarketInsights limit={3} />
        <ProblemSection />
        <SolutionSection />
        <ValuePropsSection />
        <TestimonialSection />
        <RecCentersLifestyleSection />
        <AmenitiesPreviewSection />
        <NearbyAmenitiesSection />
        <HomeCollectionsSection />
        <FlyersSection />
        <VirtualTours />
        <Testimonials />
        <MortgageCalculator />
        <QuickFAQ />
        <AboutAgentSection />
        <FinalCTASection />
      </main>
      <FaqJsonLd faqs={homepageFaqs} />
    </>
  );
}
