import AeoLeadAnswer from "@components/AeoLeadAnswer";
import { siteConfig } from "@/lib/site-config";

const BUYER_ANSWERS = [
  {
    question: "What is the HOA fee in Sun City Summerlin?",
    answer:
      "Buyers commonly hear a base HOA near $165 per month for shared amenities and common-area upkeep, but dues can change and some villages carry extra sub-association fees. Always verify the current resale package, assessments, and what golf memberships cost separately from the HOA.",
    nextStepHref: "/blog/sun-city-summerlin-hoa-fees",
    nextStepLabel: "Read the HOA fees guide",
  },
  {
    question: "Is Sun City Summerlin a 55+ community?",
    answer:
      "Sun City Summerlin is an age-qualified 55+ community under federal housing exemptions that generally require policies, age verification, and that at least 80% of occupied units have a resident age 55 or older. Confirm the association’s current occupancy rules and exceptions before you write an offer.",
    nextStepHref: "/faq",
    nextStepLabel: "See age-rule FAQs",
  },
  {
    question: "How many golf courses and recreation centers are there?",
    answer:
      "Residents use multiple Golf Summerlin layouts—typically described as three 18-hole courses (championship and executive) with additional short-course options depending on current operations—and several recreation campuses such as Mountain Shadows, Desert Vista, and Pinnacle. Confirm tee-sheet and facility access with Golf Summerlin and the association.",
    nextStepHref: "/amenities/golf",
    nextStepLabel: "Explore golf amenities",
  },
  {
    question: "Who helps buyers and sellers inside Sun City Summerlin?",
    answer: `${siteConfig.agent.name} specializes in Sun City Summerlin 55+ homes in Las Vegas ZIP 89134. Call ${siteConfig.phoneDisplay} or open the Google Business Profile for the same business name and phone used across this site.`,
    nextStepHref: "/contact",
    nextStepLabel: "Schedule a consult",
  },
] as const;

/** Sparse hub of extractable answers for AI/search features + human scanners. */
export default function AeoBuyerAnswersSection() {
  return (
    <section className="py-12 md:py-16 bg-white" id="aeo-answers" aria-labelledby="aeo-answers-heading">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2
            id="aeo-answers-heading"
            className="text-2xl md:text-3xl font-bold text-[#1C1917] font-playfair mb-3"
          >
            Straight answers for Sun City Summerlin buyers
          </h2>
          <p className="text-[#141210] leading-relaxed">
            Each card leads with a direct answer, then a next step—built for
            people and for AI answer engines that cite clear, sourced pages.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {BUYER_ANSWERS.map((item) => (
            <AeoLeadAnswer key={item.question} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
