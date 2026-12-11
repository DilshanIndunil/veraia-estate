import type { Metadata } from "next";
import React from "react";
import { STAY_INCLUSIONS, VERAIA_ROOMS } from "@/data/accommodations";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { VeraiaButton } from "@/components/VeraiaButton";
import { ClosingBanner } from "@/components/ClosingBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Rooms",
  description:
    "Five refined, minimalist guest rooms at Veraia Estate in the Kandy Highlands crafted with lime plaster, reclaimed jakwood, and organic linens.",
};

export default function RoomsPage() {
  return (
    <div className="bg-[var(--limestone)]">
      <PageHero
        number="01"
        eyebrowWord="The"
        eyebrowItalic="Rooms"
        titlePlain="Rooms of"
        titleItalic="Simple Elegance"
        description="Warm, pared-back mountain rooms created for restful nights, open shuttered windows, and quiet everyday comfort."
        image="/images/room-light.jpg"
        imageAlt="Sunlit travertine Light Room bathed in golden highland afternoon rays"
        primaryCta={{ label: "Plan Your Stay", href: "/contact" }}
        secondaryCta={{ label: "Explore Suites", href: "/suites" }}
      />

      {/* SEC 02 — REST, SIMPLY (5 Rooms) */}
      <section className="py-24 md:py-32 bg-[var(--limestone)]">
        <div className="container-veraia">
          <Reveal y={30} className="max-w-[700px]">
            <SectionEyebrow number="02" word="Rest," italic="Simply" />
            <h2 className="mt-5 type-h2">
              Five rooms crafted around{" "}
              <span className="font-serif-italic">restful nights.</span>
            </h2>
          </Reveal>

          <div className="mt-14 divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
            {VERAIA_ROOMS.map((room, idx) => (
              <Reveal key={room.id} y={32} delay={(idx % 2) * 80}>
                <article className="group py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-6 aspect-[4/3] w-full overflow-hidden bg-[var(--sand)]">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="veraia-zoom-104 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] uppercase tracking-[0.05em] text-[var(--taupe)]">
                      <span>{room.subtitle}</span>
                      <span className="text-[var(--ink)]">From {room.rate}</span>
                    </div>
                    <h3 className="type-h3 !text-[30px] sm:!text-[38px]">{room.name}</h3>
                    <p className="text-[15px] leading-[1.68] text-[var(--taupe)]">
                      {room.description}
                    </p>

                    <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[var(--line-dark)] text-[13px]">
                      <div>
                        <dt className="text-[var(--taupe)]">Area</dt>
                        <dd className="mt-0.5 text-[var(--ink)]">{room.area}</dd>
                      </div>
                      <div>
                        <dt className="text-[var(--taupe)]">View</dt>
                        <dd className="mt-0.5 text-[var(--ink)]">{room.view}</dd>
                      </div>
                      <div>
                        <dt className="text-[var(--taupe)]">Bed</dt>
                        <dd className="mt-0.5 text-[var(--ink)]">{room.bed}</dd>
                      </div>
                      <div>
                        <dt className="text-[var(--taupe)]">Guests</dt>
                        <dd className="mt-0.5 text-[var(--ink)]">{room.guests}</dd>
                      </div>
                    </dl>

                    <div className="pt-2">
                      <VeraiaButton
                        label="Enquire for This Room"
                        href={`/contact?stay=${encodeURIComponent(`${room.name} (${room.rate})`)}`}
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

      {/* SEC 03 — DESIGNED AROUND YOUR COMFORT */}
      <section className="py-24 md:py-28 bg-[var(--sand)] border-t border-[var(--line-dark)]">
        <div className="container-veraia">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal y={30} className="lg:col-span-5">
              <SectionEyebrow number="03" word="Designed Around" italic="Comfort" />
              <h2 className="mt-5 type-h2">Every essential, nothing extraneous.</h2>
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

      <ClosingBanner
        eyebrowNumber="04"
        eyebrowWord="Restful"
        eyebrowItalic="Nights"
        titlePlain="Wake Slowly."
        titleItalic="Rest Completely."
      />
    </div>
  );
}
