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
  title: "What 55+ Buyers Actually Spend Each Month in Sun City Summerlin (2026)",
  description:
    "Real monthly costs for 55+ buyers in Sun City Summerlin: HOA fees, utilities, property taxes, and more. Budget accurately with Dr. Jan Duffy.",
  alternates: {
    canonical: "https://www.suncityvegas.com/blog/what-55-buyers-spend-sun-city-summerlin",
  },
  openGraph: {
    title: "What 55+ Buyers Actually Spend Each Month in Sun City Summerlin (2026)",
    description:
      "HOA, utilities, taxes, and total monthly costs for Sun City Summerlin 55+ buyers. No surprises—plan your budget with real numbers.",
    url: "https://www.suncityvegas.com/blog/what-55-buyers-spend-sun-city-summerlin",
    siteName: "Sun City Summerlin Homes for Sale | Dr. Jan Duffy",
    locale: "en_US",
    type: "article",
    publishedTime: "2026-01-27T00:00:00Z",
    modifiedTime: "2026-12-05T00:00:00Z",
    authors: ["Dr. Jan Duffy"],
  },
  twitter: {
    card: "summary_large_image",
    title: "What 55+ Buyers Actually Spend Each Month in Sun City Summerlin (2026)",
    description: "HOA, utilities, taxes—real monthly costs for 55+ buyers in Sun City Summerlin.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the monthly HOA fee in Sun City Summerlin?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Sun City Summerlin master HOA is approximately $165 per month (subject to change). That fee covers guard-gated entries, recreation campuses, pools, fitness areas, and community landscaping—not individual yard maintenance inside your lot lines. Golf play requires a separate Golf Summerlin membership.",
      },
    },
    {
      "@type": "Question",
      name: "How much are utilities for a typical Sun City Summerlin home?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most single-story homes in the 1,400–2,400 sq ft range see combined electric, gas, water, sewer, and trash in a rough band of $250–$450 per month depending on season, pool/spa equipment, and thermostat habits. Summer cooling drives the high end; winter months are usually lower.",
      },
    },
    {
      "@type": "Question",
      name: "How are property taxes calculated for Sun City Summerlin homes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nevada property tax is based on assessed value with caps and exemptions that vary by owner occupancy and age. Clark County bills annually but many owners pay through escrow monthly. Your exact rate depends on purchase price, assessed value, and applicable abatements—verify with the county assessor and your lender before you offer.",
      },
    },
    {
      "@type": "Question",
      name: "Is golf included in the Sun City Summerlin HOA fee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. HOA covers community recreation and gates; Golf Summerlin memberships are optional and priced separately for Palm Valley, Highland Falls, and Eagle Crest. Budget golf only if you plan to play regularly—many residents enjoy recreation centers and clubs without a golf contract.",
      },
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "What 55+ Buyers Actually Spend Each Month in Sun City Summerlin (HOA, utilities, taxes)",
  description:
    "Real monthly costs for 55+ buyers in Sun City Summerlin: HOA fees, utilities, property taxes, and more.",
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
    "@id": "https://www.suncityvegas.com/blog/what-55-buyers-spend-sun-city-summerlin",
  },
  mainEntity: {
    "@type": "FAQPage",
    mainEntity: faqSchema.mainEntity,
  },
};

export default function What55BuyersSpendPage() {
  return (
    <>
      <Navbar />
      <Breadcrumbs
        items={[
          { label: "Sun City Summerlin", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: "What 55+ Buyers Spend Each Month", href: "/blog/what-55-buyers-spend-sun-city-summerlin" },
        ]}
      />
      <main className="pt-16 md:pt-20">
        <PageHero
          title="What 55+ Buyers Actually Spend Each Month in Sun City Summerlin (2026)"
          imageSrc="/images/blog/monthly-budget-hero.jpg"
          imageAlt="Monthly housing costs for 55+ buyers in Sun City Summerlin, Las Vegas"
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

        <RealScoutListings h2Text="Homes for Sale in Sun City Summerlin | What 55 Buyers Spend Sun City Summerlin" />
        <CalendlyAfterListings />


        <section className="py-8 md:py-12 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {YOUTUBE_VIDEO_ID && (
                <div className="mb-8">
                  <YouTubeEmbed
                    videoId={YOUTUBE_VIDEO_ID}
                    title="What 55+ Buyers Actually Spend Each Month in Sun City Summerlin (HOA, utilities, taxes)"
                  />
                </div>
              )}
              <ScrollAnimation>
                <div className="prose prose-lg max-w-none text-[#141210]">
                  <p className="text-lg leading-relaxed mb-4">
                    Planning your budget? Here&apos;s what 55+ buyers actually spend each month in Sun City Summerlin: HOA fees (~$165/month), utilities (electric, gas, water, trash), property taxes, and optional costs like golf membership. We break it down so you can budget with real numbers—no surprises.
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
                    {" "}with Dr. Jan Duffy to discuss your budget and tour homes that fit your monthly target.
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
                    The mortgage payment is only part of the story. Sun City Summerlin buyers—many on fixed retirement income—need a clear picture of HOA dues, desert utilities, insurance, and the upkeep that 1989–2002 homes sometimes need.
                  </p>
                  <p className="text-lg leading-relaxed">
                    Figures below are planning estimates, not quotes. Your totals depend on square footage, pool/spa, golf membership, and how you cool the house in July. Meet me at 9406 Del Webb Blvd or call (702) 718-0043 to model your numbers on a specific listing.
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={100}>
                <nav className="bg-[#F7F6F4] rounded-lg p-6 md:p-8 mb-12 border-l-4 border-[#1C1917]">
                  <h2 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Table of Contents</h2>
                  <ol className="space-y-2 text-[#141210] list-decimal list-inside">
                    <li><a href="#hoa" className="text-[#1C1917] hover:text-[#57534E] underline">HOA fees (~$165/month)</a></li>
                    <li><a href="#utilities" className="text-[#1C1917] hover:text-[#57534E] underline">Utilities ranges</a></li>
                    <li><a href="#property-tax" className="text-[#1C1917] hover:text-[#57534E] underline">Property taxes in Nevada</a></li>
                    <li><a href="#golf" className="text-[#1C1917] hover:text-[#57534E] underline">Optional golf memberships</a></li>
                    <li><a href="#insurance" className="text-[#1C1917] hover:text-[#57534E] underline">Homeowners insurance</a></li>
                    <li><a href="#internet" className="text-[#1C1917] hover:text-[#57534E] underline">Internet and TV</a></li>
                    <li><a href="#maintenance" className="text-[#1C1917] hover:text-[#57534E] underline">Maintenance on 1989–2002 homes</a></li>
                    <li><a href="#sample-budgets" className="text-[#1C1917] hover:text-[#57534E] underline">Sample monthly budgets (estimates)</a></li>
                    <li><a href="#buyer-agent" className="text-[#1C1917] hover:text-[#57534E] underline">How a buyer agent helps before you offer</a></li>
                    <li><a href="#faq" className="text-[#1C1917] hover:text-[#57534E] underline">Frequently asked questions</a></li>
                  </ol>
                </nav>
              </ScrollAnimation>

              <ScrollAnimation delay={150}>
                <section id="hoa" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    HOA fees in Sun City Summerlin
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    The master HOA is approximately <strong className="text-[#1C1917]">$165 per month</strong> (subject to change). That payment funds guard-gated entries, three recreation campuses, pools, fitness centers, and maintenance of community common areas—not your private backyard.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">What HOA does not cover</h3>
                  <ul className="list-disc pl-6 space-y-2 text-lg text-[#141210] mb-4">
                    <li>Front-yard landscaping inside your lot (homeowner responsibility per CC&amp;Rs)</li>
                    <li>Interior repairs, roof replacement, and HVAC upgrades</li>
                    <li>Golf cart storage rules may apply—check current HOA guidelines</li>
                    <li>Golf Summerlin memberships and green fees</li>
                  </ul>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    Read the full breakdown in{" "}
                    <Link href="/blog/sun-city-summerlin-hoa-fees" className="text-[#1C1917] font-semibold underline hover:text-[#57534E]">
                      Sun City Summerlin HOA fees
                    </Link>
                    .
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={200}>
                <section id="utilities" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Utilities: typical monthly ranges
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    NV Energy electric bills spike in summer when single-story homes with older insulation run AC afternoon through evening. Southwest Gas covers heat and some appliances. Las Vegas Valley Water District bills water, sewer, and trash—often bundled on one statement.
                  </p>
                  <div className="bg-[#F7F6F4] rounded-lg p-6 md:p-8 mb-6 overflow-x-auto">
                    <table className="w-full text-left text-[#141210]">
                      <thead>
                        <tr className="border-b border-[#1C1917]/20">
                          <th className="pb-3 font-bold text-[#1C1917]">Utility</th>
                          <th className="pb-3 font-bold text-[#1C1917]">Estimated range</th>
                        </tr>
                      </thead>
                      <tbody className="text-lg">
                        <tr className="border-b border-gray-200"><td className="py-3">Electric (NV Energy)</td><td className="py-3">$120–$280+ / month seasonal</td></tr>
                        <tr className="border-b border-gray-200"><td className="py-3">Gas (Southwest Gas)</td><td className="py-3">$15–$60 / month</td></tr>
                        <tr className="border-b border-gray-200"><td className="py-3">Water / sewer / trash</td><td className="py-3">$80–$150 / month</td></tr>
                        <tr><td className="py-3 font-semibold text-[#1C1917]">Combined typical band</td><td className="py-3 font-semibold text-[#1C1917]">$250–$450 / month</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-sm text-[#57534E] mb-4">Estimates for planning only—your usage, pool pumps, and thermostat settings will differ.</p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Ways buyers lower utility shocks</h3>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    Programmable thermostats, newer HVAC equipment, and window coverings reduce summer peaks. When touring, ask for the seller&apos;s last 12 months of utility bills if available—it is more honest than guessing from square footage alone.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={250}>
                <section id="property-tax" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Property taxes in Nevada (Clark County)
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Nevada has no state income tax, but property tax still applies. Clark County assesses residential property annually; many owners pay monthly through an escrow account with their mortgage servicer.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">How to estimate before you buy</h3>
                  <ul className="list-disc pl-6 space-y-2 text-lg text-[#141210] mb-4">
                    <li>Start with the assessor&apos;s taxable value after your expected purchase price (not the 1989 original build value).</li>
                    <li>Ask about the 3% annual cap on primary residences and senior exemptions that may apply to you.</li>
                    <li>Divide the annual tax bill by 12 for a monthly budget line—often hundreds of dollars, not tens.</li>
                  </ul>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    A buyer agent should show you the current tax bill on any home you like and explain how a new purchase price resets assessments over time. I do that on every showing in 89134.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={300}>
                <section id="golf" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Optional Golf Summerlin memberships
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Sun City Summerlin includes four golf courses operated as Golf Summerlin—Palm Valley, Highland Falls, Eagle Crest, and the Trails. HOA dues do <em>not</em> include unlimited play.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Budgeting golf</h3>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Membership categories, initiation amounts, and monthly dues change. Serious golfers should request current Golf Summerlin pricing before they fall in love with a fairway lot. Casual players sometimes pay daily guest fees instead of carrying a full membership—compare both paths over a year of play.
                  </p>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    Many active adults use recreation centers, pickleball, and clubs without golf—do not assume you must buy a membership to enjoy Sun City Summerlin.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={350}>
                <section id="insurance" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Homeowners insurance
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Nevada homeowners policies vary by roof age, claims history, and optional coverage for jewelry or golf carts. Single-story Sun City homes often insure for a moderate monthly premium, but older roofs can push quotes higher until replaced.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Planning estimate</h3>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    Many buyers budget roughly <strong className="text-[#1C1917]">$80–$180 per month</strong> for homeowners insurance (estimate only—get quotes with the property address before you remove loan contingencies). Flood insurance is generally not required on standard lots here, but verify with your lender and insurer.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={400}>
                <section id="internet" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Internet, phone, and streaming
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    Fiber and cable providers serve most of Sun City Summerlin. Combined internet and TV packages often land around <strong className="text-[#1C1917]">$70–$150 per month</strong> depending on speed and bundles (estimate). Cell service is strong in northwest Summerlin; many retirees drop landlines entirely.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={450}>
                <section id="maintenance" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Maintenance for 1989–2002 Del Webb homes
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Even move-in ready homes need ongoing reserves. Roofs, water heaters, and AC compressors have finite lifespans in the desert.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Common reserve line items</h3>
                  <ul className="list-disc pl-6 space-y-2 text-lg text-[#141210] mb-4">
                    <li>HVAC service twice per year and eventual system replacement</li>
                    <li>Water heater or tankless maintenance</li>
                    <li>Pool/spa equipment if the home includes them</li>
                    <li>Exterior paint cycles approved by HOA color palettes</li>
                    <li>Desert landscaping refresh (rock, plants, irrigation drips)</li>
                  </ul>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    A simple rule: set aside <strong className="text-[#1C1917]">1% of home value per year</strong> as a maintenance reserve (estimate), adjusted up if inspection reports show an older roof or AC.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={500}>
                <section id="sample-budgets" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Sample monthly budgets (estimates only)
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-6">
                    These scenarios exclude the mortgage principal and interest—they cover carrying costs after you own the home. Numbers are rounded planning tools, not guarantees.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-[#F7F6F4] rounded-lg p-6 border border-[#1C1917]/20">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-4 font-playfair">~$400,000 home (estimate)</h3>
                      <ul className="space-y-2 text-[#141210]">
                        <li>HOA: ~$165</li>
                        <li>Utilities: ~$300</li>
                        <li>Property tax: ~$250–$350 (varies by assessment)</li>
                        <li>Insurance: ~$100</li>
                        <li>Internet: ~$90</li>
                        <li>Maintenance reserve: ~$330 (~1% annually)</li>
                        <li className="pt-2 font-bold text-[#1C1917]">Subtotal: ~$1,235–$1,335 / month (no golf)</li>
                      </ul>
                    </div>
                    <div className="bg-[#F7F6F4] rounded-lg p-6 border border-[#1C1917]/20">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-4 font-playfair">~$600,000 home (estimate)</h3>
                      <ul className="space-y-2 text-[#141210]">
                        <li>HOA: ~$165</li>
                        <li>Utilities: ~$350 (larger footprint / pool possible)</li>
                        <li>Property tax: ~$375–$500 (varies by assessment)</li>
                        <li>Insurance: ~$140</li>
                        <li>Internet: ~$100</li>
                        <li>Maintenance reserve: ~$500 (~1% annually)</li>
                        <li>Optional golf membership: ask Golf Summerlin for current dues</li>
                        <li className="pt-2 font-bold text-[#1C1917]">Subtotal: ~$1,630–$1,755 / month (no golf)</li>
                      </ul>
                    </div>
                  </div>
                  <p className="text-sm text-[#57534E]">
                    All figures labeled as estimates. Add your loan payment, HOA specials if any, and lifestyle costs (clubs, dining, travel) for a full retirement budget.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={550}>
                <section id="buyer-agent" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    How a buyer agent helps you budget before you offer
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Online mortgage calculators default to generic tax and insurance guesses. A Sun City Summerlin specialist pulls actual tax bills, estimates utilities from bills when available, and flags homes with older mechanicals that will change your first-year spend.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Before you write an offer</h3>
                  <ul className="list-disc pl-6 space-y-2 text-lg text-[#141210] mb-4">
                    <li>Compare monthly carry across two or three floor plans you are considering</li>
                    <li>Match HOA lifestyle to how you will actually use amenities</li>
                    <li>Read inspection findings through a &quot;monthly cost&quot; lens—HVAC age is a budget line, not just a negotiating point</li>
                    <li>Coordinate lenders who understand 55+ communities and Nevada tax timing</li>
                  </ul>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    Learn more about{" "}
                    <Link href="/services/buying-agent-services" className="text-[#1C1917] font-semibold underline hover:text-[#57534E]">
                      buyer representation
                    </Link>
                    {" "}or schedule at{" "}
                    <Link href="/schedule" className="text-[#1C1917] font-semibold underline hover:text-[#57534E]">
                      /schedule
                    </Link>
                    . Dr. Jan Duffy: (702) 718-0043 · 9406 Del Webb Blvd, Las Vegas, NV 89134.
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
                        What is the monthly HOA fee in Sun City Summerlin?
                      </h3>
                      <p className="text-[#141210] leading-relaxed">
                        Approximately $165 per month (subject to change) for the master HOA, covering gates, recreation campuses, and community amenities—not golf play or private yard maintenance.
                      </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">
                        How much are utilities each month?
                      </h3>
                      <p className="text-[#141210] leading-relaxed">
                        Many buyers see $250–$450 per month combined for electric, gas, water, sewer, and trash, with summer AC driving the upper end. Request past bills when sellers can share them.
                      </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">
                        How do Nevada property taxes work here?
                      </h3>
                      <p className="text-[#141210] leading-relaxed">
                        Clark County assesses value and bills annually; many owners pay monthly through escrow. Rates depend on assessed value, caps, and exemptions—verify on each home before you offer.
                      </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">
                        Is golf included in HOA?
                      </h3>
                      <p className="text-[#141210] leading-relaxed">
                        No. Golf Summerlin memberships are optional and priced separately. Recreation centers and clubs remain available through HOA dues without golf.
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
                  Plan Your Budget with Confidence
                </h2>
                <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed">
                  Schedule a 55+ strategy call with Dr. Jan Duffy to go over monthly costs, see homes in your range, and get a clear picture of what you&apos;ll spend in Sun City Summerlin.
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
      <LocalVisitSection heading="Review 89134 costs with Dr. Jan Duffy in person" />
      <Footer />
    </>
  );
}