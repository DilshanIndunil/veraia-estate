import type { Metadata } from "next";
import React from "react";
import { WELLNESS_FAQS, WELLNESS_RITUALS, WELLNESS_SPACES } from "@/data/brand";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ClosingBanner } from "@/components/ClosingBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Wellness",
  description:
    "Restorative stone massages, travertine thermal steam rituals, treetop movement studio, and heated infinity garden pool at Veraia Estate.",
};

export default function WellnessPage() {
  return (
    <div className="bg-[var(--limestone)]">
      <PageHero
        number="01"
        eyebrowWord="Restorative"
        eyebrowItalic="Wellness"
        titlePlain="A Quiet Space"
        titleItalic="to Reconnect"
        description="Warm botanical steam, slow highland bodywork, a heated travertine infinity pool, and silent morning rituals designed to bring body and breath back into balance."
        image="/images/wellness-pool.jpg"
        imageAlt="Heated travertine infinity garden pool reflecting pale misty mountain sky at Veraia"
        primaryCta={{ label: "Reserve a Ritual", href: "/contact" }}
      />

      {/* SEC 02 — RESTORE, GENTLY */}
      <section className="py-24 md:py-32 bg-[var(--limestone)]">
        <div className="container-veraia">
          <Reveal y={30} className="max-w-[700px]">
            <SectionEyebrow number="02" word="Restore," italic="Gently" />
            <h2 className="mt-5 type-h2">
              Four spaces built for{" "}
              <span className="font-serif-italic">unhurried stillness.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
            {WELLNESS_SPACES.map((space, idx) => (
              <Reveal key={space.title} y={32} delay={(idx % 2) * 90} className="h-full">
                <article className="group h-full flex flex-col space-y-4">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--sand)]">
                    <img
                      src={space.image}
                      alt={space.title}
                      className="veraia-zoom-105 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pt-1">
                    <h3 className="type-h3">{space.title}</h3>
                    <span className="text-[13px] text-[var(--taupe)] shrink-0">
                      {space.duration}
                    </span>
                  </div>
                  <p className="type-body">{space.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 03 — SMALL RITUALS, DEEP REST */}
      <section className="py-24 md:py-32 bg-[var(--sand)] border-y border-[var(--line-dark)]">
        <div className="container-veraia">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal y={30} className="lg:col-span-5 space-y-5">
              <SectionEyebrow number="03" word="Small Rituals," italic="Deep Rest" />
              <h2 className="type-h2">Daily rhythms across the estate.</h2>
              <p className="type-body">
                Complimentary gentle practices woven softly into the estate calendar — join as
                you wish, or simply listen from your veranda.
              </p>
            </Reveal>

            <Reveal y={30} delay={100} className="lg:col-span-7">
              <div className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
                {WELLNESS_RITUALS.map((ritual) => (
                  <div key={ritual.num} className="py-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                    <div className="space-y-1.5 max-w-[480px]">
                      <span className="text-[12px] text-[var(--taupe)]">({ritual.num})</span>
                      <h3 className="type-h4">{ritual.title}</h3>
                      <p className="type-body">{ritual.text}</p>
                    </div>
                    <span className="font-serif-italic text-[20px] text-[var(--ink)] shrink-0">
                      {ritual.time}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 04 — QUESTIONS, ANSWERED */}
      <section className="py-24 md:py-28 bg-[var(--limestone)]">
        <div className="container-veraia max-w-[960px]">
          <Reveal y={30} className="mb-12">
            <SectionEyebrow number="04" word="Questions," italic="Answered" />
            <h2 className="mt-5 type-h2">Before your ritual</h2>
          </Reveal>
          <Reveal y={24}>
            <FaqAccordion items={WELLNESS_FAQS} />
          </Reveal>
        </div>
      </section>

      <ClosingBanner
        eyebrowNumber="05"
        eyebrowWord="Quiet"
        eyebrowItalic="Balance"
        titlePlain="Breathe Deeply."
        titleItalic="Rest Easily."
      />
    </div>
  );
}
