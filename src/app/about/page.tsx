import type { Metadata } from "next";
import React from "react";
import { ABOUT_TIMELINE, ARCHITECTURAL_PILLARS, BRAND } from "@/data/brand";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { EstateSeal } from "@/components/EstateSeal";
import { ClosingBanner } from "@/components/ClosingBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story, architectural philosophy, and decade of quiet luxury hospitality on Hanthana Ridge in the Kandy Highlands at Veraia Estate.",
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--limestone)]">
      <PageHero
        number="01"
        eyebrowWord="About"
        eyebrowItalic={BRAND.name}
        titlePlain="A Place Made for"
        titleItalic="Slowing Down"
        description="Set on six terraced acres of highland tea land above Kandy, Veraia was conceived as an architectural pause — honest stone, soft natural light, and generous silence."
        image="/images/courtyard-about.jpg"
        imageAlt="Sunlit travertine courtyard and quiet reflection channel at Veraia Estate"
        primaryCta={{ label: "Plan Your Stay", href: "/contact" }}
      />

      {/* SEC 02 — STAY WITH INTENTION */}
      <section className="py-24 md:py-32 bg-[var(--limestone)]">
        <div className="container-veraia">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal y={30} className="lg:col-span-5 space-y-6">
              <SectionEyebrow number="02" word="Stay With" italic="Intention" />
              <h2 className="type-h2">
                Quiet architecture shaped around{" "}
                <span className="font-serif-italic">mountain light.</span>
              </h2>
              <div className="pt-4">
                <EstateSeal size={120} />
              </div>
            </Reveal>

            <Reveal y={30} delay={120} className="lg:col-span-7 space-y-6">
              <p className="type-lead !text-[var(--ink)]">
                At {BRAND.name}, luxury is never measured by ornament or spectacle. It lives in
                the quiet weight of hand-trowelled lime plaster, the cool air moving down
                Hanthana Ridge at sunrise, and the rare relief of an unhurried afternoon.
              </p>
              <p className="type-body">
                Built alongside Sri Lankan stonemasons, joiners, and landscape custodians, every
                pavilion follows the original contours of the hillside so tea terraces,
                frangipani groves, and open skies remain the central experience of your stay.
              </p>
              <div className="pt-4 aspect-[16/10] w-full overflow-hidden bg-[var(--sand)]">
                <img
                  src="/images/location-aerial.jpg"
                  alt="Veraia limestone estate nestled among misty emerald Hanthana hills"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 03 — VERAIA, THEN & NOW (5-Chapter Timeline) */}
      <section className="py-24 md:py-32 bg-[var(--sand)] border-y border-[var(--line-dark)]">
        <div className="container-veraia">
          <Reveal y={30} className="max-w-[700px]">
            <SectionEyebrow number="03" word="Veraia," italic="Then & Now" />
            <h2 className="mt-5 type-h2">
              Ten years of quiet{" "}
              <span className="font-serif-italic">stewardship.</span>
            </h2>
          </Reveal>

          <div className="mt-14 divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
            {ABOUT_TIMELINE.map((item, idx) => (
              <Reveal key={item.year} y={24} delay={idx * 60}>
                <div className="py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline">
                  <span className="md:col-span-2 font-serif-italic text-[28px] text-[var(--taupe)]">
                    {item.year}
                  </span>
                  <h3 className="md:col-span-4 type-h3">{item.title}</h3>
                  <p className="md:col-span-6 text-[15px] leading-[1.68] text-[var(--taupe)]">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 04 — SPACES THAT BREATHE */}
      <section className="py-24 md:py-32 bg-[var(--limestone)]">
        <div className="container-veraia">
          <Reveal y={30} className="max-w-[680px]">
            <SectionEyebrow number="04" word="Spaces That" italic="Breathe" />
            <h2 className="mt-5 type-h2">
              Natural textures, soft light,{" "}
              <span className="font-serif-italic">honest materials.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7">
            {ARCHITECTURAL_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} y={30} delay={idx * 90} className="h-full">
                <article className="group h-full flex flex-col space-y-5">
                  <div className="aspect-[4/4.4] w-full overflow-hidden bg-[var(--sand)]">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="veraia-zoom-105 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="space-y-2.5">
                    <h3 className="type-h3 font-serif-italic">{pillar.title}</h3>
                    <p className="type-body">{pillar.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingBanner
        eyebrowNumber="05"
        eyebrowWord="Welcome to"
        eyebrowItalic={BRAND.name}
        titlePlain="Come Slowly."
        titleItalic="Stay Longer."
      />
    </div>
  );
}
