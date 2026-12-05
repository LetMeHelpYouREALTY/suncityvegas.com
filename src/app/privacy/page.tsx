import type { Metadata } from "next";
import Navbar from "@components/navbar";
import Footer from "@components/footer";
import LocalVisitSection from "@components/LocalVisitSection";
import Breadcrumbs from "@components/Breadcrumbs";
import PageHero from "@components/PageHero";
import { siteConfig } from "@/lib/site-config";

import RealScoutListings from "@components/RealScoutListings";
import CalendlyAfterListings from "@components/CalendlyAfterListings";
import { DEFAULT_PAGE_HERO } from "@/lib/page-heroes";
export const metadata: Metadata = {
  title: "Privacy Policy | Sun City Summerlin | Dr. Jan Duffy",
  description:
    "Privacy policy for Sun City Summerlin website. Learn how we collect, use, and protect your information when you contact Dr. Jan Duffy about 55+ community homes in Las Vegas.",
  alternates: {
    canonical: "https://www.suncityvegas.com/privacy",
  },
  robots: {
    index: false,
    follow: true,
  },
};

const privacyWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.suncityvegas.com/privacy",
  name: "Privacy Policy | Sun City Summerlin | Dr. Jan Duffy",
  description:
    "Privacy policy for Sun City Summerlin website. Learn how we collect, use, and protect your information when you contact Dr. Jan Duffy about 55+ community homes in Las Vegas.",
  url: "https://www.suncityvegas.com/privacy",
};

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(privacyWebPageSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <Breadcrumbs
        items={[
          { label: "Sun City Summerlin", href: "/" },
          { label: "Privacy Policy", href: "/privacy" },
        ]}
      />
      <main className="pt-16 md:pt-20">
        <PageHero
          title="Privacy Policy"
          subtitle="How we collect, use, and protect your information when you contact Dr. Jan Duffy about Sun City Summerlin homes in Las Vegas."
          imageSrc={DEFAULT_PAGE_HERO}
          imageAlt="Sun City Summerlin Las Vegas 55+ community privacy policy"
        />

        <RealScoutListings h2Text="Homes for Sale in Sun City Summerlin | Privacy" />
        <CalendlyAfterListings />

        <section className="py-12 md:py-16 lg:py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg max-w-none space-y-6 text-[#141210]">
                <p className="text-sm text-gray-500">
                  Last updated: {new Date().toLocaleDateString()}
                </p>

                <div>
                  <h2 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">
                    Information We Collect
                  </h2>
                  <p>
                    When you contact us through our website, we collect
                    information that you provide directly to us, including:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Name</li>
                    <li>Email address</li>
                    <li>Phone number</li>
                    <li>Message content</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">
                    How We Use Your Information
                  </h2>
                  <p>We use the information you provide to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Respond to your inquiries and requests</li>
                    <li>Schedule property tours and consultations</li>
                    <li>Send you information about Sun City Summerlin</li>
                    <li>Improve our services and website</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">
                    Information Sharing
                  </h2>
                  <p>
                    We do not sell, trade, or rent your personal information to
                    third parties. We may share your information with:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      Berkshire Hathaway HomeServices Nevada Properties (our
                      brokerage)
                    </li>
                    <li>Service providers who assist in our operations</li>
                    <li>
                      When required by law or to protect our rights and safety
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">
                    Data Security
                  </h2>
                  <p>
                    We implement appropriate security measures to protect your
                    personal information. However, no method of transmission over
                    the internet is 100% secure.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">
                    Your Rights
                  </h2>
                  <p>You have the right to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Access your personal information</li>
                    <li>Request correction of inaccurate information</li>
                    <li>Request deletion of your information</li>
                    <li>Opt-out of marketing communications</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-[#1C1917] mb-4 font-playfair">
                    Contact Us
                  </h2>
                  <p>
                    If you have questions about this Privacy Policy, please
                    contact us:
                  </p>
                  <p>
                    <strong>Email:</strong>{" "}
                    <a
                      href="mailto:DrDuffySells@SunCityVegas.com"
                      className="text-[#1C1917] hover:underline"
                    >
                      DrDuffySells@SunCityVegas.com
                    </a>
                    <br />
                    <strong>Phone:</strong>{" "}
                    <a
                      href={siteConfig.phoneHref}
                      className="text-[#1C1917] hover:underline"
                    >
                      (702) 718-0043
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <LocalVisitSection heading="Visit Dr. Jan Duffy at Sun City Summerlin" />
      <Footer />
    </>
  );
}
