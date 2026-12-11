import React from "react";
import { SectionEyebrow } from "./SectionEyebrow";
import { VeraiaButton } from "./VeraiaButton";
import { Reveal } from "./MotionPrimitives";

export function ClosingBanner({
  eyebrowNumber = "06",
  eyebrowWord = "Slow",
  eyebrowItalic = "Living",
  titlePlain = "Arrive Without Hurry.",
  titleItalic = "Stay Without Reason.",
  description = "Leave the schedule behind. Let the morning take its time, let the afternoon wander, and allow the evening to unfold naturally across Hanthana Ridge.",
  ctaLabel = "Begin Your Stay",
  ctaHref = "/contact",
  image = "/images/slow-living-dark.jpg",
  imageAlt = "Twilight open timber window looking across misty Kandy Highlands valleys",
}: {
  eyebrowNumber?: string;
  eyebrowWord?: string;
  eyebrowItalic?: string;
  titlePlain?: string;
  titleItalic?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="relative w-full min-h-[540px] md:min-h-[620px] overflow-hidden bg-[var(--ink)] flex items-center justify-center text-center">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
        loading="lazy"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(27, 27, 30, 0.56) 0%, rgba(27, 27, 30, 0.72) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="container-veraia relative z-10 py-24">
        <Reveal y={36} className="mx-auto max-w-[780px]">
          <SectionEyebrow
            number={eyebrowNumber}
            word={eyebrowWord}
            italic={eyebrowItalic}
            dark
            centered
          />
          <h2 className="mt-6 type-h2 !text-[var(--white)]">
            {titlePlain}{" "}
            {titleItalic && <span className="font-serif-italic">{titleItalic}</span>}
          </h2>
          <p className="mt-5 mx-auto max-w-[540px] text-[15px] sm:text-[16px] leading-[1.65] text-white/80">
            {description}
          </p>
          <div className="mt-9 flex justify-center">
            <VeraiaButton label={ctaLabel} href={ctaHref} variant="light" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
