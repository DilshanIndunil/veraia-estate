import type { Metadata } from "next";
import React from "react";
import { BRAND, DINING_SPACES } from "@/data/brand";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { VeraiaButton } from "@/components/VeraiaButton";
import { ClosingBanner } from "@/components/ClosingBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Dining",
  description:
    "Seasonal harvest-led highland dining across four open-air and candlelit limestone spaces at Veraia Estate in Kandy Highlands, Sri Lanka.",
};

const DINING_INFO = [
  { label: "Breakfast", value: "7:00 AM – 11:00 AM · Morning Conservatory or Suite Terrace" },
  { label: "Long Lunch", value: "12:00 PM – 4:30 PM · The Garden Pavilion" },
  { label: "Sunset Hour", value: "5:00 PM – 8:00 PM · The Sunset Veranda" },
  { label: "Dinner", value: "7:00 PM – 10:30 PM · The Veraia Table (daily changing menu)" },
  { label: "Dietary Care", value: "Plant-based, gluten-free & halal menus tailored daily" },
] as const;

export default function DiningPage() {
  return (
    <div className="bg-[var(--limestone)]">
      <PageHero
        number="01"
        eyebrowWord="Seasonal"
        eyebrowItalic="Dining"
        titlePlain="The Taste of"
        titleItalic={BRAND.name}
        description="Upland heirloom vegetables, freshly toasted Ceylon spices, wood-fired flatbread, and unhurried candlelit tables shaped by the rhythm of the highland harvest."
        image="/images/dining-pavilion.jpg"
        imageAlt="Open-air stone and timber dining pavilion glowing at golden hour at Veraia"
        primaryCta={{ label: "Reserve a Table", href: "/contact" }}
      />

      {/* SEC 02 — FOUR DINING SPACES */}
      <section className="py-24 md:py-32 bg-[var(--limestone)]">
        <div className="container-veraia">
          <Reveal y={30} className="max-w-[700px]">
            <SectionEyebrow number="02" word="Dining" italic="Spaces" />
            <h2 className="mt-5 type-h2">
              Four tables following the{" "}
              <span className="font-serif-italic">arc of the day.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
            {DINING_SPACES.map((space, idx) => (
              <Reveal key={space.num} y={32} delay={(idx % 2) * 90} className="h-full">
                <article className="group h-full flex flex-col space-y-5 border-b border-[var(--line-dark)] pb-10">
                  <div className="aspect-[16/11] w-full overflow-hidden bg-[var(--sand)]">
                    <img
                      src={space.image}
                      alt={space.title}
                      className="veraia-zoom-105 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-4 text-[12px] uppercase tracking-[0.04em] text-[var(--taupe)]">
                    <span>
                      ({space.num}) {space.subtitle}
                    </span>
                    <span className="text-[var(--ink)]">{space.hours}</span>
                  </div>
                  <h3 className="type-h3">{space.title}</h3>
                  <p className="type-body">{space.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 03 — FROM THE LAND TO THE TABLE */}
      <section className="py-24 md:py-32 bg-[var(--sand)] border-y border-[var(--line-dark)]">
        <div className="container-veraia">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal y={32} className="lg:col-span-6">
              <div className="aspect-[4/3.5] w-full overflow-hidden bg-[var(--limestone)]">
                <img
                  src="/images/journal-kitchen.jpg"
                  alt="Freshly harvested highland herbs and stoneware in the Veraia estate kitchen"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>

            <Reveal y={32} delay={120} className="lg:col-span-6 space-y-6">
              <SectionEyebrow number="03" word="From the Land" italic="to the Table" />
              <h2 className="type-h2">
                Harvested each morning{" "}
                <span className="font-serif-italic">minutes away.</span>
              </h2>
              <p className="type-lead">
                Our kitchen writes its evening four-course menu each afternoon around dew-fresh
                leaves from our terraced beds, wild kithul treacle, heirloom Kandyan rice, and
                sustainable southern coastal line-catch.
              </p>
              <div className="pt-2">
                <VeraiaButton label="Read Inside the Kitchen" href="/journal/inside-the-veraia-kitchen" variant="outline-dark" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 04 — DINING INFORMATION */}
      <section className="py-24 md:py-28 bg-[var(--limestone)]">
        <div className="container-veraia max-w-[960px]">
          <Reveal y={30}>
            <SectionEyebrow number="04" word="Dining" italic="Information" />
            <h2 className="mt-5 type-h2">Hours &amp; Table Notes</h2>
          </Reveal>

          <dl className="mt-12 divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
            {DINING_INFO.map((row) => (
              <div
                key={row.label}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <dt className="sm:col-span-4 type-caps text-[var(--ink)]">{row.label}</dt>
                <dd className="sm:col-span-8 text-[15px] text-[var(--taupe)]">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ClosingBanner
        eyebrowNumber="05"
        eyebrowWord="Seasonal,"
        eyebrowItalic="Shared"
        titlePlain="Seasonal, Slow"
        titleItalic="& Shared."
        ctaLabel="Reserve a Table"
      />
    </div>
  );
}
