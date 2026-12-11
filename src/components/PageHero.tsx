import React from "react";
import { SectionEyebrow } from "./SectionEyebrow";
import { VeraiaButton } from "./VeraiaButton";
import { Reveal } from "./MotionPrimitives";

export function PageHero({
  number = "01",
  eyebrowWord,
  eyebrowItalic,
  titlePlain,
  titleItalic,
  description,
  image,
  imageAlt,
  primaryCta,
  secondaryCta,
}: {
  number?: string;
  eyebrowWord: string;
  eyebrowItalic?: string;
  titlePlain: string;
  titleItalic?: string;
  description: string;
  image: string;
  imageAlt: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}) {
  return (
    <section className="relative w-full min-h-[72vh] lg:min-h-[78vh] overflow-hidden bg-[var(--ink)] flex items-end">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
        fetchPriority="high"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(27, 27, 30, 0.34) 0%, rgba(27, 27, 30, 0.24) 40%, rgba(27, 27, 30, 0.78) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="container-veraia relative z-10 pt-36 pb-14 md:pb-20">
        <Reveal immediate y={20} delay={0}>
          <SectionEyebrow
            number={number}
            word={eyebrowWord}
            italic={eyebrowItalic}
            dark
          />
        </Reveal>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <Reveal immediate y={28} delay={100} className="lg:col-span-7">
            <h1 className="type-h1 !text-[var(--white)]">
              {titlePlain}{" "}
              {titleItalic && <span className="font-serif-italic">{titleItalic}</span>}
            </h1>
          </Reveal>

          <Reveal immediate y={28} delay={180} className="lg:col-span-5 lg:pb-1">
            <p className="text-[15px] sm:text-[16px] leading-[1.6] text-white/82 max-w-[440px]">
              {description}
            </p>
            {(primaryCta || secondaryCta) && (
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {primaryCta && (
                  <VeraiaButton
                    label={primaryCta.label}
                    href={primaryCta.href}
                    variant="light"
                  />
                )}
                {secondaryCta && (
                  <VeraiaButton
                    label={secondaryCta.label}
                    href={secondaryCta.href}
                    variant="outline-light"
                  />
                )}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
