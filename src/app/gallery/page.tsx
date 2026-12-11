import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { GalleryGrid } from "@/components/GalleryGrid";
import { ClosingBanner } from "@/components/ClosingBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A visual study of Veraia Estate — warm limestone architecture, hillside suites, seasonal highland tables, travertine pool, and misty Hanthana landscapes.",
};

export default function GalleryPage() {
  return (
    <div className="bg-[var(--limestone)]">
      <PageHero
        number="01"
        eyebrowWord="The"
        eyebrowItalic="Gallery"
        titlePlain="Every Frame Tells"
        titleItalic="a Story"
        description="Light shifting across travertine stone, early morning mist on the tea ridge, and quiet tables prepared with care."
        image="/images/location-aerial.jpg"
        imageAlt="Panoramic architectural view of Veraia Estate nestled in misty Kandy hills"
      />

      <section className="py-24 md:py-32 bg-[var(--limestone)]">
        <div className="container-veraia">
          <Reveal y={30} className="mb-10 max-w-[680px]">
            <SectionEyebrow number="02" word="Moments" italic="Collected" />
            <h2 className="mt-5 type-h2">
              Scenes from a quieter{" "}
              <span className="font-serif-italic">highland rhythm.</span>
            </h2>
          </Reveal>

          <GalleryGrid />
        </div>
      </section>

      <ClosingBanner
        eyebrowNumber="03"
        eyebrowWord="In"
        eyebrowItalic="Person"
        titlePlain="Some Places Are Better"
        titleItalic="in Person."
      />
    </div>
  );
}
