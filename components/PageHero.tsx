import type { ReactNode } from "react";
import CdnImage from "@components/CdnImage";
import AgentMark from "@components/AgentMark";

const DEFAULT_BLUR =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q==";

export type PageHeroProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  imageSrc: string;
  imageAlt: string;
  children?: ReactNode;
  align?: "center" | "left";
  priority?: boolean;
  className?: string;
};

/**
 * Full-bleed luxury page hero — matches homepage visual treatment.
 * Use on every interior page so the first viewport has a dominant image.
 */
export default function PageHero({
  title,
  subtitle,
  eyebrow,
  imageSrc,
  imageAlt,
  children,
  align = "center",
  priority = true,
  className = "",
}: PageHeroProps) {
  const alignClass = align === "left" ? "text-left mx-0" : "text-center mx-auto";

  return (
    <section
      className={`relative min-h-[420px] md:min-h-[520px] lg:min-h-[600px] flex items-center justify-center bg-[#141210] text-white overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <CdnImage
          src={imageSrc}
          alt={imageAlt}
          fill
          preload={priority}
          fetchPriority={priority ? "high" : "auto"}
          className="object-cover object-center"
          style={{ objectFit: "cover", objectPosition: "center" }}
          placeholder="blur"
          blurDataURL={DEFAULT_BLUR}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-20 lg:py-24 relative z-10">
        <div className={`max-w-4xl ${alignClass}`}>
          <div className={`mb-4 flex ${align === "left" ? "justify-start" : "justify-center"}`}>
            <AgentMark size="hero" />
          </div>
          {eyebrow ? (
            <p className="text-sm md:text-base uppercase tracking-[0.2em] text-[#C9A962] mb-4 font-semibold drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 font-playfair leading-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
            {title}
          </h1>
          {subtitle ? (
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-100 leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]">
              {subtitle}
            </p>
          ) : null}
          {children ? <div className="mt-6 md:mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
