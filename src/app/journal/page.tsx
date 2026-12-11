import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { BRAND } from "@/data/brand";
import { JOURNAL_POSTS } from "@/data/journal";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { VeraiaArrowLink } from "@/components/VeraiaButton";
import { ClosingBanner } from "@/components/ClosingBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Stories, seasonal dispatches, culinary notes, and reflections on slow living from Veraia Estate in the Kandy Highlands, Sri Lanka.",
};

export default function JournalPage() {
  const [featured, ...rest] = JOURNAL_POSTS;

  return (
    <div className="bg-[var(--limestone)]">
      <PageHero
        number="01"
        eyebrowWord="Estate"
        eyebrowItalic="Journal"
        titlePlain={`The ${BRAND.name}`}
        titleItalic="Journal"
        description="Quiet essays on mountain light, seasonal harvests, regional craft, and the unhurried hours that define life on Hanthana Ridge."
        image="/images/journal-morning.jpg"
        imageAlt="Steaming Ceylon tea on warm limestone ledge overlooking misty hills"
      />

      {/* FEATURED ESSAY */}
      <section className="py-24 md:py-28 bg-[var(--limestone)] border-b border-[var(--line-dark)]">
        <div className="container-veraia">
          <Reveal y={32}>
            <Link
              href={`/journal/${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div className="lg:col-span-7 aspect-[16/10] w-full overflow-hidden bg-[var(--sand)]">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="veraia-zoom-106 h-full w-full object-cover"
                />
              </div>
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center gap-3 text-[12px] uppercase tracking-[0.04em] text-[var(--taupe)]">
                  <span>{featured.category}</span>
                  <span className="h-1 w-1 rounded-full bg-[var(--taupe)]" aria-hidden="true" />
                  <span>{featured.readTime}</span>
                </div>
                <h2 className="type-h2 veraia-journal-title">{featured.title}</h2>
                <p className="type-lead">{featured.excerpt}</p>
                <p className="type-body">{featured.lead}</p>
                <div className="pt-2">
                  <span className="veraia-arrow-link veraia-arrow-link--dark">
                    Read Essay ↗
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* MORE NOTES (5 Remaining Stories) */}
      <section className="py-24 md:py-32 bg-[var(--limestone)]">
        <div className="container-veraia">
          <Reveal y={30} className="mb-14">
            <SectionEyebrow number="02" word="More" italic="Notes" />
            <h2 className="mt-5 type-h2">Stories from the ridge</h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {rest.map((post, idx) => (
              <Reveal key={post.slug} y={32} delay={(idx % 3) * 80} className="h-full">
                <Link
                  href={`/journal/${post.slug}`}
                  className="group h-full flex flex-col space-y-4"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--sand)]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="veraia-zoom-106 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-center gap-2.5 text-[12px] uppercase tracking-[0.04em] text-[var(--taupe)] pt-1">
                    <span>{post.category}</span>
                    <span className="h-1 w-1 rounded-full bg-[var(--taupe)]" aria-hidden="true" />
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="type-h4 veraia-journal-title">{post.title}</h3>
                  <p className="type-body">{post.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-[var(--line-dark)] flex justify-between items-center">
            <span className="text-[13px] text-[var(--taupe)]">
              All {JOURNAL_POSTS.length} seasonal dispatches
            </span>
            <VeraiaArrowLink label="Plan Your Stay" href="/contact" />
          </div>
        </div>
      </section>

      <ClosingBanner
        eyebrowNumber="03"
        eyebrowWord="Quiet"
        eyebrowItalic="Reading"
        titlePlain="Stories Are Better"
        titleItalic="Read Here."
      />
    </div>
  );
}
