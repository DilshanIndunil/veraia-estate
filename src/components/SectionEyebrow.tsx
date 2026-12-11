import React from "react";

/** Exact Avenelle ALL-CAPS 3-Part Editorial Eyebrow: `(01) ABOUT VERAIA` with italic Instrument Serif second word */
export function SectionEyebrow({
  number,
  word,
  italic,
  dark = false,
  centered = false,
  className = "",
}: {
  number: string;
  word: string;
  italic?: string;
  dark?: boolean;
  centered?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-baseline gap-2 text-[12px] uppercase tracking-[0.08em] leading-none ${
        centered ? "justify-center" : ""
      } ${dark ? "text-[var(--white)]" : "text-[var(--ink)]"} ${className}`}
    >
      <span className={dark ? "text-[var(--taupe-light)]" : "text-[var(--taupe)]"}>
        ({number})
      </span>
      <span>{word}</span>
      {italic && (
        <span className="font-serif-italic text-[16px] tracking-[0.04em] leading-none">
          {italic}
        </span>
      )}
    </div>
  );
}
