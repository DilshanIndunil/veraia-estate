import React from "react";
import { BRAND } from "@/data/brand";

/** Exact Avenelle Mixed Editorial Logotype: `Ver` (Inter Display -0.06em) + `aia` (Instrument Serif Italic) */
export function VeraiaWordmark({
  className = "text-[22px] tracking-[-0.04em]",
  light = true,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-baseline leading-none select-none ${
        light ? "text-[var(--white)]" : "text-[var(--ink)]"
      } ${className}`}
    >
      <span className="font-normal">{BRAND.prefix}</span>
      <span className="font-serif-italic text-[1.09em] tracking-[-0.02em]">
        {BRAND.italicSuffix}
      </span>
    </span>
  );
}
