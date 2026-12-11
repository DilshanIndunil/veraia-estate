"use client";

import React, { useState } from "react";
import { GALLERY_ITEMS } from "@/data/brand";

const CATEGORIES = ["All", "Architecture", "Suites", "Dining", "Wellness", "Landscape"] as const;

export function GalleryGrid() {
  const [active, setActive] = useState<string>("All");

  const filtered =
    active === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === active);

  return (
    <div>
      {/* Minimal Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 pb-10">
        {CATEGORIES.map((cat) => {
          const isCurrent = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              aria-pressed={isCurrent}
              className={`px-4 py-2 rounded-full text-[12px] uppercase tracking-[0.04em] cursor-pointer transition-colors duration-300 border ${
                isCurrent
                  ? "bg-[var(--ink)] text-[var(--white)] border-[var(--ink)]"
                  : "bg-transparent text-[var(--ink)] border-[rgba(27,27,30,0.2)] hover:border-[var(--ink)]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Responsive Clean Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <figure key={item.title} className="group space-y-3">
            <div className="aspect-[4/3.2] w-full overflow-hidden bg-[var(--sand)]">
              <img
                src={item.image}
                alt={item.title}
                className="veraia-zoom-105 h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 text-[13px]">
              <span className="text-[var(--ink)]">{item.title}</span>
              <span className="text-[var(--taupe)]">{item.category}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
