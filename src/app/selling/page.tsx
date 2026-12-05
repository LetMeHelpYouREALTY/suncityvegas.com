import type { Metadata } from "next";
import Navbar from "@components/navbar";
import Breadcrumbs from "@components/Breadcrumbs";
import PageHero from "@components/PageHero";
import Link from "next/link";
import ScrollAnimation from "@components/scroll-animation";
import ScheduleTour from "@components/ScheduleTour";
import { Button } from "@components/ui/button";
import RealScoutListings from "@components/RealScoutListings";
import CalendlyAfterListings from "@components/CalendlyAfterListings";
import { pageHeroImages } from "@/lib/page-heroes";
import { siteConfig } from "@/lib/site-config";
import AeoLeadAnswer from "@components/AeoLeadAnswer";
import { Phone, DollarSign, TrendingUp, Clock, Shield, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Sell Your Sun City Summerlin Home | Expert Real Estate Services | Dr. Jan Duffy",
  description:
    "Sell your Sun City Summerlin home in Las Vegas with Dr. Jan Duffy. Pricing, marketing, and negotiation for this 55+ community. Free valuation. Call (702) 718-0043.",
  alternates: {
    canonical: "https://www.suncityvegas.com/selling",
  },
  openGraph: {
    title: "Sell Your Sun City Summerlin Home | Expert Real Estate Services",
    description:
      "Expert real estate services for selling your Sun City Summerlin home. Free valuation, professional marketing, and proven results.",
    url: "https://www.suncityvegas.com/selling",
    siteName: "Sun City Summerlin Homes for Sale | Dr. Jan Duffy",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sell Your Sun City Summerlin Home | Expert Real Estate Services",
    description: "Expert pricing, marketing, and negotiation for Sun City Summerlin sellers.",
  },
};

const services = [
  {
    icon: <DollarSign className="w-8 h-8" />,
    title: "Free Home Valuation",
    description:
      "Get an accurate market analysis of your Sun City Summerlin home's value based on recent sales, current market conditions, and comparable properties.",
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "Strategic Pricing",
    description:
      "Price your home competitively to maximize value while ensuring a timely sale. We analyze market trends and buyer behavior in the 55+ community.",
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: "Fast, Efficient Process",
    description:
      "Streamlined selling process designed for active adults. We handle the details so you can focus on your next chapter.",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Expert Negotiation",
    description:
      "Protect your interests with skilled negotiation. We work to get you the best terms and price for your Sun City Summerlin home.",
  },
];

const sellingSteps = [
  {
    step: "1",
    title: "Free Home Valuation",
    description: "Schedule a consultation to get your home's current market value.",
  },
  {
    step: "2",
    title: "Marketing Strategy",
    description: "Professional photography, staging advice, and targeted marketing to reach qualified buyers.",
  },
  {
    step: "3",
    title: "Showings & Offers",
    description: "We coordinate showings and help you evaluate offers from serious buyers.",
  },
  {
    step: "4",
    title: "Closing Support",
    description: "Expert guidance through inspections, negotiations, and closing to ensure a smooth transaction.",
  },
];

const sellingWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.suncityvegas.com/selling",
  name: "Sell Your Sun City Summerlin Home | Expert Real Estate Services | Dr. Jan Duffy",
  description:
    "Sell your Sun City Summerlin home with confidence. Expert pricing, marketing, and negotiation from Dr. Jan Duffy, your local Sun City specialist.",
  url: "https://www.suncityvegas.com/selling",
};

export default function SellingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(sellingWebPageSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main className="pt-16 md:pt-20 min-h-screen bg-white">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Selling", href: "/selling" },
          ]}
        />

                <PageHero
          title="Sell Your Sun City Summerlin Home with Confidence"
          subtitle="Expert real estate services tailored for Sun City Summerlin sellers. Get your free home valuation and discover how we can help you achieve your selling goals."
          imageSrc={pageHeroImages["selling"].src}
          imageAlt={pageHeroImages["selling"].alt}
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-[#1C1917] hover:bg-[#1C1917]/90 text-white min-h-[48px]">
              <Link href="/home-value">Get Free Valuation</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10 min-h-[48px]">
              <a href={siteConfig.phoneHref}>
                <Phone className="w-5 h-5 mr-2" aria-hidden />
                Call {siteConfig.phoneDisplay}
              </a>
            </Button>
          </div>
          <p className="mt-4 text-sm text-white/90">
            Licensed since 2008 · Listing consultation with Dr. Jan Duffy ·{' '}
            <Link href="/schedule" className="underline underline-offset-2 hover:text-white">
              Book a seller consult
            </Link>
          </p>
        </PageHero>

        <section className="py-10 bg-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <AeoLeadAnswer
              question="How do I sell a home in Sun City Summerlin ZIP 89134?"
              answer={`${siteConfig.agent.name} prices against recent 55+ comps inside Sun City Summerlin, reviews HOA resale documents early, and markets to age-qualified buyers who already want Del Webb living—not a generic Las Vegas listing blast. Start with a free valuation, then confirm dues, assessments, and village rules before you list.`}
              nextStepHref="/home-value"
              nextStepLabel="Get a free Sun City Summerlin valuation"
            />
          </div>
        </section>

        {/* Seller conversion strip — before inventory distraction */}
        <section className="border-b border-[#B8A078]/20 bg-[#F7F6F4] py-8">
          <div className="container mx-auto px-4">
            <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
              <div>
                <h2 className="font-playfair text-xl font-bold text-[#1C1917] md:text-2xl">
                  Start with a Sun City Summerlin pricing consult
                </h2>
                <p className="mt-1 text-[#141210]">
                  Recent comps for golf-course lots, single-story plans, and updated kitchens in ZIP {siteConfig.zip}.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Button asChild className="min-h-[48px] bg-[#1C1917] text-white hover:bg-[#1C1917]/90">
                  <Link href="/home-value">Free home value</Link>
                </Button>
                <ScheduleTour
                  variant="outline"
                  size="lg"
                  className="min-h-[48px] border-2 border-[#1C1917] text-[#1C1917]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <ScrollAnimation>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#1C1917] mb-4 text-center font-playfair">
                  Why Choose Dr. Jan Duffy to Sell Your Home?
                </h2>
                <p className="text-lg text-[#141210] text-center mb-12 max-w-2xl mx-auto">
                  As a Sun City Summerlin specialist, I understand the unique market dynamics of this 55+ community and how to position your home for maximum appeal.
                </p>
              </ScrollAnimation>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                {services.map((service, index) => (
                  <ScrollAnimation key={index} delay={index * 100}>
                    <div className="bg-[#F7F6F4] rounded-lg p-6 md:p-8 h-full">
                      <div className="text-[#1C1917] mb-4">{service.icon}</div>
                      <h3 className="text-xl md:text-2xl font-bold text-[#1C1917] mb-3 font-playfair">
                        {service.title}
                      </h3>
                      <p className="text-[#141210] leading-relaxed">{service.description}</p>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Selling Process */}
        <section className="py-12 md:py-16 lg:py-20 bg-[#F7F6F4]">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <ScrollAnimation>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#1C1917] mb-4 text-center font-playfair">
                  Our Selling Process
                </h2>
                <p className="text-lg text-[#141210] text-center mb-12 max-w-2xl mx-auto">
                  A straightforward, stress-free approach designed for active adults selling in Sun City Summerlin.
                </p>
              </ScrollAnimation>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {sellingSteps.map((step, index) => (
                  <ScrollAnimation key={index} delay={index * 100}>
                    <div className="bg-white rounded-lg p-6 shadow-md h-full">
                      <div className="w-12 h-12 rounded-full bg-[#1C1917] text-white flex items-center justify-center text-xl font-bold mb-4">
                        {step.step}
                      </div>
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">
                        {step.title}
                      </h3>
                      <p className="text-[#141210] leading-relaxed">{step.description}</p>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Market Insights */}
        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <ScrollAnimation>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#1C1917] mb-6 text-center font-playfair">
                  Sun City Summerlin Market Insights
                </h2>
              </ScrollAnimation>

              <div className="bg-[#F7F6F4] rounded-lg p-8 md:p-12">
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-[#57534E] flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-[#141210] font-semibold mb-1">Strong Buyer Demand</p>
                      <p className="text-[#141210]">
                        The 55+ active adult market in Las Vegas remains strong, with steady demand for Sun City Summerlin homes.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-[#57534E] flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-[#141210] font-semibold mb-1">Competitive Pricing</p>
                      <p className="text-[#141210]">
                        Homes priced correctly for the current market typically sell within 30-60 days in Sun City Summerlin.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-[#57534E] flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-[#141210] font-semibold mb-1">Premium Features Matter</p>
                      <p className="text-[#141210]">
                        Golf course views, updated kitchens, and single-story layouts command premium prices in this community.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-[#57534E] flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-[#141210] font-semibold mb-1">Expert Marketing</p>
                      <p className="text-[#141210]">
                        Professional photography, virtual tours, and targeted marketing to 55+ buyers maximize your home's visibility.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-16 lg:py-20 bg-[#1C1917] text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <ScrollAnimation>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 font-playfair">
                  Ready to Sell Your Sun City Summerlin Home?
                </h2>
                <p className="mb-2 text-lg md:text-xl opacity-90">
                  Get your free home valuation and a listing plan built for ZIP {siteConfig.zip}.
                </p>
                <p className="mb-8 text-sm italic text-white/80">
                  “Her deep knowledge of the market… made all the difference.” — Mike S.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="bg-white text-[#1C1917] hover:bg-white/90 min-h-[48px]">
                    <Link href="/home-value">Get Free Valuation</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10 min-h-[48px]">
                    <a href={siteConfig.phoneHref}>
                      <Phone className="w-5 h-5 mr-2" aria-hidden />
                      Call {siteConfig.phoneDisplay}
                    </a>
                  </Button>
                </div>
                <div className="mt-6 flex justify-center">
                  <ScheduleTour
                    size="lg"
                    className="min-h-[48px] border border-white/40 bg-transparent text-white hover:bg-white/10"
                  />
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        <RealScoutListings h2Text="Homes for Sale in Sun City Summerlin | Selling" />
        <CalendlyAfterListings />
</main>
</>
  );
}
