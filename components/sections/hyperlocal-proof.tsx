import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

/**
 * Domain-native proofs that should not appear on other Duffy sites.
 * Sparse “hub” content: five place-specific facts + one Duffy CTA.
 */
export default function HyperlocalProofSection() {
  const { hyperlocal, phoneDisplay, phoneHref, agent } = siteConfig;

  return (
    <section
      className="py-12 md:py-16 bg-[#F7F6F4]"
      id="hyperlocal-proof"
      aria-labelledby="hyperlocal-proof-heading"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <p className="text-sm uppercase tracking-[0.18em] text-[#57534E] font-semibold mb-3">
            Why this site exists
          </p>
          <h2
            id="hyperlocal-proof-heading"
            className="text-2xl md:text-3xl font-bold text-[#1C1917] font-playfair mb-3"
          >
            {hyperlocal.primaryEntity} only—ZIP {hyperlocal.primaryZip}
          </h2>
          <p data-aeo-answer className="text-[#141210] leading-relaxed">
            {hyperlocal.domainPurpose} {agent.name} focuses here on{" "}
            {hyperlocal.niche}. Call{" "}
            <a href={phoneHref} className="font-semibold text-[#1C1917] underline underline-offset-2">
              {phoneDisplay}
            </a>{" "}
            for listings, HOA document review, and 55+ move planning in this community.
          </p>
        </div>

        <ul className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {hyperlocal.uniqueProofs.map((proof) => (
            <li
              key={proof.label}
              className="border border-[#E8E4E0] bg-white p-5 md:p-6"
            >
              <h3 className="text-lg font-bold text-[#1C1917] font-playfair mb-2">
                {proof.label}
              </h3>
              <p className="text-[#141210] leading-relaxed text-sm md:text-base">
                {proof.detail}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/homes-for-sale"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md bg-[#1C1917] px-6 py-3 text-white font-semibold hover:bg-[#141210] transition-colors"
          >
            Browse {hyperlocal.primaryEntity} listings
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border-2 border-[#1C1917] px-6 py-3 text-[#1C1917] font-semibold hover:bg-[#1C1917] hover:text-white transition-colors"
          >
            Realtor services with {agent.name}
          </Link>
        </div>
      </div>
    </section>
  );
}
