import Link from "next/link";
import { cn } from "@/lib/utils";

type AeoLeadAnswerProps = {
  question: string;
  answer: string;
  reviewedOn?: string;
  nextStepHref?: string;
  nextStepLabel?: string;
  className?: string;
};

/**
 * Answer-first block for AEO / GEO extraction.
 * Pattern from Parallel deep research: lead with a direct 40–80 word answer,
 * then optional next step—not “magic” from matrix-multiplication exponents.
 */
export default function AeoLeadAnswer({
  question,
  answer,
  reviewedOn = "2026-12-05",
  nextStepHref,
  nextStepLabel,
  className,
}: AeoLeadAnswerProps) {
  return (
    <article
      className={cn(
        "rounded-lg border border-[#E8E4E0] bg-white p-5 md:p-6 shadow-sm",
        className
      )}
    >
      <h3 className="text-lg md:text-xl font-bold text-[#1C1917] font-playfair mb-3">
        {question}
      </h3>
      <p
        data-aeo-answer
        className="text-base md:text-lg text-[#141210] leading-relaxed"
      >
        {answer}
      </p>
      <p className="mt-3 text-sm text-[#57534E]">
        Reviewed {reviewedOn}. Confirm volatile fees and HOA rules with the
        association before you rely on them.
      </p>
      {nextStepHref && nextStepLabel ? (
        <Link
          href={nextStepHref}
          className="inline-flex min-h-[44px] items-center mt-3 font-semibold text-[#1C1917] underline underline-offset-2"
        >
          {nextStepLabel}
        </Link>
      ) : null}
    </article>
  );
}
