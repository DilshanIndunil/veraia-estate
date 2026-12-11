import type { Metadata } from "next";
import React from "react";
import { GATHERING_OCCASIONS } from "@/data/brand";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { VeraiaButton } from "@/components/VeraiaButton";
import { ClosingBanner } from "@/components/ClosingBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Gatherings",
  description:
    "Host intimate weddings, milestone family celebrations, private courtyard dining, and executive retreats at Veraia Estate in the Kandy Highlands.",
};

export default function GatheringsPage() {
  return (
    <div className="bg-[var(--limestone)]">
      <PageHero
        number="01"
        eyebrowWord="Private"
        eyebrowItalic="Gatherings"
        titlePlain="Gather"
        titleItalic="Beautifully"
        description="Luminous limestone courtyards, long candlelit tables beneath highland stars, and exclusive-use estate hosting for unhurried celebrations."
        image="/images/gatherings-main.jpg"
        imageAlt="Long candlelit travertine courtyard celebration table at twilight at Veraia"
        primaryCta={{ label: "Enquire for an Event", href: "/contact?stay=Private%20Gathering%20%2F%20Full%20Estate%20Buyout" }}
      />

      {/* SEC 02 — OCCASIONS WORTH GATHERING FOR */}
      <section className="py-24 md:py-32 bg-[var(--limestone)]">
        <div className="container-veraia">
          <Reveal y={30} className="max-w-[700px]">
            <SectionEyebrow number="02" word="Occasions Worth" italic="Gathering For" />
            <h2 className="mt-5 type-h2">
              Intimate celebrations held in{" "}
              <span className="font-serif-italic">complete privacy.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
            {GATHERING_OCCASIONS.map((occ, idx) => (
              <Reveal key={occ.num} y={32} delay={(idx % 2) * 90} className="h-full">
                <article className="group h-full flex flex-col space-y-5 border-b border-[var(--line-dark)] pb-10">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--sand)]">
                    <img
                      src={occ.image}
                      alt={occ.title}
                      className="veraia-zoom-105 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-4 text-[12px] uppercase tracking-[0.04em] text-[var(--taupe)]">
                    <span>({occ.num})</span>
                    <span className="text-[var(--ink)]">{occ.capacity}</span>
                  </div>
                  <h3 className="type-h3">{occ.title}</h3>
                  <p className="type-body">{occ.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 03 — MADE FOR MEANINGFUL MOMENTS */}
      <section className="py-24 md:py-28 bg-[var(--sand)] border-y border-[var(--line-dark)]">
        <div className="container-veraia">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal y={30} className="lg:col-span-6 space-y-6">
              <SectionEyebrow number="03" word="Exclusive" italic="Estate" />
              <h2 className="type-h2">Made for Meaningful Moments</h2>
              <p className="type-lead">
                Reserve all six suites and five rooms exclusively so your guests inhabit the
                entire hilltop sanctuary — from morning pool swims to long midnight dinners
                with bespoke menus and floral arrangements gathered from our estate gardens.
              </p>
              <div className="pt-2">
                <VeraiaButton
                  label="Speak With Our Events Host"
                  href="/contact?stay=Private%20Gathering%20%2F%20Full%20Estate%20Buyout"
                  variant="dark"
                />
              </div>
            </Reveal>

            <Reveal y={30} delay={120} className="lg:col-span-6">
              <div className="aspect-[4/3.2] w-full overflow-hidden bg-[var(--limestone)]">
                <img
                  src="/images/dining-pavilion.jpg"
                  alt="Candlelit evening dining table under limestone pavilion at Veraia"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ClosingBanner
        eyebrowNumber="04"
        eyebrowWord="Shared"
        eyebrowItalic="Tables"
        titlePlain="Gather Slowly."
        titleItalic="Celebrate Fully."
      />
    </div>
  );
}
