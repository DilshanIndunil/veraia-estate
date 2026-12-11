import type { Metadata } from "next";
import React from "react";
import { Eye, Maximize2, Users } from "lucide-react";
import { STAY_INCLUSIONS, SUITES_FAQS, VERAIA_SUITES } from "@/data/accommodations";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { VeraiaArrowLink } from "@/components/VeraiaButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ClosingBanner } from "@/components/ClosingBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Suites",
  description:
    "Explore six serene hilltop suites at Veraia Estate in Kandy Highlands — from The Garden Suite to our 135 m² two-bedroom Veraia Residence.",
};

/** Exact Avenelle /suites Pure White 2-Column Editorial Card Grid */
export default function SuitesPage() {
  return (
    <div className="bg-[var(--white)]">
      <PageHero
        number="01"
        eyebrowWord="The"
        eyebrowItalic="Suites"
        pageLabel="Suites"
        titlePlain="Suites of Quiet"
        titleItalic="Comfort"
        description="Six generous hillside sanctuaries designed for long mornings, private stone terraces, and unbroken views over misty Kandy tea ridges."
        image="/images/suite-tea-ridge.jpg"
        imageAlt="The Tea Ridge Suite overlooking misty emerald Kandy Highlands hills"
      />

      {/* SEC 02 — SPACE TO LINGER (Pure White 2-Column Editorial Grid Matching Avenelle /suites) */}
      <section className="py-24 md:py-32 bg-[var(--white)]">
        <div className="container-veraia">
          <Reveal y={30} className="max-w-[700px]">
            <SectionEyebrow number="02" word="Space to" italic="Linger" />
            <h2 className="mt-5 type-h2">
              Six sanctuaries shaped by{" "}
              <span className="font-serif-italic">open horizons.</span>
            </h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
            {VERAIA_SUITES.map((suite, idx) => (
              <Reveal key={suite.id} y={32} delay={(idx % 2) * 80} className="h-full">
                <article className="group h-full flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--sand)]">
                      <img
                        src={suite.image}
                        alt={suite.name}
                        className="veraia-zoom-104 h-full w-full object-cover"
                        loading="lazy"
                      />
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[rgba(20,20,22,0.42)] backdrop-blur-[12px] px-3.5 py-1.5 text-[12px] text-white">
                        <Eye className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        <span>{suite.view}</span>
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-start gap-2.5">
                        <span className="text-[12px] text-[var(--taupe)] pt-1">
                          0{idx + 1}
                        </span>
                        <h3 className="type-h3 !text-[28px] sm:!text-[34px]">{suite.name}</h3>
                      </div>
                      <p className="type-body pl-6">{suite.description}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--line-dark)] flex flex-wrap items-center justify-between gap-4 text-[13px] text-[var(--taupe)]">
                    <div className="flex items-center gap-5">
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        <span>{suite.area}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        <span>{suite.guests}</span>
                      </span>
                    </div>

                    <VeraiaArrowLink
                      label="Enquire"
                      href={`/contact?stay=${encodeURIComponent(`${suite.name} (${suite.rate})`)}`}
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 03 — EVERY STAY INCLUDES */}
      <section className="py-24 md:py-28 bg-[var(--limestone)] border-y border-[var(--line-dark)]">
        <div className="container-veraia">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal y={30} className="lg:col-span-5">
              <SectionEyebrow number="03" word="Every Stay" italic="Includes" />
              <h2 className="mt-5 type-h2">
                Quietly considered,{" "}
                <span className="font-serif-italic">from arrival.</span>
              </h2>
            </Reveal>

            <Reveal y={30} delay={100} className="lg:col-span-7">
              <ul className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
                {STAY_INCLUSIONS.map((inc, i) => (
                  <li key={inc} className="py-5 flex items-baseline gap-5">
                    <span className="text-[12px] text-[var(--taupe)] shrink-0">
                      0{i + 1}
                    </span>
                    <span className="text-[16px] text-[var(--ink)]">{inc}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 04 — EVERYTHING YOU NEED TO KNOW */}
      <section className="py-24 md:py-28 bg-[var(--white)]">
        <div className="container-veraia max-w-[960px]">
          <Reveal y={30} className="mb-12">
            <SectionEyebrow number="04" word="Stay" italic="Questions" />
            <h2 className="mt-5 type-h2">Everything You Need to Know</h2>
          </Reveal>
          <Reveal y={24}>
            <FaqAccordion items={SUITES_FAQS} />
          </Reveal>
        </div>
      </section>

      <ClosingBanner
        eyebrowNumber="05"
        eyebrowWord="Your Suite"
        eyebrowItalic="Awaits"
        titleLine1="Your Suite Awaits,"
        titleLine2Plain=""
        titleLine2Italic="Quietly."
      />
    </div>
  );
}
