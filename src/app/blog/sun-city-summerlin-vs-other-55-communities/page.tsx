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
import { getCommunityInfo } from "@/lib/communityData";

/** Replace with your YouTube video ID (from youtube.com/watch?v=VIDEO_ID) */
const YOUTUBE_VIDEO_ID = "";

export const metadata: Metadata = {
  title: "Sun City Summerlin vs Other Las Vegas 55+ Communities (2026)",
  description:
    "Compare Sun City Summerlin to Aliante, Siena, and other Las Vegas 55+ communities. Location, amenities, HOA fees, and lifestyle from Dr. Jan Duffy.",
  alternates: {
    canonical: "https://www.suncityvegas.com/blog/sun-city-summerlin-vs-other-55-communities",
  },
  openGraph: {
    title: "Sun City Summerlin vs Other Las Vegas 55+ Communities (2026)",
    description:
      "How Sun City Summerlin stacks up against Aliante, Siena, and other 55+ communities in Las Vegas. Expert comparison from Dr. Jan Duffy.",
    url: "https://www.suncityvegas.com/blog/sun-city-summerlin-vs-other-55-communities",
    siteName: "Sun City Summerlin Homes for Sale | Dr. Jan Duffy",
    locale: "en_US",
    type: "article",
    publishedTime: "2026-01-27T00:00:00Z",
    modifiedTime: "2026-12-05T00:00:00Z",
    authors: ["Dr. Jan Duffy"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sun City Summerlin vs Other Las Vegas 55+ Communities (2026)",
    description: "Compare Sun City Summerlin to Aliante, Siena, and other 55+ communities.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is Sun City Summerlin the largest 55+ community in Las Vegas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sun City Summerlin is the largest Del Webb 55+ community in the Las Vegas area, with 7,781 single-story homes built from 1989 to 2002 on roughly 2,400 acres in northwest Summerlin. Scale drives inventory choice, club variety, and resale comparables.",
      },
    },
    {
      "@type": "Question",
      name: "How does Sun City Summerlin compare to Sun City Anthem?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sun City Summerlin sits in west Las Vegas near Red Rock Canyon and Downtown Summerlin with four golf courses and three large recreation centers. Sun City Anthem is in Henderson with its own golf and recreation footprint and a different commute pattern toward the southeast valley. Buyers often choose based on which side of town they prefer and where family and doctors are located.",
      },
    },
    {
      "@type": "Question",
      name: "Is Siena or Sun City Summerlin better for amenities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sun City Summerlin offers Del Webb scale—multiple golf courses, three rec campuses, and 80+ clubs. Siena south of the Strip is a newer guard-gated 55+ enclave with its own clubhouse culture and generally newer construction vintages. Neither is objectively better; Sun City wins on breadth and mature landscaping, while Siena appeals to buyers who want newer roofs and a different location near the airport corridor.",
      },
    },
    {
      "@type": "Question",
      name: "Which Las Vegas 55+ community fits buyers who want northwest Summerlin location?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sun City Summerlin is the primary 55+ master community in northwest Summerlin (89134). Other Summerlin villages are mostly all-ages. If Red Rock views, Del Webb amenities, and proximity to Downtown Summerlin matter most, Sun City Summerlin is usually the comparison point—not a small boutique 55+ HOA elsewhere in the valley.",
      },
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Sun City Summerlin vs Other Las Vegas 55+ Communities (Aliante, Siena, etc.)",
  description:
    "Compare Sun City Summerlin to Aliante, Siena, and other Las Vegas 55+ communities. Location, amenities, HOA fees, and lifestyle.",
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
    "@id": "https://www.suncityvegas.com/blog/sun-city-summerlin-vs-other-55-communities",
  },
  mainEntity: {
    "@type": "FAQPage",
    mainEntity: faqSchema.mainEntity,
  },
};

export default function SunCityVsOther55CommunitiesPage() {
  const communityInfo = getCommunityInfo();

  return (
    <>
      <Navbar />
      <Breadcrumbs
        items={[
          { label: "Sun City Summerlin", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: "Sun City vs Other 55+ Communities", href: "/blog/sun-city-summerlin-vs-other-55-communities" },
        ]}
      />
      <main className="pt-16 md:pt-20">
        <PageHero
          title="Sun City Summerlin vs Other Las Vegas 55+ Communities (2026)"
          imageSrc="/images/blog/vs-other-55-hero.jpg"
          imageAlt="Sun City Summerlin compared with other Las Vegas 55+ communities"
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

        <RealScoutListings h2Text="Homes for Sale in Sun City Summerlin | Sun City Summerlin Vs Other 55 Communities" />
        <CalendlyAfterListings />


        <section className="py-8 md:py-12 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {YOUTUBE_VIDEO_ID && (
                <div className="mb-8">
                  <YouTubeEmbed
                    videoId={YOUTUBE_VIDEO_ID}
                    title="Sun City Summerlin vs Other Las Vegas 55+ Communities (Aliante, Siena, etc.)"
                  />
                </div>
              )}
              <ScrollAnimation>
                <div className="prose prose-lg max-w-none text-[#141210]">
                  <p className="text-lg leading-relaxed mb-4">
                    How does Sun City Summerlin compare to other 55+ communities in Las Vegas—like Aliante, Siena, Sun City Anthem, and others? In this guide we cover location, amenities, HOA fees, home prices, and lifestyle so you can choose the community that fits you best.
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
                    {" "}with Dr. Jan Duffy to compare communities in person and tour Sun City Summerlin.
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
                    Las Vegas has several 55+ choices, but they are not interchangeable. Commute patterns to doctors, airports, and family—and whether you want Del Webb scale or a smaller guard-gated enclave—usually decide the winner before price.
                  </p>
                  <p className="text-lg leading-relaxed">
                    I help buyers compare communities from 9406 Del Webb Blvd in Sun City Summerlin. Call (702) 718-0043 for side-by-side tours, or start with{" "}
                    <Link href="/services/buying-agent-services" className="text-[#1C1917] font-semibold underline hover:text-[#57534E]">
                      buyer agent services
                    </Link>
                    {" "}tailored to 55+ moves.
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={100}>
                <nav className="bg-[#F7F6F4] rounded-lg p-6 md:p-8 mb-12 border-l-4 border-[#1C1917]">
                  <h2 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Table of Contents</h2>
                  <ol className="space-y-2 text-[#141210] list-decimal list-inside">
                    <li><a href="#sun-city-snapshot" className="text-[#1C1917] hover:text-[#57534E] underline">Sun City Summerlin at a glance</a></li>
                    <li><a href="#vs-anthem" className="text-[#1C1917] hover:text-[#57534E] underline">vs Sun City Anthem</a></li>
                    <li><a href="#vs-aliante" className="text-[#1C1917] hover:text-[#57534E] underline">vs Aliante Golf Club area 55+</a></li>
                    <li><a href="#vs-siena" className="text-[#1C1917] hover:text-[#57534E] underline">vs Siena</a></li>
                    <li><a href="#vs-summerlin" className="text-[#1C1917] hover:text-[#57534E] underline">Other Summerlin active-adult options</a></li>
                    <li><a href="#comparison-table" className="text-[#1C1917] hover:text-[#57534E] underline">Quick comparison table</a></li>
                    <li><a href="#who-fits" className="text-[#1C1917] hover:text-[#57534E] underline">Who each community fits</a></li>
                    <li><a href="#faq" className="text-[#1C1917] hover:text-[#57534E] underline">Frequently asked questions</a></li>
                  </ol>
                </nav>
              </ScrollAnimation>

              <ScrollAnimation delay={150}>
                <section id="sun-city-snapshot" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Sun City Summerlin at a glance
                  </h2>
                  <div className="bg-[#F7F6F4] rounded-lg p-6 md:p-8 mb-6">
                    <ul className="space-y-3 text-[#141210]">
                      <li><strong className="text-[#1C1917]">Location:</strong> Northwest Summerlin (89134), west Las Vegas near Red Rock Canyon</li>
                      <li><strong className="text-[#1C1917]">Homes:</strong> 7,781 single-story Del Webb homes, built 1989–2002</li>
                      <li><strong className="text-[#1C1917]">Amenities:</strong> Four golf courses (Golf Summerlin), three recreation campuses, 80+ clubs</li>
                      <li><strong className="text-[#1C1917]">HOA:</strong> ~$165/month master HOA (subject to change); golf separate</li>
                      <li><strong className="text-[#1C1917]">Price band:</strong> {communityInfo.priceRange}</li>
                      <li><strong className="text-[#1C1917]">Entries:</strong> Guard-gated</li>
                    </ul>
                  </div>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    Sun City Summerlin is the benchmark for buyers who want maximum inventory, established desert landscaping, and a full calendar of 55+ activities without leaving zip code 89134.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={200}>
                <section id="vs-anthem" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Sun City Summerlin vs Sun City Anthem
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Both carry the Del Webb Sun City brand, but geography splits lifestyles. Sun City Summerlin anchors west Las Vegas; Sun City Anthem serves the Henderson/southeast valley crowd.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Location and commute</h3>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Summerlin buyers enjoy proximity to Downtown Summerlin shopping, Red Rock recreation, and shorter drives to Summerlin hospitals. Anthem buyers often prefer Henderson medical corridors, Lake Mead access, and east-side family visits. Neither commute is universal—drive your real routes at rush hour before you choose.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Scale and amenities</h3>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Sun City Summerlin&apos;s four golf courses and three large rec centers create a resort footprint that is hard to duplicate. Anthem has its own robust golf and recreation campus with a loyal member base—some buyers prefer its slightly different elevation and Henderson flavor.
                  </p>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    For a dedicated head-to-head, read{" "}
                    <Link href="/blog/sun-city-summerlin-vs-sun-city-anthem" className="text-[#1C1917] font-semibold underline hover:text-[#57534E]">
                      Sun City Summerlin vs Sun City Anthem
                    </Link>
                    .
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={250}>
                <section id="vs-aliante" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Sun City Summerlin vs Aliante Golf Club area 55+
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    North Las Vegas around Aliante features 55+ pockets and golf-oriented neighborhoods that attract buyers who want north-valley access and sometimes newer construction than 1990s Del Webb vintages.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Amenity scale</h3>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Sun City Summerlin is a closed 55+ master plan with on-site recreation campuses and thousands of like-age neighbors. Aliante-area 55+ options are often smaller enclaves or all-ages neighborhoods near Aliante Golf Club—great golf access, but not the same club density or Del Webb social infrastructure.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Pricing and HOA</h3>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    Entry prices can overlap depending on size and upgrades, but fee structures differ by HOA. Compare total monthly carry—HOA, golf, utilities—not just list price. Aliante can win on north-valley commuting; Sun City Summerlin wins when buyers want west-side Summerlin address and maximum 55+ programming.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={300}>
                <section id="vs-siena" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Sun City Summerlin vs Siena
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Siena is a guard-gated 55+ community south of the Las Vegas Strip with newer build years than most Sun City Summerlin inventory. Buyers who want younger roofs and a more compact footprint sometimes start here.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Home age and condition</h3>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Sun City Summerlin homes date 1989–2002—mature landscaping, predictable floor plans, and occasional mechanical updates. Siena&apos;s newer vintages can mean fewer immediate HVAC or roof projects, but inventory is smaller and floor plans differ from classic Del Webb models.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">Lifestyle and location</h3>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    Siena fits buyers who want south-valley proximity to the airport and Strip corridor. Sun City Summerlin fits buyers who prioritize Red Rock views, northwest medical care, and the largest 55+ club calendar in Nevada. Tour both if you are undecided—photos rarely capture the difference in neighborhood energy.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={350}>
                <section id="vs-summerlin" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Other Summerlin active-adult options
                  </h2>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Much of Summerlin is all-ages. Sun City Summerlin is the dedicated 55+ master community within the Summerlin master plan. Buyers who want a Summerlin address without age restrictions sometimes look at condos or single-story homes in all-ages villages—but they will not get bundled recreation campuses or age-qualified neighbors.
                  </p>
                  <h3 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">When Sun City Summerlin is the better match</h3>
                  <p className="text-lg leading-relaxed text-[#141210] mb-4">
                    Choose Sun City when you want guard-gated 55+ living, golf optional on site, and a built-in social network. Choose all-ages Summerlin when multigenerational visitors need longer stays or you want newer custom builds outside HOA 55+ rules.
                  </p>
                  <p className="text-lg leading-relaxed text-[#141210]">
                    Newer active-adult products appear elsewhere in the valley over time—always compare total monthly cost and resale depth before leaving the Del Webb ecosystem.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={400}>
                <section id="comparison-table" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Quick comparison (high level)
                  </h2>
                  <div className="overflow-x-auto mb-4">
                    <table className="w-full text-left text-[#141210] border border-gray-200">
                      <thead className="bg-[#F7F6F4]">
                        <tr>
                          <th className="p-3 font-bold text-[#1C1917] border-b">Community</th>
                          <th className="p-3 font-bold text-[#1C1917] border-b">Area</th>
                          <th className="p-3 font-bold text-[#1C1917] border-b">Scale / golf</th>
                          <th className="p-3 font-bold text-[#1C1917] border-b">Typical home era</th>
                          <th className="p-3 font-bold text-[#1C1917] border-b">HOA notes</th>
                        </tr>
                      </thead>
                      <tbody className="text-base md:text-lg">
                        <tr className="border-b">
                          <td className="p-3 font-semibold text-[#1C1917]">Sun City Summerlin</td>
                          <td className="p-3">NW Summerlin / Red Rock west</td>
                          <td className="p-3">Largest; 4 courses, 3 rec centers</td>
                          <td className="p-3">1989–2002</td>
                          <td className="p-3">~$165/mo master; golf extra</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-3 font-semibold text-[#1C1917]">Sun City Anthem</td>
                          <td className="p-3">SE Henderson</td>
                          <td className="p-3">Large Del Webb; golf + rec</td>
                          <td className="p-3">1990s–2000s</td>
                          <td className="p-3">Separate Anthem HOA schedule</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-3 font-semibold text-[#1C1917]">Aliante area 55+</td>
                          <td className="p-3">North Las Vegas</td>
                          <td className="p-3">Smaller pockets; Aliante Golf nearby</td>
                          <td className="p-3">Varies; some newer</td>
                          <td className="p-3">HOA varies by enclave</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold text-[#1C1917]">Siena</td>
                          <td className="p-3">South of Strip</td>
                          <td className="p-3">Compact 55+; clubhouse focus</td>
                          <td className="p-3">Newer than most Del Webb</td>
                          <td className="p-3">Guard-gated HOA; verify current dues</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-sm text-[#57534E]">
                    HOA amounts and prices change—use this table for orientation, then verify current dues and comps with an agent before you offer.
                  </p>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={450}>
                <section id="who-fits" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Who each community fits best
                  </h2>
                  <div className="space-y-6">
                    <div className="bg-[#F7F6F4] rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">Choose Sun City Summerlin if…</h3>
                      <ul className="list-disc pl-6 space-y-2 text-lg text-[#141210]">
                        <li>You want the largest 55+ inventory and club calendar in Las Vegas</li>
                        <li>Northwest Summerlin, Red Rock, and Downtown Summerlin proximity matter</li>
                        <li>You value four on-site golf courses and three recreation campuses</li>
                        <li>You prefer Del Webb floor plans and mature desert landscaping</li>
                      </ul>
                    </div>
                    <div className="bg-[#F7F6F4] rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">Consider Sun City Anthem if…</h3>
                      <ul className="list-disc pl-6 space-y-2 text-lg text-[#141210]">
                        <li>Your life is centered in Henderson and the southeast valley</li>
                        <li>You still want Del Webb-scale amenities with a different address</li>
                      </ul>
                    </div>
                    <div className="bg-[#F7F6F4] rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">Consider Aliante-area 55+ if…</h3>
                      <ul className="list-disc pl-6 space-y-2 text-lg text-[#141210]">
                        <li>North Las Vegas commutes dominate your week</li>
                        <li>You want golf-country living without buying into Sun City Summerlin</li>
                      </ul>
                    </div>
                    <div className="bg-[#F7F6F4] rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">Consider Siena if…</h3>
                      <ul className="list-disc pl-6 space-y-2 text-lg text-[#141210]">
                        <li>You prefer a smaller guard-gated 55+ enclave with newer construction</li>
                        <li>South-valley / airport corridor access is a priority</li>
                      </ul>
                    </div>
                  </div>
                </section>
              </ScrollAnimation>

              <ScrollAnimation delay={500}>
                <section id="faq" className="mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1C1917] mb-8 font-playfair">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-8">
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">
                        Is Sun City Summerlin the largest 55+ community in Las Vegas?
                      </h3>
                      <p className="text-[#141210] leading-relaxed">
                        Yes—Sun City Summerlin is the largest 55+ Del Webb community in the valley with 7,781 homes on roughly 2,400 acres in northwest Summerlin. That scale drives resale inventory and on-site programming.
                      </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">
                        Sun City Summerlin or Sun City Anthem—which is better?
                      </h3>
                      <p className="text-[#141210] leading-relaxed">
                        Neither is universally better. Summerlin fits west-side buyers near Red Rock and Downtown Summerlin; Anthem fits southeast valley and Henderson-centered lives. Compare commutes, doctors, and recreation habits before price.
                      </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">
                        How does Siena compare on amenities?
                      </h3>
                      <p className="text-[#141210] leading-relaxed">
                        Sun City Summerlin offers broader golf and recreation scale; Siena offers a tighter 55+ enclave with newer homes and a south-valley address. Pick based on location and social scale, not marketing adjectives.
                      </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#1C1917] mb-3 font-playfair">
                        Can you tour multiple 55+ communities in one trip?
                      </h3>
                      <p className="text-[#141210] leading-relaxed">
                        Yes. I schedule Sun City Summerlin tours from Del Webb Boulevard and can coordinate drives to Anthem, Siena, or north-valley options so you compare neighborhoods while details are fresh. Call (702) 718-0043 to plan your day.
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
                  Compare Communities with Dr. Jan Duffy
                </h2>
                <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed">
                  Schedule a private tour to see Sun City Summerlin and discuss how it compares to Aliante, Siena, and other 55+ communities. Get honest answers and find the right fit.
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
      <LocalVisitSection heading="Compare 55+ communities on a Sun City Summerlin tour" />
      <Footer />
    </>
  );
}