import type { Metadata } from "next";
import React from "react";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { VeraiaButton } from "@/components/VeraiaButton";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested hillside page at Veraia Estate could not be found.",
};

export default function NotFound() {
  return (
    <section className="min-h-[76vh] flex items-center bg-[var(--limestone)] pt-32 pb-24">
      <div className="container-veraia">
        <Reveal immediate y={20}>
          <SectionEyebrow number="404" word="Path" italic="Unmapped" />
          <p className="mt-6 font-serif-italic text-[84px] sm:text-[120px] leading-none text-[var(--ink)]">
            404
          </p>
          <h1 className="mt-4 type-h2">
            This hillside trail does not <span className="font-serif-italic">exist.</span>
          </h1>
          <p className="mt-5 max-w-[500px] type-lead">
            The page you followed may have moved or been archived. Return to the estate
            overview or wander through our suites below.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <VeraiaButton label="Return Home" href="/" variant="dark" />
            <VeraiaButton label="Explore Suites" href="/suites" variant="outline-dark" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
