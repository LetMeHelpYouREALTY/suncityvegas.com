import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@components/navbar";
import Footer from "@components/footer";
import LocalVisitSection from "@components/LocalVisitSection";
import Breadcrumbs from "@components/Breadcrumbs";
import PageHero from "@components/PageHero";
import YouTubeEmbed from "@components/YouTubeEmbed";
import { Button } from "@components/ui/button";
import { Phone, Calendar, ArrowRight } from "lucide-react";
import ScrollAnimation from "@components/scroll-animation";
import RealScoutListings from "@components/RealScoutListings";
import CalendlyAfterListings from "@components/CalendlyAfterListings";
import Script from "next/script";

/** Replace with your YouTube video ID (from youtube.com/watch?v=VIDEO_ID) */
const YOUTUBE_VIDEO_ID = "";

export const metadata: Metadata = {
  title: "Selling a Home in Sun City Summerlin: Timing, Pricing, and Updates (2026)",
  description:
    "When to sell, how to price, and which updates actually pay off in Sun City Summerlin. Expert selling advice from Dr. Jan Duffy.",
  alternates: {
    canonical: "https://www.suncityvegas.com/blog/selling-home-sun-city-summerlin",
  },
  openGraph: {
    title: "Selling a Home in Sun City Summerlin: Timing, Pricing, and Updates (2026)",
    description:
      "Timing, pricing, and updates that actually pay off when selling in Sun City Summerlin. Real advice from a 30-year Las Vegas expert.",
    url: "https://www.suncityvegas.com/blog/selling-home-sun-city-summerlin",
    siteName: "Sun City Summerlin Homes for Sale | Dr. Jan Duffy",
    locale: "en_US",
    type: "article",
    publishedTime: "2026-01-27T00:00:00Z",
    modifiedTime: "2026-12-05T00:00:00Z",
    authors: ["Dr. Jan Duffy"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Selling a Home in Sun City Summerlin: Timing, Pricing, and Updates (2026)",
    description: "Timing, pricing, and updates that pay off when selling in Sun City Summerlin.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the best time of year to sell a home in Sun City Summerlin (89134)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Late winter through late spring and much of fall often draw strong buyer activity in zip code 89134, when weather is comfortable for showings and snowbird buyers are active. Summer can still sell, but list price and presentation matter more in peak heat. Dr. Jan Duffy tracks current days-on-market by floor plan before you pick a list date.",
      },
    },
    {
      "@type": "Question",
      name: "Should I do a full kitchen remodel before selling in Sun City Summerlin?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually no. Full luxury remodels rarely return dollar-for-dollar in this 1989–2002 housing stock. Fresh paint, clean flooring, updated lighting, and a functional kitchen with neutral counters and hardware typically perform better. Price the home for its age and condition, then let buyers who want a custom kitchen choose that project after closing.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to sell a home in Sun City Summerlin?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Well-priced, well-presented homes often go under contract in a few weeks, but timing varies by season, floor plan, golf-course vs interior lot, and how the home compares to recent closed sales. Overpriced listings can sit for months. A local listing agent should show you median days on market for homes similar to yours before you list.",
      },
    },
    {
      "@type": "Question",
      name: "What HOA documents must sellers disclose in Sun City Summerlin?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Buyers and lenders expect current HOA resale documents, including rules, fee amounts, any pending or approved special assessments, and age-restriction confirmations. Outstanding fines, unpaid dues, or unapproved exterior changes can delay closing. Gather HOA statements early and resolve open violations before photos and showings begin.",
      },
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Selling a Home in Sun City Summerlin: Timing, Pricing, and Updates That Actually Pay Off",
  description:
    "When to sell, how to price, and which updates actually pay off when selling a home in Sun City Summerlin.",
  datePublished: "2026-01-27T00:00:00Z",
  dateModified: "2026-12-05T00:00:00Z",
  author: {
    "@type": "Person",
    name: "Dr. Jan Duffy",
    url: "https://www.suncityvegas.com/about",
  },
  publisher: {
    "@type": "Organization",
    name: "Sun City Summerlin Homes for Sale | Dr. Jan Duffy",
    logo: { "@type": "ImageObject", url: "https://www.suncityvegas.com/images/logo/logo.jpg" },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://www.suncityvegas.com/blog/selling-home-sun-city-summerlin",
  },
  mainEntity: {
    "@type": "FAQPage",
    mainEntity: faqSchema.mainEntity,
  },
};

export default function SellingHomeSunCitySummerlinPage() {
  return (
    <>
      <Navbar />
      <Breadcrumbs
        items={[
          { label: "Sun City Summerlin", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: "Selling a Home in Sun City Summerlin", href: "/blog/selling-home-sun-city-summerlin" },
        ]}
      />
      <main className="pt-16 md:pt-20">
        <PageHero
          title="Selling a Home in Sun City Summerlin: Timing, Pricing, and Updates That Actually Pay Off (2026)"
          imageSrc="/images/blog/selling-home-hero.jpg"
          imageAlt="Selling a staged single-story home in Sun City Summerlin, Las Vegas"
          align="left"
        >
          <div className="flex flex-wrap items-center gap-4 text-gray-100">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <time dateTime="2026-12-05">December 5, 2026</time>
            </div>
            <span>•</span>
            <span>By Dr. Jan Duffy</span>
          </div>
        </PageHero>

        <RealScoutListings h2Text="Homes for Sale in Sun City Summerlin | Selling Home Sun City Summerlin" />
        <CalendlyAfterListings />


        <section className="py-8 md:py-12 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {YOUTUBE_VIDEO_ID && (
                <div className="mb-8">
                  <YouTubeEmbed
                    videoId={YOUTUBE_VIDEO_ID}
                    title="Selling a Home in Sun City Summerlin: Timing, Pricing, and Updates That Actually Pay Off"
                  />
                </div>
              )}
              <ScrollAnimation>
                <div className="prose prose-lg max-w-none text-[#141210]">
                  <p className="text-lg leading-relaxed mb-4">
                    Thinking of selling your Sun City Summerlin home? In this guide we cover the best time to list, how to price for today&apos;s market, and which updates actually pay off (and which don&apos;t)—so you sell faster and keep more in your pocket.
                  </p>
                  <p className="mb-6">
                    For the full picture, see the{" "}
                    <Link href="/flyers/sun-city-summerlin-guide" className="text-[#1C1917] font-semibold hover:text-[#57534E] underline">
                      Sun City Summerlin Complete Community Guide
                    </Link>
                    , or{" "}
                    <Link href="/schedule" className="text-[#1C1917] font-semibold hover:text-[#57534E] underline">
                      book a 55+ strategy call
                    </Link>
                    {" "}with Dr. Jan Duffy to get a free home value estimate and a selling plan tailored to your situation.
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={100}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                  <Link
                    href="/flyers/sun-city-summerlin-guide"
                    className="bg-[#F7F6F4] rounded-lg p-6 hover:shadow-lg transition-shadow border border-[#1C1917]/20 flex items-center gap-4"
                  >
                    <span className="text-[#1C1917] font-semibold flex items-center gap-2">
                      Read the full guide <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                  <Link
                    href="/schedule"
                    className="bg-[#1C1917] text-white rounded-lg p-6 hover:bg-[#7a5335] transition-colors flex items-center gap-4"
                  >
                    <span className="font-semibold flex items-center gap-2">
                      Book a 55+ Strategy Call <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        <div className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <ScrollAnimation>
                <div className="prose prose-lg max-w-none text-[#141210] mb-12">
                  <p className="text-xl md:text-2xl font-semibold text-[#1C1917] leading-relaxed mb-6">
                    Selling in Sun City Summerlin is different from selling a generic Las Vegas resale. Buyers are overwhelmingly 55+ active adults comparing your home to dozens of similar Del Webb floor plans—often on the same street. Pricing, prep, and HOA transparency matter as much as granite counters.
                  </p>
                  <p className="text-lg leading-relaxed">
                    I list and sell homes throughout zip code 89134 from my office at 9406 Del Webb Blvd. Call or text (702) 718-0043 for a walk-through and a pricing strategy built from recent closed sales—not online guesses.
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={100}>
                <nav className="bg-[#F7F6F4] rounded-lg p-6 md:p-8 mb-12 border-l-4 border-[#1C1917]">
                  <h2 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Table of Contents</h2>
                  <ol className="space-y-2 text-[#141210] list-decimal list-inside">
                    <li><a href="#best-months" className="text-[#1C1917] hover:text-[#57534E] underline">Best listing months in 89134</a></li>
                    <li><a href="#pricing-comps" className="text-[#1C1917] hover:text-[#57534E] underline">Pricing with recent comps</a></li>
                    <li><a href="#updates-pay" className="text-[#1C1917] hover:text-[#57534E] underline">Updates that pay off</a></li>
                    <li><a href="#updates-skip" className="text-[#1C1917] hover:text-[#57534E] underline">Updates that rarely pay</a></li>
                    <li><a href="#staging" className="text-[#1C1917] hover:text-[#57534E] underline">Staging for 55+ buyers</a></li>
                    <li><a href="#hoa-disclosure" className="text-[#1C1917] hover:text-[#57534E] underline">HOA disclosure and compliance</a></li>
                    <li><a href="#lot-pricing" className="text-[#1C1917] hover:text-[#57534E] underline">Golf-course vs interior lot pricing</a></li>
                    <li><a href="#listing-agent" className="text-[#1C1917] hover:text-[#57534E] underline">Working with a Sun City Summerlin listing agent</a></li>
                    <li><a href="#timeline" className="text-[#1C1917] hover:text-[#57534E] underline">Typical selling timeline</a></li>
                    <li><a href="#faq" className="text-[#1C1917] hover:text-[#57534E] underline">Frequently asked questions</a></li>
                  </ol>
                </nav>
              </ScrollAnimation>

              <ScrollAnimation delay={150}>
                <section id="best-months" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Best listing months in zip code 89134
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Sun City Summerlin sits at roughly 3,000 feet elevation in northwest Summerlin. That means comfortable showings in late winter, spring, and fall—and more reliance on strong photos and pricing in summer afternoons.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Seasonal buyer patterns</h3>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    January through May often brings relocations from colder states and buyers who want to settle before summer travel. September through November can be strong again when snowbirds preview homes before winter. December and deep summer are not impossible months to sell, but you should expect fewer walk-throughs per week unless your price stands out against active competition.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Personal timing vs market timing</h3>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    The &quot;right&quot; month also depends on your next home, tax planning, and estate plans. If you must sell in a slower window, invest in prep and price to the current micro-market—same floor plan, same golf vs interior position—rather than waiting for a seasonal bump that may not match your life schedule.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={200}>
                <section id="pricing-comps" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    How to price using recent comps (not guesswork)
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Online estimates do not understand golf frontage, extended patio upgrades, or which Del Webb models buyers are chasing this quarter. Accurate pricing starts with closed sales in the MLS—not active list prices that may never sell.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Build a true comp set</h3>
                  <ul className="list-disc pl-6 space-y-2 text-lg text-[#141210] mb-6">
                    <li>Same or closest floor plan name and square footage band</li>
                    <li>Closed sales within the last 90 days when possible; adjust for longer windows if inventory is thin</li>
                    <li>Same lot type: golf-side, water feature, cul-de-sac, or standard interior</li>
                    <li>Condition adjustments for roof age, HVAC replacement, flooring, and pool/spa if applicable</li>
                  </ul>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Adjustments buyers actually make</h3>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    In 55+ communities, buyers discount unknown roof and HVAC years, dated baths, and dark interiors—even when the HOA amenities are spectacular. They pay premiums for move-in presentation, extended covered patios, and views toward Red Rock or fairways when the home backs correctly.
                  </p>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    I prepare a seller net sheet and a comp narrative before we choose list price so you see how each $10,000 in price affects showings and time on market. See also{" "}
                    <Link href="/blog/what-55-buyers-spend-sun-city-summerlin" className="text-[#1C1917] font-semibold underline hover:text-[#57534E]">
                      what buyers budget monthly
                    </Link>
                    —payment comfort affects how high they can go on purchase price.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={250}>
                <section id="updates-pay" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Updates that usually pay off before you list
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-[#1C1917] mb-3 font-playfair">Paint and lighting</h3>
                      <p className="text-lg leading-relaxed text-[#141210]">
                        Neutral warm paint, bright LED bulbs, and clean fixtures make 1989–2002 interiors feel maintained without a full remodel. Focus on entry, great room, and primary suite—where 55+ buyers decide in the first five minutes.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#1C1917] mb-3 font-playfair">Flooring</h3>
                      <p className="text-lg leading-relaxed text-[#141210]">
                        Replace stained carpet in living areas with quality laminate or tile consistent with neighborhood expectations. Bedrooms can sometimes stay carpeted if clean, but main living zones sell the lifestyle.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#1C1917] mb-3 font-playfair">HVAC service and disclosure</h3>
                      <p className="text-lg leading-relaxed text-[#141210]">
                        Service the system, change filters, and document age on the seller disclosure. If the unit is near end of life, buyers will negotiate—better to price for reality than surprise them at inspection.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#1C1917] mb-3 font-playfair">Kitchen refresh (not rebuild)</h3>
                      <p className="text-lg leading-relaxed text-[#141210]">
                        Painted or refaced cabinets, new hardware, quartz or laminate counters in neutral tones, and a working dishwasher often beat a $80,000 gut job. Leave room in the price for the buyer who wants their own chef&apos;s kitchen.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#1C1917] mb-3 font-playfair">Curb and desert landscaping</h3>
                      <p className="text-lg leading-relaxed text-[#141210]">
                        HOA standards expect tidy front yards. Trim, rock refresh, and a simple pot at the entry photograph well and signal that maintenance has been handled.
                      </p>
                    </div>
                  </div>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={300}>
                <section id="updates-skip" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Updates that rarely pay off pre-sale
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Sun City Summerlin buyers compare value across thousands of similar homes. Spending like a custom suburban rebuild rarely returns full cost on closing day.
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-lg text-[#141210] mb-4">
                    <li>Full luxury kitchen or bath remodels priced for high-end Summerlin new construction</li>
                    <li>Room additions that do not match original Del Webb rooflines or HOA design rules</li>
                    <li>Over-improving beyond the ceiling for your specific floor plan and lot type</li>
                    <li>Pool or spa installs where nearby comps do not support the spend</li>
                  </ul>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    If you have already completed major upgrades for your own enjoyment, we market them—but if you are prepping solely to sell, ask for a ROI conversation before signing contractor bids.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={350}>
                <section id="staging" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Staging for 55+ buyers
                  </h2>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Clarity over clutter</h3>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Buyers want to see single-story flow, wide doorways, and room for hobbies—not decades of furniture. Edit dining and office areas so traffic paths are obvious.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Highlight lifestyle rooms</h3>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Stage the extended patio as outdoor living—table, chairs, shade. Many Sun City buyers plan morning coffee and sunset time outside six months of the year.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Professional photos matter</h3>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    Most buyers preview on mobile before they drive Del Webb Boulevard. Twilight or fairway views, when accurate, belong in the gallery—along with honest shots of roof and mechanicals you are disclosing up front.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={400}>
                <section id="hoa-disclosure" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    HOA disclosure and compliance
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Sun City Summerlin HOA covers guard-gated entries, recreation campuses, and community standards. Buyers receive resale packages outlining fees (approximately $165/month, subject to change), rules, and assessments.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Before you go live on the MLS</h3>
                  <ul className="list-disc pl-6 space-y-2 text-lg text-[#141210] mb-4">
                    <li>Pay any outstanding HOA dues and resolve violation letters</li>
                    <li>Confirm approved paint colors and desert landscaping match records</li>
                    <li>Disclose golf membership status—membership is separate from HOA</li>
                    <li>Gather age-restriction and occupancy rules for out-of-state heirs helping you sell</li>
                  </ul>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    For a deeper fee breakdown, read{" "}
                    <Link href="/blog/sun-city-summerlin-hoa-fees" className="text-[#1C1917] font-semibold underline hover:text-[#57534E]">
                      Sun City Summerlin HOA fees
                    </Link>
                    .
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={450}>
                <section id="lot-pricing" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Golf-course lots vs interior lots
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Premium lots along Palm Valley, Highland Falls, or Eagle Crest can command higher prices—but only when backs, easements, and privacy match buyer expectations. A loud cart path or maintenance easement reduces value even with a green view.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Interior and standard lots</h3>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Interior lots trade on floor plan, condition, and proximity to recreation centers. They remain the volume of sales in 89134; pricing must be tight because substitutes are abundant.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Marketing the view honestly</h3>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    Describe mountain or fairway views accurately in the MLS. Mislabeled &quot;golf course&quot; positions erode trust and trigger renegotiation after the buyer walks the backyard.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={500}>
                <section id="listing-agent" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Working with a Sun City Summerlin listing agent
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    A local listing agent should tour your home, compare it to active inventory, explain showings logistics at guarded gates, and market to relocation buyers—not only locals. Generic Las Vegas agents sometimes misprice Del Webb models because they lack floor-plan history.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">What I provide sellers</h3>
                  <ul className="list-disc pl-6 space-y-2 text-lg text-[#141210] mb-4">
                    <li>Comp analysis with adjustment notes you can read before signing the listing agreement</li>
                    <li>Prep checklist prioritized by return on investment</li>
                    <li>Professional photography and MLS copy written for 55+ search behavior</li>
                    <li>Negotiation experience with inspection items common in 1989–2002 homes</li>
                    <li>Coordination with HOA resale document vendors and title</li>
                  </ul>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    Explore{" "}
                    <Link href="/services/sellers-agent-services" className="text-[#1C1917] font-semibold underline hover:text-[#57534E]">
                      listing services
                    </Link>
                    {" "}or call Dr. Jan Duffy at (702) 718-0043—9406 Del Webb Blvd, Las Vegas, NV 89134.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={550}>
                <section id="timeline" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Typical selling timeline
                  </h2>
                  <ol className="space-y-4 text-lg text-[#141210] list-decimal list-inside">
                    <li><strong className="text-[#1C1917]">Consultation and pricing (1–2 weeks):</strong> Walk-through, comps, prep plan, and net sheet.</li>
                    <li><strong className="text-[#1C1917]">Prep and photography (2–4 weeks):</strong> Paint, flooring, repairs, staging, and media.</li>
                    <li><strong className="text-[#1C1917]">Active on market:</strong> Showings and feedback; average time under contract varies by price band and season.</li>
                    <li><strong className="text-[#1C1917]">Under contract (35–45+ days typical):</strong> Inspection, HOA docs, appraisal, and buyer loan processing.</li>
                    <li><strong className="text-[#1C1917]">Closing:</strong> Sign at title; proceeds wired per your instructions.</li>
                  </ol>
                  <p className="text-lg leading-relaxed text-[#141210] mt-6">
                    If you are buying another home in Sun City Summerlin or elsewhere in Las Vegas, we can coordinate closings so you are not double-moving furniture in July heat.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={600}>
                <section id="faq" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-8 font-playfair">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-8">
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">
                        What is the best time of year to sell a home in Sun City Summerlin (89134)?
                      </h3>
                      <p className="text-[#141210] leading-relaxed">
                        Late winter through late spring and much of fall often draw strong buyer activity when showings are comfortable and relocation buyers are active. Summer listings can still succeed with sharp pricing and excellent photos. I review current days-on-market for your floor plan before we choose a list date.
                      </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">
                        Should I do a full kitchen remodel before selling?
                      </h3>
                      <p className="text-[#141210] leading-relaxed">
                        Usually no—full luxury remodels rarely return dollar-for-dollar here. Fresh paint, flooring, lighting, and a functional kitchen with neutral finishes typically outperform a gut renovation. Price for age and condition; let the next owner customize if they want a chef&apos;s kitchen.
                      </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">
                        How long does it take to sell a home in Sun City Summerlin?
                      </h3>
                      <p className="text-[#141210] leading-relaxed">
                        Well-priced, well-presented homes often receive offers within a few weeks, but timing depends on season, floor plan, lot type, and competition. Overpriced homes can sit for months. We track closed sales similar to yours—not hopeful list prices—when setting expectations.
                      </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">
                        What HOA items must sellers disclose?
                      </h3>
                      <p className="text-[#141210] leading-relaxed">
                        Buyers expect current HOA resale documents, fee amounts, pending assessments, and confirmation of 55+ occupancy rules. Unpaid dues, fines, or unapproved exterior changes can delay or kill a deal. Resolve violations and order resale packages early in the process.
                      </p>
                    </div>
                  </div>
                </section>
              </ScrollAnimation>
            </div>
          </div>
        </div>

        <section className="py-12 md:py-16 bg-[#1C1917] text-white" aria-label="CTA">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <ScrollAnimation>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 font-playfair">
                  Get a Selling Plan That Pays Off
                </h2>
                <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed">
                  Schedule a 55+ strategy call with Dr. Jan Duffy for a free home value estimate, timing advice, and a plan that focuses on updates that actually pay off when you sell.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a
                    href="tel:7027180043"
                    className="flex items-center justify-center gap-2 px-8 py-4 bg-[#C9A962] text-[#141210] rounded-md font-semibold hover:bg-[#C9A962]/90 transition-colors min-h-[48px] touch-manipulation"
                  >
                    <Phone className="w-5 h-5" />
                    Call/Text: (702) 718-0043
                  </a>
                  <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10 min-h-[48px] px-6">
                    <Link href="/schedule">Book a 55+ Strategy Call</Link>
                  </Button>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>
        <Script
          id="faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema).replaceAll("<", "\\u003c"),
          }}
        />
        <Script
          id="article-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema).replaceAll("<", "\\u003c"),
          }}
        />
      </main>
      <LocalVisitSection heading="List your Sun City Summerlin home from this Maps pin" />
      <Footer />
    </>
  );
}