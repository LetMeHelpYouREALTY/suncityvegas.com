import type { Metadata } from 'next';
import CdnImage from '@components/CdnImage';
import Navbar from '@components/navbar';
import Footer from '@components/footer';
import Breadcrumbs from '@components/Breadcrumbs';
import PageHero from "@components/PageHero";
import FAQAccordion from '@components/FAQAccordion';
import RealScoutListings from "@components/RealScoutListings";
import CalendlyAfterListings from "@components/CalendlyAfterListings";
import { pageHeroImages } from "@/lib/page-heroes";
import LocalVisitSection from "@components/LocalVisitSection";
import { getAllQuestions } from '@/lib/faqData';
import Link from 'next/link';

export const metadata: Metadata = {
  title: { absolute: 'Sun City Summerlin FAQ: Age Rules, HOA Dues & Rentals' },
  description:
    "Straight answers on Sun City Summerlin's 55+ age rules, guest stays, HOA dues and rentals in Las Vegas 89134, from an agent who sells there.",
  keywords: [
    'Sun City Summerlin FAQ',
    'Sun City Summerlin home rentals',
    'Del Webb Sun City Summerlin rentals',
    'HOA Sun City Del Webb',
    'Sun City Del Webb Las Vegas links magazine',
    'Vegas Strong Del Webb Sun City Summerlin applications',
  ],
  alternates: {
    canonical: 'https://www.suncityvegas.com/faq',
  },
  openGraph: {
    title: 'Sun City Summerlin FAQ: Age Rules, HOA Dues & Rentals',
    description:
      'Answers about Sun City Summerlin, Del Webb Las Vegas Summerlin, HOA fees, rentals, and 55+ community life.',
    url: 'https://www.suncityvegas.com/faq',
    siteName: 'Sun City Summerlin 55+ Real Estate | Homes by Dr. Jan Duffy',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://www.suncityvegas.com/images/explore/faq.jpg',
        width: 1200,
        height: 630,
        alt: 'Frequently asked questions about Sun City Summerlin 55+ homes in Las Vegas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frequently Asked Questions | Sun City Summerlin | Dr. Jan Duffy',
    description: 'Find answers to frequently asked questions about Sun City Summerlin 55+ community.',
    images: ['https://www.suncityvegas.com/images/explore/faq.jpg'],
  },
};

// Generate FAQ schema from centralized data
const allQuestions = getAllQuestions();
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: allQuestions.map((q) => ({
    '@type': 'Question',
    name: q.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: q.answer,
    },
  })),
};

const faqWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.suncityvegas.com/faq",
  name: "FAQ | Sun City Summerlin | Del Webb Las Vegas | Dr. Jan Duffy",
  description:
    "FAQs about Sun City Summerlin and Del Webb Las Vegas Summerlin: HOA fees, home rentals, 55+ requirements, amenities, and more.",
  url: "https://www.suncityvegas.com/faq",
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqWebPageSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <Breadcrumbs
        items={[
          { label: "Sun City Summerlin", href: "/" },
          { label: "FAQ", href: "/faq" },
        ]}
      />
      <main className="min-h-screen bg-white pt-16 md:pt-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
        />
                <PageHero
          title="Frequently Asked Questions | Sun City Summerlin"
          subtitle="Everything you need to know about Sun City Summerlin"
          imageSrc={pageHeroImages["faq"].src}
          imageAlt={pageHeroImages["faq"].alt}
        />

        <RealScoutListings h2Text="Homes for Sale in Sun City Summerlin | Faq" />
        <CalendlyAfterListings />


        {/* FAQ Content */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Main FAQ Accordion */}
              <div className="lg:col-span-2">
                <FAQAccordion showSearch={true} showExpandAll={true} allowMultiple={true} />
              </div>

              {/* Visual Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                {/* Golf Course Image */}
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
                  <CdnImage
                    src="/images/faq/golf-courses.jpg"
                    alt="Four championship golf courses at Sun City Summerlin in Las Vegas"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-sm font-semibold">4 Golf Courses</p>
                    <p className="text-xs opacity-90">Highland Falls, Palm Valley, Eagle Crest, Stonebridge</p>
                  </div>
                </div>

                {/* Recreation Center Image */}
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
                  <CdnImage
                    src="/images/faq/rec-center.jpg"
                    alt="Recreation centers at Sun City Summerlin 55+ community in Las Vegas"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-sm font-semibold">3 Recreation Centers</p>
                    <p className="text-xs opacity-90">125,000+ sq ft of amenities</p>
                  </div>
                </div>

                {/* Pool Image */}
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
                  <CdnImage
                    src="/images/faq/resort-pool.jpg"
                    alt="Resort pool and spa at Sun City Summerlin recreation centers in Las Vegas"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-sm font-semibold">Multiple Pools & Spas</p>
                    <p className="text-xs opacity-90">Indoor & outdoor at all rec centers</p>
                  </div>
                </div>

                {/* Community Stats */}
                <div className="bg-[#F7F6F4] p-6 rounded-lg shadow-lg">
                  <h3 className="text-lg font-bold text-[#1C1917] mb-4 font-playfair">Quick Facts</h3>
                  <ul className="space-y-2 text-[#141210]">
                    <li><strong>Homes:</strong> 7,781</li>
                    <li><strong>Built:</strong> 1989-2002</li>
                    <li><strong>HOA Fee:</strong> ~$165/month</li>
                    <li><strong>Clubs:</strong> 80+</li>
                    <li><strong>Age:</strong> 55+ (one resident)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Internal link hub — pass equity from this externally linked page */}
        <section className="bg-[#F7F6F4] py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1C1917] mb-4 font-playfair text-center">
              Explore Sun City Summerlin
            </h2>
            <p className="text-center text-[#141210] mb-8">
              Continue from this community FAQ into listings, amenities, and next steps with Dr. Jan Duffy.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { href: "/homes-for-sale", label: "Sun City Summerlin homes for sale" },
                { href: "/home-value", label: "Free home value estimate" },
                { href: "/amenities", label: "Recreation centers and amenities" },
                { href: "/amenities/sun-shadows", label: "Sun Shadows Community Center" },
                { href: "/selling", label: "Selling a home in Sun City Summerlin" },
                { href: "/services", label: "Real estate services for 55+ buyers and sellers" },
                { href: "/about", label: "About Dr. Jan Duffy" },
                { href: "/resources/moving-guide", label: "Moving guide for Sun City Summerlin" },
                { href: "/contact", label: "Contact and schedule a tour" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="min-h-[48px] flex items-center rounded-md border border-[#B8A078]/40 bg-white px-4 py-3 text-[#1C1917] font-medium hover:border-[#1C1917] hover:bg-[#1C1917] hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-[#1C1917] py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-playfair">
              Still Have Questions?
            </h2>
            <p className="text-white/90 mb-8">
              Dr. Jan Duffy is here to help you find your perfect home in Sun City Summerlin.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
              <Link
                href="/homes-for-sale"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#1C1917] font-semibold rounded-lg hover:bg-gray-100 transition-colors min-h-[48px] touch-manipulation"
              >
                Browse Homes for Sale
              </Link>
              <Link
                href="/home-value"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors min-h-[48px] touch-manipulation"
              >
                Free Home Value
              </Link>
              <a
                href="tel:7027180043"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-[#C9A962] text-[#C9A962] font-semibold rounded-lg hover:bg-[#C9A962]/10 transition-colors min-h-[48px] touch-manipulation"
              >
                Call (702) 718-0043
              </a>
            </div>
          </div>
        </section>
      </main>
      <LocalVisitSection heading="Ask Dr. Jan Duffy at the Sun City Summerlin Google pin" />
      <Footer />
    </>
  );
}
