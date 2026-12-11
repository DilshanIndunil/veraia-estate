import type { Metadata } from "next";
import React from "react";
import { STAY_INCLUSIONS, SUITES_FAQS, VERAIA_SUITES } from "@/data/accommodations";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { VeraiaButton } from "@/components/VeraiaButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ClosingBanner } from "@/components/ClosingBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Suites",
  description:
    "Explore six serene hilltop suites at Veraia Estate in Kandy Highlands — from The Garden Suite to our 135 m² two-bedroom Veraia Residence.",
};

export default function SuitesPage() {
  return (
    <div className="bg-[var(--limestone)]">
      <PageHero
        number="01"
        eyebrowWord="The"
        eyebrowItalic="Suites"
        titlePlain="Suites of"
        titleItalic="Quiet Comfort"
        description="Six generous hillside sanctuaries designed for long mornings, private stone terraces, and unbroken views over misty Kandy tea ridges."
        image="/images/suite-tea-ridge.jpg"
        imageAlt="The Tea Ridge Suite overlooking misty emerald Kandy Highlands hills"
        primaryCta={{ label: "Plan Your Stay", href: "/contact" }}
        secondaryCta={{ label: "Explore Rooms", href: "/rooms" }}
      />

      {/* SEC 02 — SPACE TO LINGER (6 Editorial Suites) */}
      <section className="py-24 md:py-32 bg-[var(--limestone)]">
        <div className="container-veraia">
          <Reveal y={30} className="max-w-[700px]">
            <SectionEyebrow number="02" word="Space to" italic="Linger" />
            <h2 className="mt-5 type-h2">
              Six sanctuaries shaped by{" "}
              <span className="font-serif-italic">open horizons.</span>
            </h2>
          </Reveal>

          <div className="mt-14 divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
            {VERAIA_SUITES.map((suite, idx) => (
              <Reveal key={suite.id} y={32} delay={(idx % 2) * 80}>
                <article className="group py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-6 aspect-[4/3] w-full overflow-hidden bg-[var(--sand)]">
                    <img
                      src={suite.image}
                      alt={suite.name}
                      className="veraia-zoom-104 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] uppercase tracking-[0.05em] text-[var(--taupe)]">
                      <span>{suite.subtitle}</span>
                      <span className="text-[var(--ink)]">From {suite.rate}</span>
                    </div>

                    <h3 className="type-h3 !text-[30px] sm:!text-[38px]">{suite.name}</h3>
                    <p className="text-[15px] leading-[1.68] text-[var(--taupe)]">
                      {suite.description}
                    </p>

                    <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[var(--line-dark)] text-[13px]">
                      <div>
                        <dt className="text-[var(--taupe)]">Area</dt>
                        <dd className="mt-0.5 text-[var(--ink)]">{suite.area}</dd>
                      </div>
                      <div>
                        <dt className="text-[var(--taupe)]">View</dt>
                        <dd className="mt-0.5 text-[var(--ink)]">{suite.view}</dd>
                      </div>
                      <div>
                        <dt className="text-[var(--taupe)]">Bed</dt>
                        <dd className="mt-0.5 text-[var(--ink)]">{suite.bed}</dd>
                      </div>
                      <div>
                        <dt className="text-[var(--taupe)]">Guests</dt>
                        <dd className="mt-0.5 text-[var(--ink)]">{suite.guests}</dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap gap-2">
                      {suite.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-full bg-[var(--sand)] px-3.5 py-1.5 text-[12px] text-[var(--ink)]"
                        >
                          {h}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
                      <VeraiaButton
                        label="Enquire for This Suite"
                        href={`/contact?stay=${encodeURIComponent(`${suite.name} (${suite.rate})`)}`}
                        variant="dark"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 03 — EVERY STAY INCLUDES */}
      <section className="py-24 md:py-28 bg-[var(--sand)] border-y border-[var(--line-dark)]">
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
      <section className="py-24 md:py-28 bg-[var(--limestone)]">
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
        titlePlain="Your Suite Awaits,"
        titleItalic="Quietly."
      />
    </div>
  );
}
