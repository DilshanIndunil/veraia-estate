import React, { useId } from "react";
import { BRAND } from "@/data/brand";

/** Verbatim Avenelle Rotating Circular Estate Seal (Seal.M73cDSXo.mjs — 22s linear rotation) */
export function EstateSeal({
  size = 116,
  color = "#1b1b1e",
  text = BRAND.sealText,
  glyph = BRAND.sealGlyph,
}: {
  size?: number;
  color?: string;
  text?: string;
  glyph?: string;
}) {
  const id = useId().replace(/:/g, "");
  const pathId = `veraia-seal-${id}`;

  return (
    <div
      role="img"
      aria-label={text}
      className="relative shrink-0 select-none"
      style={{ width: size, height: size }}
    >
      <div className="veraia-seal-spin absolute inset-0">
        <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
          <defs>
            <path
              id={pathId}
              d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
            />
          </defs>
          <text
            fill={color}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 7.4,
              letterSpacing: 2.1,
              textTransform: "uppercase",
            }}
          >
            <textPath href={`#${pathId}`} startOffset="0">
              {text}
            </textPath>
          </text>
          <circle
            cx="50"
            cy="50"
            r="27"
            fill="none"
            stroke={color}
            strokeOpacity="0.25"
            strokeWidth="0.6"
          />
        </svg>
      </div>

      <div
        className="absolute inset-0 flex items-center justify-center font-serif-italic leading-none"
        style={{ color, fontSize: Math.round(size * 0.28) }}
        aria-hidden="true"
      >
        {glyph}
      </div>
    </div>
  );
}
