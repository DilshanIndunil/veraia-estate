import React from "react";

/** Exact Avenelle 3-Part Editorial Eyebrow: `(01)  About Veraia` with Instrument Serif italic second word */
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
      className={`inline-flex items-baseline gap-2.5 text-[14px] leading-none ${
        centered ? "justify-center" : ""
      } ${dark ? "text-[var(--white)]" : "text-[var(--ink)]"} ${className}`}
    >
      <span className={dark ? "text-[var(--taupe-light)] text-[12px]" : "text-[var(--taupe)] text-[12px]"}>
        ({number})
      </span>
      <span className="tracking-[-0.01em]">{word}</span>
      {italic && (
        <span className="font-serif-italic text-[18px] leading-none">{italic}</span>
      )}
    </div>
  );
}
