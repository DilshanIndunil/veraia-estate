import type { Metadata } from "next";
import React from "react";
import { BRAND } from "@/data/brand";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { VeraiaButton } from "@/components/VeraiaButton";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Veraia Estate in Kandy Highlands collects, safeguards, and handles guest reservation and enquiry details.",
};

const POLICY_SECTIONS = [
  {
    title: "Information we collect",
    body: "When you submit a stay enquiry, gathering request, or direct correspondence with our estate host, we receive only the information you choose to share — including your name, email address, telephone number, desired dates, and hospitality notes.",
  },
  {
    title: "How we use it",
    body: "We use your details solely to verify suite availability, prepare dietary or wellness arrangements, coordinate Colombo transfers or scenic flights, and communicate with you before and during your stay.",
  },
  {
    title: "Sharing",
    body: "We never sell, trade, or share guest contact details with external advertisers or data brokers. Details are shared only with trusted local transfer or aviation partners when strictly necessary to fulfil your confirmed travel request.",
  },
  {
    title: "Cookies",
    body: "This website uses minimal essential browser state for fast navigation and embeds Google Maps on our Contact page to help locate Hanthana Ridge Road.",
  },
  {
    title: "Your rights",
    body: "You may request access to, correction of, or removal of your personal correspondence at any time without delay.",
  },
  {
    title: "Contact",
    body: `Questions about how Veraia Estate safeguards guest privacy may be addressed directly to ${BRAND.email} or ${BRAND.phone}.`,
  },
] as const;

export default function PrivacyPage() {
  return (
    <div className="bg-[var(--limestone)] pt-32 md:pt-40 pb-24">
      <div className="container-veraia max-w-[860px]">
        <Reveal immediate y={20}>
          <SectionEyebrow number="01" word="Legal —" italic="Privacy" />
          <h1 className="mt-6 type-h1">Privacy Policy</h1>
          <p className="mt-4 type-body">
            Last updated December 2026 · {BRAND.name} Estate, {BRAND.address}.
          </p>
        </Reveal>

        <div className="mt-14 divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
          {POLICY_SECTIONS.map((sec) => (
            <Reveal key={sec.title} y={24} className="py-9 space-y-3">
              <h2 className="type-h3">{sec.title}</h2>
              <p className="text-[15px] leading-[1.72] text-[var(--taupe)]">{sec.body}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <VeraiaButton label="Contact Estate Host" href="/contact" variant="dark" />
          <VeraiaButton label="Return Home" href="/" variant="outline-dark" />
        </div>
      </div>
    </div>
  );
}
