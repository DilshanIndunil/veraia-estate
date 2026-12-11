import type { Metadata } from "next";
import React from "react";
import { BRAND } from "@/data/brand";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { VeraiaButton } from "@/components/VeraiaButton";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Reservation terms, deposits, cancellations, check-in hours, and house quiet principles at Veraia Estate in the Kandy Highlands.",
};

const TERMS_SECTIONS = [
  {
    title: "Reservations",
    body: "Stay enquiries submitted through this site are reviewed personally by our Hanthana Ridge desk. Reservations become confirmed upon written acknowledgement detailing your chosen suite, dates, and nightly rate inclusive of daily estate breakfast.",
  },
  {
    title: "Deposits & payment",
    body: "A 30% confirmation deposit secures suite and residence dates, with the remaining balance settled upon arrival or 14 days prior to peak highland season stays.",
  },
  {
    title: "Cancellations",
    body: "Date changes or cancellations made at least 14 days prior to arrival receive a full refund of any deposit paid. Modifications within 14 days are gladly credited toward a future stay within twelve months whenever possible.",
  },
  {
    title: "Check-in & check-out",
    body: `Check-in opens at ${BRAND.checkIn} and check-out is at ${BRAND.checkOut}. Early arrival tea in the garden courtyard and unhurried late departure are accommodated subject to suite availability.`,
  },
  {
    title: "During your stay",
    body: "Veraia is conceived as a serene hillside sanctuary. We gently ask all guests to preserve quiet courtyard acoustics after 10:00 PM and keep drone photography strictly off estate grounds to honour every guest’s privacy.",
  },
  {
    title: "Liability",
    body: "While we take every reasonable care to safeguard guests and personal belongings across the estate, Veraia Estate cannot assume liability for unattended valuables outside in-suite safes or unforeseen weather disruptions to third-party aviation transfers.",
  },
] as const;

export default function TermsPage() {
  return (
    <div className="bg-[var(--limestone)] pt-32 md:pt-40 pb-24">
      <div className="container-veraia max-w-[860px]">
        <Reveal immediate y={20}>
          <SectionEyebrow number="01" word="Legal —" italic="Terms" />
          <h1 className="mt-6 type-h1">Terms &amp; Conditions</h1>
          <p className="mt-4 type-body">
            Last updated December 2026 · Clear stay guidelines for guests at {BRAND.name} Estate.
          </p>
        </Reveal>

        <div className="mt-14 divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
          {TERMS_SECTIONS.map((sec) => (
            <Reveal key={sec.title} y={24} className="py-9 space-y-3">
              <h2 className="type-h3">{sec.title}</h2>
              <p className="text-[15px] leading-[1.72] text-[var(--taupe)]">{sec.body}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <VeraiaButton label="Plan Your Stay" href="/contact" variant="dark" />
          <VeraiaButton label="Privacy Policy" href="/privacy" variant="outline-dark" />
        </div>
      </div>
    </div>
  );
}
