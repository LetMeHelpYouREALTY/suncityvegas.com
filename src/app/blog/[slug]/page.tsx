import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@components/navbar";
import Footer from "@components/footer";
import LocalVisitSection from "@components/LocalVisitSection";
import Breadcrumbs from "@components/Breadcrumbs";
import PageHero from "@components/PageHero";
import FaqJsonLd from "@components/FaqJsonLd";
import { Button } from "@components/ui/button";
import RealScoutListings from "@components/RealScoutListings";
import CalendlyAfterListings from "@components/CalendlyAfterListings";
import { Calendar, ArrowLeft, ArrowRight } from "lucide-react";
import { DEFAULT_PAGE_HERO } from "@/lib/page-heroes";
import {
  blogPosts,
  getAllBlogSlugs,
  getBlogPost,
} from "@/lib/blog-posts";
import { siteConfig } from "@/lib/site-config";

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Blog Post Not Found | Sun City Summerlin",
    };
  }

  const baseUrl = "https://www.suncityvegas.com";
  const url = `${baseUrl}/blog/${slug}`;

  return {
    title: `${post.title} | Sun City Summerlin | Dr. Jan Duffy`,
    description: `${post.excerpt} Sun City Summerlin 55+ community guidance from Dr. Jan Duffy in Las Vegas.`,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${post.title} | Sun City Summerlin | Dr. Jan Duffy`,
      description: post.excerpt,
      url,
      siteName: siteConfig.siteName,
      locale: "en_US",
      type: "article",
      publishedTime: `${post.date}T00:00:00Z`,
      modifiedTime: `${post.dateModified}T00:00:00Z`,
      authors: ["Dr. Jan Duffy"],
      images: [
        {
          url: `${baseUrl}${post.image}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Sun City Summerlin | Dr. Jan Duffy`,
      description: post.excerpt,
      images: [`${baseUrl}${post.image}`],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const postKeys = Object.keys(blogPosts);
  const currentIndex = postKeys.indexOf(slug);
  const prevSlug = currentIndex > 0 ? postKeys[currentIndex - 1] : null;
  const nextSlug =
    currentIndex < postKeys.length - 1 ? postKeys[currentIndex + 1] : null;
  const prevPost = prevSlug ? blogPosts[prevSlug] : null;
  const nextPost = nextSlug ? blogPosts[nextSlug] : null;

  const baseUrl = "https://www.suncityvegas.com";
  const url = `${baseUrl}/blog/${slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${baseUrl}${post.image}`,
    datePublished: `${post.date}T00:00:00Z`,
    dateModified: `${post.dateModified}T00:00:00Z`,
    author: {
      "@type": "Person",
      name: "Dr. Jan Duffy",
      url: `${baseUrl}/about`,
      jobTitle: "REALTOR®",
      telephone: siteConfig.phoneDisplay,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.siteName,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/images/logo/logo.jpg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    about: {
      "@type": "Place",
      name: "Sun City Summerlin",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Las Vegas",
        addressRegion: "NV",
        postalCode: "89134",
        addressCountry: "US",
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Sun City Summerlin",
        item: `${baseUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${baseUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: url,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <FaqJsonLd faqs={post.faqs} />
      <Navbar />
      <Breadcrumbs
        items={[
          { label: "Sun City Summerlin", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title, href: `/blog/${slug}` },
        ]}
      />
      <main className="pt-16 md:pt-20">
        <PageHero
          title={post.title}
          imageSrc={post.image || DEFAULT_PAGE_HERO}
          imageAlt={`${post.title} — Sun City Summerlin Las Vegas 55+ community`}
          align="left"
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-gray-100 hover:text-[#C9A962] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Blog
          </Link>
          <div className="inline-block bg-white/20 px-4 py-2 rounded-full mt-4">
            <span className="text-sm font-semibold">{post.category}</span>
          </div>
          <div className="flex items-center gap-4 text-gray-100 mt-4">
            <Calendar className="w-5 h-5" />
            <time dateTime={post.date}>
              {new Date(`${post.date}T12:00:00`).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span aria-hidden>·</span>
            <span>
              Updated{" "}
              {new Date(`${post.dateModified}T12:00:00`).toLocaleDateString(
                "en-US",
                { year: "numeric", month: "long", day: "numeric" }
              )}
            </span>
          </div>
        </PageHero>

        <RealScoutListings
          h2Text={`Homes for Sale in Sun City Summerlin | ${post.title}`}
        />
        <CalendlyAfterListings />

        <article className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div
                className="prose prose-lg max-w-none text-[#141210] prose-headings:text-[#1C1917] prose-headings:font-playfair prose-a:text-[#1C1917] prose-a:font-semibold"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {post.faqs.length > 0 ? (
                <section className="mt-14 border-t border-[#B8A078]/30 pt-10">
                  <h2 className="text-2xl md:text-3xl font-bold text-[#1C1917] mb-6 font-playfair">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-6">
                    {post.faqs.map((faq) => (
                      <div key={faq.question}>
                        <h3 className="text-lg md:text-xl font-bold text-[#1C1917] mb-2 font-playfair">
                          {faq.question}
                        </h3>
                        <p className="text-[#141210] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}

              <aside className="mt-12 rounded-lg bg-[#F7F6F4] border border-[#B8A078]/30 p-6 md:p-8">
                <h2 className="text-xl md:text-2xl font-bold text-[#1C1917] mb-3 font-playfair">
                  Specialized Sun City Summerlin Real Estate Help
                </h2>
                <p className="text-[#141210] leading-relaxed mb-4">
                  Dr. Jan Duffy focuses on 55+ buyer representation, seller pricing,
                  HOA document review, and relocation planning inside Sun City
                  Summerlin (ZIP 89134). Call{" "}
                  <a href={siteConfig.phoneHref} className="font-semibold underline underline-offset-2">
                    {siteConfig.phoneDisplay}
                  </a>{" "}
                  or open her{" "}
                  <a
                    href={siteConfig.google.profileShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline underline-offset-2"
                  >
                    Google Business Profile
                  </a>
                  .
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/services/buying-agent-services"
                    className="inline-flex min-h-[44px] items-center rounded-md bg-[#1C1917] px-4 py-2 font-semibold text-white hover:bg-[#1C1917]/90"
                  >
                    Buyer services
                  </Link>
                  <Link
                    href="/services/sellers-agent-services"
                    className="inline-flex min-h-[44px] items-center rounded-md border-2 border-[#1C1917] px-4 py-2 font-semibold text-[#1C1917] hover:bg-[#1C1917]/5"
                  >
                    Seller services
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </article>

        {(prevPost || nextPost) && (
          <section className="py-12 bg-[#F7F6F4]">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-xl font-bold text-[#1C1917] mb-6 font-playfair">
                  Keep Reading
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {prevPost && prevSlug ? (
                    <Link
                      href={`/blog/${prevSlug}`}
                      className="bg-white p-6 rounded-lg shadow-two hover:shadow-three transition-shadow"
                    >
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <ArrowLeft className="w-4 h-4" />
                        Previous Post
                      </div>
                      <h3 className="font-bold text-[#1C1917] font-playfair">
                        {prevPost.title}
                      </h3>
                    </Link>
                  ) : null}
                  {nextPost && nextSlug ? (
                    <Link
                      href={`/blog/${nextSlug}`}
                      className="bg-white p-6 rounded-lg shadow-two hover:shadow-three transition-shadow md:text-right"
                    >
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2 md:justify-end">
                        Next Post
                        <ArrowRight className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-[#1C1917] font-playfair">
                        {nextPost.title}
                      </h3>
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="py-12 md:py-16 bg-[#1C1917] text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 font-playfair">
                Ready to Experience Sun City Summerlin?
              </h2>
              <p className="text-lg text-gray-100 mb-6">
                Schedule a tour with Dr. Jan Duffy to see homes, recreation centers,
                and golf-course villages in person.
              </p>
              <Button
                asChild
                variant="accent"
                size="lg"
                className="bg-[#C9A962] hover:bg-[#C9A962]/90 text-[#141210]"
              >
                <Link href="/contact">Schedule Your Tour</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <LocalVisitSection heading="Tour Sun City Summerlin after this article" />
      <Footer />
    </>
  );
}
