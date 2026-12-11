import React from "react";
import { SectionEyebrow } from "./SectionEyebrow";
import { VeraiaButton } from "./VeraiaButton";
import { Reveal } from "./MotionPrimitives";

export function ClosingBanner({
  eyebrowNumber = "06",
  eyebrowWord = "Slow",
  eyebrowItalic = "Living",
  titleLine1 = "Arrive Without Hurry.",
  titleLine2Plain = "Stay Without",
  titleLine2Italic = "Reason.",
  titlePlain,
  titleItalic,
  description = "Leave the schedule behind. Let the morning take its time, let the afternoon wander, and allow the evening to unfold naturally.",
  ctaLabel = "Begin Your Stay",
  ctaHref = "/contact",
  image = "/images/slow-living-dark.jpg",
  imageAlt = "Twilight open ridge overlooking misty Kandy Highlands valleys",
}: {
  eyebrowNumber?: string;
  eyebrowWord?: string;
  eyebrowItalic?: string;
  titleLine1?: string;
  titleLine2Plain?: string;
  titleLine2Italic?: string;
  titlePlain?: string;
  titleItalic?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="relative w-full min-h-[76vh] lg:min-h-[88vh] overflow-hidden bg-[var(--ink)] flex items-center justify-center text-center">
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
            "linear-gradient(180deg, rgba(27, 27, 30, 0.48) 0%, rgba(27, 27, 30, 0.68) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="container-veraia relative z-10 py-24">
        <Reveal y={36} className="mx-auto max-w-[820px]">
          <SectionEyebrow
            number={eyebrowNumber}
            word={eyebrowWord}
            italic={eyebrowItalic}
            dark
            centered
          />
          <h2 className="mt-6 type-h2 !text-[var(--white)] !text-[clamp(38px,5.2vw,76px)] !leading-[1.03]">
            {titlePlain ? (
              <>
                {titlePlain}{" "}
                {titleItalic && <span className="font-serif-italic">{titleItalic}</span>}
              </>
            ) : (
              <>
                {titleLine1}
                <br />
                {titleLine2Plain}{" "}
                <span className="font-serif-italic">{titleLine2Italic}</span>
              </>
            )}
          </h2>
          <p className="mt-5 mx-auto max-w-[520px] text-[15px] sm:text-[16px] leading-[1.65] text-white/82">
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
