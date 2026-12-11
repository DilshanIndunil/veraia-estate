import type { Metadata } from "next";
import React from "react";
import { BRAND, buildVeraiaWhatsApp } from "@/data/brand";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { StayEnquiryForm } from "@/components/StayEnquiryForm";
import { VeraiaButton } from "@/components/VeraiaButton";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact & Reservations",
  description:
    "Plan your stay, arrange Colombo airport or seaplane transfers, or enquire about private gatherings at Veraia Estate in Kandy Highlands, Sri Lanka.",
};

const ARRIVAL_NOTES = [
  { label: "Check-in / Check-out", value: `${BRAND.checkIn} arrival · ${BRAND.checkOut} departure` },
  { label: "From Colombo Airport (CMB)", value: "3 hours via private chauffeured transfer arranged by our host" },
  { label: "By Scenic Seaplane", value: "35-minute flight from Colombo to Victoria Reservoir + 25 min drive" },
  { label: "From Kandy Town", value: "30 minutes ascending quiet Hanthana Ridge Road" },
] as const;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ stay?: string }>;
}) {
  const params = await searchParams;
  const whatsappHref = buildVeraiaWhatsApp(
    `Hello ${BRAND.name} Estate Host, I would love assistance planning a stay in the Kandy Highlands.`
  );

  return (
    <div className="bg-[var(--white)]">
      <PageHero
        number="01"
        eyebrowWord="Contact &"
        eyebrowItalic="Booking"
        pageLabel="Contact"
        titlePlain="Your Stay"
        titleItalic="Begins Here"
        description="Share your preferred dates, suite, or occasion below — our estate host in the Kandy Highlands responds personally to every enquiry within one working day."
        image="/images/courtyard-about.jpg"
        imageAlt="Sunlit limestone courtyard entrance at Veraia Estate in Kandy Highlands"
      />

      {/* SEC 02 — GET IN TOUCH + EDITORIAL ALABASTER FORM PANEL (Pure White Page Bg) */}
      <section className="py-24 md:py-32 bg-[var(--white)]">
        <div className="container-veraia">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal y={30} className="lg:col-span-5 space-y-8">
              <div>
                <SectionEyebrow number="02" word="Get in" italic="Touch" />
                <h2 className="mt-5 type-h2">
                  Personal hosting,{" "}
                  <span className="font-serif-italic">never automated.</span>
                </h2>
              </div>

              <div className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)] text-[14px]">
                <div className="py-5">
                  <p className="type-caps text-[var(--taupe)]">Estate Address</p>
                  <p className="mt-1.5 text-[16px] text-[var(--ink)]">{BRAND.address}</p>
                </div>
                <div className="py-5">
                  <p className="type-caps text-[var(--taupe)]">Email</p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="mt-1.5 inline-block text-[16px] text-[var(--ink)] hover:text-[var(--taupe)] transition-colors"
                  >
                    {BRAND.email}
                  </a>
                </div>
                <div className="py-5">
                  <p className="type-caps text-[var(--taupe)]">Direct Telephone</p>
                  <a
                    href={BRAND.phoneHref}
                    className="mt-1.5 inline-block text-[16px] text-[var(--ink)] hover:text-[var(--taupe)] transition-colors"
                  >
                    {BRAND.phone}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <VeraiaButton
                  label="Message on WhatsApp"
                  href={whatsappHref}
                  external
                  variant="outline-dark"
                />
              </div>

              {/* Left Portrait Architectural Detail Photo (Exact Avenelle /contact Rhythm) */}
              <div className="pt-2 aspect-[4/4.6] max-w-[300px] overflow-hidden bg-[var(--sand)]">
                <img
                  src="/images/suite-terrace.jpg"
                  alt="Shaded stone terrace pergola at Veraia Estate"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>

            <Reveal y={30} delay={120} className="lg:col-span-7">
              <StayEnquiryForm defaultOption={params.stay} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 03 — BEFORE YOU ARRIVE */}
      <section className="py-20 md:py-24 bg-[var(--limestone)] border-y border-[var(--line-dark)]">
        <div className="container-veraia max-w-[1000px]">
          <Reveal y={28}>
            <SectionEyebrow number="03" word="Before You" italic="Arrive" />
            <h2 className="mt-4 type-h2">Reaching Hanthana Ridge</h2>
          </Reveal>

          <dl className="mt-10 divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
            {ARRIVAL_NOTES.map((n) => (
              <div
                key={n.label}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <dt className="sm:col-span-4 type-caps text-[var(--ink)]">{n.label}</dt>
                <dd className="sm:col-span-8 text-[15px] text-[var(--taupe)]">{n.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SEC 04 — FIND US IN KANDY HIGHLANDS */}
      <section className="py-20 md:py-24 bg-[var(--white)]">
        <div className="container-veraia">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <Reveal y={28}>
              <SectionEyebrow number="04" word="Find Us in" italic="Kandy Highlands" />
              <h2 className="mt-4 type-h2">
                {BRAND.coordsLat}, {BRAND.coordsLng}
              </h2>
            </Reveal>
            <Reveal y={28} delay={80}>
              <VeraiaButton
                label="Get Directions"
                href={BRAND.mapsUrl}
                external
                variant="outline-dark"
              />
            </Reveal>
          </div>

          <Reveal y={28}>
            <div className="w-full h-[420px] sm:h-[480px] border border-[var(--line-dark)] bg-[var(--sand)] overflow-hidden">
              <iframe
                title="Veraia Estate Hanthana Ridge Kandy Highlands Map"
                src="https://www.google.com/maps?q=Hanthana+Mountain+Range+Kandy+Sri+Lanka&z=13&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
