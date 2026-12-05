import type { Metadata } from 'next';
import Navbar from '@components/navbar';
import Footer from '@components/footer';
import Breadcrumbs from '@components/Breadcrumbs';
import PageHero from "@components/PageHero";
import ScrollAnimation from '@components/scroll-animation';
import RealScoutListings from "@components/RealScoutListings";
import CalendlyAfterListings from "@components/CalendlyAfterListings";
import { pageHeroImages } from "@/lib/page-heroes";
import LocalVisitSection from "@components/LocalVisitSection";
import { getAllTestimonials } from '@/lib/old-site-data';
import { Quote } from 'lucide-react';
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: 'Client Testimonials | Sun City Summerlin | Dr. Jan Duffy',
  description:
    'Read what our clients say about working with Dr. Jan Duffy to find their dream home in Sun City Summerlin, Las Vegas\' premier 55+ community.',
  alternates: {
    canonical: 'https://www.suncityvegas.com/testimonials',
  },
  openGraph: {
    title: 'Client Testimonials | Sun City Summerlin | Dr. Jan Duffy',
    description:
      'Client reviews and testimonials about finding homes in Sun City Summerlin 55+ community.',
    url: 'https://www.suncityvegas.com/testimonials',
    siteName: 'Sun City Summerlin Homes for Sale | Dr. Jan Duffy',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://www.suncityvegas.com/images/agent/dr-jan-duffy-mark.png',
        width: 1200,
        height: 630,
        alt: 'Dr. Jan Duffy, REALTOR®',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Client Testimonials | Sun City Summerlin | Dr. Jan Duffy',
    description: 'Client reviews about Sun City Summerlin homes.',
    images: ['https://www.suncityvegas.com/images/agent/dr-jan-duffy-mark.png'],
  },
};

const testimonialsWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.suncityvegas.com/testimonials",
  name: "Client Testimonials | Sun City Summerlin | Dr. Jan Duffy",
  description:
    "Read what our clients say about working with Dr. Jan Duffy to find their dream home in Sun City Summerlin, Las Vegas' premier 55+ community.",
  url: "https://www.suncityvegas.com/testimonials",
};

export default function TestimonialsPage() {
  const testimonials = getAllTestimonials();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(testimonialsWebPageSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <Breadcrumbs
        items={[
          { label: "Sun City Summerlin", href: "/" },
          { label: "Testimonials", href: "/testimonials" },
        ]}
      />
      <main className="pt-16 md:pt-20">
                <PageHero
          title="Client Testimonials | Sun City Summerlin"
          subtitle="Read real testimonials from clients who found their dream home in Sun City Summerlin with Dr. Jan Duffy."
          imageSrc={pageHeroImages["testimonials"].src}
          imageAlt={pageHeroImages["testimonials"].alt}
        />

        <RealScoutListings h2Text="Homes for Sale in Sun City Summerlin | Testimonials" />
        <CalendlyAfterListings />

        <section className="py-10 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1C1917] mb-4 font-playfair">
              What Clients Value in a Sun City Summerlin Specialist
            </h2>
            <p className="text-[#141210] text-lg leading-relaxed">
              Buyers and sellers in ZIP 89134 often need more than a lockbox appointment: HOA packet
              review, golf-course vs interior lot pricing, and clear 55+ community orientation.
              These testimonials reflect that specialized process with Dr. Jan Duffy.
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16 lg:py-20 bg-[#F7F6F4]">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1C1917] mb-8 text-center font-playfair">
                Client Reviews from Sun City Summerlin Transactions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {testimonials.map((testimonial, index) => (
                  <ScrollAnimation key={testimonial.name} delay={index * 100}>
                    <div className="bg-white p-6 md:p-8 rounded-lg shadow-two hover:shadow-three transition-shadow h-full flex flex-col">
                      <Quote className="w-8 h-8 md:w-10 md:h-10 text-[#1C1917] mb-4 opacity-50" />
                      <blockquote className="text-base md:text-lg text-[#141210] leading-relaxed mb-6 flex-grow font-playfair italic">
                        &quot;{testimonial.text}&quot;
                      </blockquote>
                      <div className="border-t border-[#B8A078]/30 pt-4">
                        <h3 className="text-lg md:text-xl text-[#1C1917] font-semibold">
                          {testimonial.name}
                        </h3>
                      </div>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-16 bg-[#1C1917] text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 font-playfair">
                Ready to Find Your Dream Home?
              </h2>
              <p className="text-lg text-gray-100 mb-6">
                Join these satisfied clients and work with Dr. Jan Duffy to find
                your perfect home in Sun City Summerlin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#C9A962] hover:bg-[#C9A962]/90 text-[#141210] rounded-md font-semibold transition-colors min-h-[48px] touch-manipulation"
                >
                  Schedule a Tour
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white rounded-md font-semibold hover:bg-white hover:text-[#1C1917] transition-colors min-h-[48px] touch-manipulation"
                >
                  Call (702) 718-0043
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <LocalVisitSection heading="Clients find Dr. Jan Duffy on Google Maps" />
      <Footer />
    </>
  );
}
