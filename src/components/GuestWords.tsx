"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GUEST_REVIEWS } from "@/data/brand";
import { SectionEyebrow } from "./SectionEyebrow";

/** Exact Avenelle Section 04 Guest Words (matched 54px 4.9 / 5, geometric quote SVG, italic split, circular avatar) */
export function GuestWords() {
  const [index, setIndex] = useState(0);
  const current = GUEST_REVIEWS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + GUEST_REVIEWS.length) % GUEST_REVIEWS.length);
  const next = () => setIndex((i) => (i + 1) % GUEST_REVIEWS.length);

  return (
    <section className="py-24 md:py-32 bg-[var(--limestone)] border-y border-[var(--line-dark)]">
      <div className="container-veraia">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Rail (~24%): Eyebrow + Matched 54px 4.9 / 5 Rating */}
          <div className="lg:col-span-3 space-y-10">
            <SectionEyebrow number="04" word="Guest" italic="Words" />
            <div>
              <p className="text-[48px] sm:text-[56px] font-normal leading-none tracking-[-0.04em] text-[var(--ink)]">
                <span className="font-serif-italic">4.9</span>{" "}
                <span>/ 5</span>
              </p>
              <p className="mt-3 text-[13px] leading-[1.55] text-[var(--taupe)] max-w-[220px]">
                Average rating from more than 600 guest reviews
              </p>
            </div>
          </div>

          {/* Center Column (~50%): Geometric Quote Icon + Sans/Italic Quote + Avatar Switcher */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-9">
            <div className="space-y-6">
              {/* Crisp Thin-Stroke Geometric Double-Quote SVG (Exact Avenelle Motif) */}
              <svg
                width="34"
                height="24"
                viewBox="0 0 34 24"
                fill="none"
                aria-hidden="true"
                className="text-[var(--taupe)]"
              >
                <path
                  d="M1 12V2H13V13C13 18.5 9.5 21.5 4 22.5M20 12V2H32V13C32 18.5 28.5 21.5 23 22.5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
              </svg>

              <h3 className="text-[28px] sm:text-[38px] lg:text-[44px] font-normal leading-[1.12] tracking-[-0.03em] text-[var(--ink)]">
                {current.headlineLead}{" "}
                <span className="font-serif-italic">{current.headlineItalic}</span>
              </h3>
              <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[var(--taupe)] max-w-[540px]">
                {current.body}
              </p>
            </div>

            <div className="pt-6 border-t border-[var(--line-dark)] flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-3.5">
                <div className="h-12 w-12 rounded-full overflow-hidden border border-[var(--line-dark)] bg-[var(--sand)] shrink-0">
                  <img
                    src={current.avatar}
                    alt={current.author}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="text-[15px] text-[var(--ink)]">— {current.author}</p>
                  <p className="type-caps text-[var(--taupe)] mt-0.5">{current.city}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-[14px] text-[var(--taupe)]">
                  <span className="font-serif-italic text-[20px] text-[var(--ink)]">
                    {current.num}
                  </span>{" "}
                  / 0{GUEST_REVIEWS.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous guest review"
                    className="veraia-pager-btn"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next guest review"
                    className="veraia-pager-btn"
                  >
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Portrait Column (~25%): Sharp-Corner Estate Detail Photo */}
          <div className="lg:col-span-3 space-y-2.5">
            <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--sand)]">
              <img
                src={current.image}
                alt={current.imageCaption}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="flex items-center justify-between text-[12px] text-[var(--taupe)]">
              <span>{current.imageCaption}</span>
              <span>©2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
