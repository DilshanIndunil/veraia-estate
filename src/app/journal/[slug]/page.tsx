import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getJournalBySlug, JOURNAL_POSTS } from "@/data/journal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { ClosingBanner } from "@/components/ClosingBanner";
import { Reveal } from "@/components/MotionPrimitives";

export function generateStaticParams() {
  return JOURNAL_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalBySlug(slug);
  if (!post) return { title: "Essay Not Found" };
  return {
    title: `${post.title} — Journal`,
    description: post.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getJournalBySlug(slug);
  if (!post) notFound();

  const related = JOURNAL_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="bg-[var(--limestone)]">
      {/* Editorial Article Header on Warm Limestone */}
      <article className="pt-32 md:pt-40 pb-20 md:pb-28">
        <div className="container-veraia max-w-[960px]">
          <Reveal immediate y={20}>
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.05em] text-[var(--taupe)] hover:text-[var(--ink)] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Back to Journal</span>
            </Link>

            <div className="mt-8 flex items-center gap-3 text-[12px] uppercase tracking-[0.05em] text-[var(--taupe)]">
              <span>{post.category}</span>
              <span className="h-1 w-1 rounded-full bg-[var(--taupe)]" aria-hidden="true" />
              <span>{post.readTime}</span>
              <span className="h-1 w-1 rounded-full bg-[var(--taupe)]" aria-hidden="true" />
              <span>{post.date}</span>
            </div>

            <h1 className="mt-5 type-h1">{post.title}</h1>
            <p className="mt-5 type-lead max-w-[660px]">{post.excerpt}</p>
          </Reveal>

          <Reveal immediate y={28} delay={120} className="mt-12">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--sand)]">
              <img
                src={post.image}
                alt={post.title}
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
            </div>
          </Reveal>

          {/* Editorial Long-Form Prose */}
          <Reveal y={24} className="mt-14 mx-auto max-w-[680px] space-y-7">
            <p className="text-[19px] sm:text-[21px] leading-[1.6] text-[var(--ink)]">
              {post.lead}
            </p>

            <h2 className="pt-4 type-h3 font-serif-italic !text-[32px] sm:!text-[38px]">
              {post.subheading}
            </h2>

            {post.paragraphs.map((p, i) => (
              <p key={i} className="text-[16px] leading-[1.78] text-[var(--taupe)]">
                {p}
              </p>
            ))}

            {post.subheadingMinor && (
              <h3 className="pt-3 type-h4">{post.subheadingMinor}</h3>
            )}

            {post.closingParagraphs.map((p, i) => (
              <p key={i} className="text-[16px] leading-[1.78] text-[var(--taupe)]">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </article>

      {/* MORE FROM THE JOURNAL */}
      <section className="py-20 md:py-28 bg-[var(--sand)] border-t border-[var(--line-dark)]">
        <div className="container-veraia">
          <Reveal y={28} className="mb-12">
            <SectionEyebrow number="02" word="More from" italic="the Journal" />
            <h2 className="mt-4 type-h2">Continue reading</h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((item, idx) => (
              <Reveal key={item.slug} y={28} delay={idx * 80} className="h-full">
                <Link
                  href={`/journal/${item.slug}`}
                  className="group h-full flex flex-col space-y-4"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--limestone)]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="veraia-zoom-106 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-center gap-2.5 text-[12px] uppercase tracking-[0.04em] text-[var(--taupe)]">
                    <span>{item.category}</span>
                    <span className="h-1 w-1 rounded-full bg-[var(--taupe)]" aria-hidden="true" />
                    <span>{item.readTime}</span>
                  </div>
                  <h3 className="type-h4 veraia-journal-title">{item.title}</h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingBanner
        eyebrowNumber="03"
        eyebrowWord="Quiet"
        eyebrowItalic="Living"
        titlePlain="Come Experience"
        titleItalic="Hanthana Ridge."
      />
    </div>
  );
}
