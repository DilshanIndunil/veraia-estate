import React from "react";
import { ArrowDown } from "lucide-react";
import { BRAND } from "@/data/brand";
import { SectionEyebrow } from "./SectionEyebrow";
import { Reveal } from "./MotionPrimitives";

/** Exact Avenelle Inner-Page Hero (~86vh, bottom-left stacked H1+subtitle + bottom-right SCROLL DOWN cue) */
export function PageHero({
  number = "01",
  eyebrowWord,
  eyebrowItalic,
  titlePlain,
  titleItalic,
  description,
  image,
  imageAlt,
  pageLabel,
}: {
  number?: string;
  eyebrowWord: string;
  eyebrowItalic?: string;
  titlePlain: string;
  titleItalic?: string;
  description: string;
  image: string;
  imageAlt: string;
  pageLabel?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}) {
  const cueTitle = pageLabel ?? eyebrowItalic ?? eyebrowWord;

  return (
    <section className="relative w-full min-h-[78vh] lg:min-h-[86vh] max-h-[860px] overflow-hidden bg-[var(--ink)] flex items-end">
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
            "linear-gradient(180deg, rgba(27, 27, 30, 0.34) 0%, rgba(27, 27, 30, 0.22) 44%, rgba(27, 27, 30, 0.78) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="container-veraia relative z-10 pt-36 pb-12 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-5">
            <Reveal immediate y={18} delay={0}>
              <SectionEyebrow
                number={number}
                word={eyebrowWord}
                italic={eyebrowItalic}
                dark
              />
            </Reveal>

            <Reveal immediate y={28} delay={80}>
              <h1 className="type-h1 !text-[var(--white)] !text-[clamp(42px,5.8vw,82px)] !leading-[1.0]">
                {titlePlain}
                {titleItalic && (
                  <>
                    <br />
                    <span className="font-serif-italic">{titleItalic}</span>
                  </>
                )}
              </h1>
            </Reveal>

            <Reveal immediate y={24} delay={150}>
              <p className="text-[15px] sm:text-[16px] leading-[1.6] text-white/82 max-w-[460px]">
                {description}
              </p>
            </Reveal>
          </div>

          <Reveal
            immediate
            y={20}
            delay={200}
            className="hidden lg:flex lg:col-span-4 flex-col items-end gap-1.5 text-right pb-1"
          >
            <span className="inline-flex items-center gap-2 type-caps text-white/80">
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Scroll down</span>
            </span>
            <span className="text-[13px] text-white/60">
              {BRAND.name} — {cueTitle}
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
