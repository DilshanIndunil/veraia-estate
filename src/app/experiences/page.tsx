import type { Metadata } from "next";
import React from "react";
import { REGIONAL_EXPERIENCES, SIGNATURE_EXPERIENCES } from "@/data/brand";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { ClosingBanner } from "@/components/ClosingBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Curated Kandy Highlands journeys from Veraia Estate — tea ridge walks, private estate tea tastings, golden hour meadow picnics, and Victoria Reservoir excursions.",
};

export default function ExperiencesPage() {
  return (
    <div className="bg-[var(--limestone)]">
      <PageHero
        number="01"
        eyebrowWord="Curated"
        eyebrowItalic="Experiences"
        titlePlain="More Than"
        titleItalic="a Stay"
        description="Unhurried invitations into the Kandy Highlands — misty ridge footpaths, heirloom tea tastings, Kandy market mornings, and quiet boat journeys across Victoria Reservoir."
        image="/images/exp-tea-walk.jpg"
        imageAlt="Peaceful winding stone footpath along sunlit Kandy highland tea ridges"
        primaryCta={{ label: "Plan an Excursion", href: "/contact" }}
      />

      {/* SEC 02 — DISCOVER THE REGION (6 Grid Cards) */}
      <section className="py-24 md:py-32 bg-[var(--limestone)]">
        <div className="container-veraia">
          <Reveal y={30} className="max-w-[700px]">
            <SectionEyebrow number="02" word="Discover the" italic="Region" />
            <h2 className="mt-5 type-h2">
              Six quiet ways to meet{" "}
              <span className="font-serif-italic">Hanthana &amp; Kandy.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {REGIONAL_EXPERIENCES.map((exp, idx) => (
              <Reveal key={exp.title} y={32} delay={(idx % 3) * 80} className="h-full">
                <article className="group h-full flex flex-col space-y-4">
                  <div className="aspect-[4/3.1] w-full overflow-hidden bg-[var(--sand)]">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="veraia-zoom-105 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pt-1">
                    <h3 className="type-h4">{exp.title}</h3>
                    <span className="text-[12px] uppercase tracking-[0.04em] text-[var(--taupe)] shrink-0">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="type-body">{exp.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 03 — SIGNATURE EXPERIENCES */}
      <section className="py-24 md:py-32 bg-[var(--sand)] border-y border-[var(--line-dark)]">
        <div className="container-veraia">
          <Reveal y={30} className="max-w-[680px]">
            <SectionEyebrow number="03" word="Signature" italic="Experiences" />
            <h2 className="mt-5 type-h2">
              Days shaped by mood,{" "}
              <span className="font-serif-italic">never by schedule.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7">
            {SIGNATURE_EXPERIENCES.map((sig, idx) => (
              <Reveal key={sig.num} y={30} delay={idx * 90} className="h-full">
                <article className="h-full bg-[var(--limestone)] border border-[var(--line-dark)] p-8 flex flex-col justify-between gap-8">
                  <span className="text-[12px] text-[var(--taupe)]">({sig.num})</span>
                  <div className="space-y-3">
                    <h3 className="type-h3 font-serif-italic">{sig.title}</h3>
                    <p className="type-body">{sig.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingBanner
        eyebrowNumber="04"
        eyebrowWord="Open"
        eyebrowItalic="Horizons"
        titlePlain="Let the Day"
        titleItalic="Unfold Naturally."
        image="/images/exp-picnic.jpg"
        imageAlt="Golden-hour hillside picnic on woven linen cloth overlooking misty valleys"
      />
    </div>
  );
}
