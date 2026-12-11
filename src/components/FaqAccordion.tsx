"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

/** Exact Avenelle FAQ Accordion (CWcBnhi16 — 500ms editorial ease, strict collapsed a11y isolation) */
export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        const panelId = `veraia-faq-${idx}`;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-center justify-between gap-6 py-6 sm:py-7 text-left cursor-pointer group"
            >
              <span className="text-[18px] sm:text-[21px] font-normal tracking-[-0.015em] text-[var(--ink)] group-hover:text-[var(--taupe)] transition-colors duration-300">
                {item.question}
              </span>
              <span
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line-dark)] text-[var(--ink)] transition-colors duration-300 group-hover:border-[var(--ink)]"
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" strokeWidth={1.5} />
                ) : (
                  <Plus className="h-4 w-4" strokeWidth={1.5} />
                )}
              </span>
            </button>

            <div
              id={panelId}
              data-open={isOpen ? "true" : "false"}
              aria-hidden={!isOpen}
              className="veraia-faq-panel"
            >
              <div className="veraia-faq-inner">
                <p className="pb-7 pr-10 sm:pr-16 text-[15px] leading-[1.68] text-[var(--taupe)] max-w-[680px]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
