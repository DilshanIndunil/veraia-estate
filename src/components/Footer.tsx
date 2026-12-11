"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Facebook, Compass } from "lucide-react";
import { BRAND } from "@/data/brand";
import { VeraiaWordmark } from "./BrandMark";
import { SectionEyebrow } from "./SectionEyebrow";

const DISCOVER_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

const STAY_LINKS = [
  { label: "Suites", href: "/suites" },
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Wellness", href: "/wellness" },
  { label: "Experiences", href: "/experiences" },
  { label: "Gatherings", href: "/gatherings" },
] as const;

/** Exact Avenelle 4-Band Obsidian Dark Editorial Footer (#1b1b1e) with Full-Width Giant Wordmark */
export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="bg-[var(--ink)] text-[var(--white)] pt-20 md:pt-28 pb-8">
      <div className="container-veraia">
        {/* BAND 1 — STAY IN TOUCH + 2x2 HAIRLINE CONTACT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 md:pb-20 border-b border-white/15">
          <div className="lg:col-span-6 space-y-6">
            <SectionEyebrow number="∞" word="Stay in" italic="Touch" dark />
            <h2 className="type-h2 !text-[var(--white)] !text-[clamp(36px,4.2vw,58px)] max-w-[360px]">
              A quieter way
              <br />
              to <span className="font-serif-italic">stay.</span>
            </h2>
            <p className="max-w-[380px] text-[15px] leading-[1.65] text-[var(--taupe-light)]">
              Reach our Hanthana Ridge estate host directly for suite stays, seasonal tables,
              transfers, and private gatherings.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Veraia on Instagram"
                className="veraia-social-circle"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Veraia on Facebook"
                className="veraia-social-circle"
              >
                <Facebook className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Find Veraia on Google Maps"
                className="veraia-social-circle"
              >
                <Compass className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 self-end">
            <div className="pt-5 border-t border-white/15 space-y-1.5">
              <p className="type-caps text-[var(--taupe-light)]">Location</p>
              <p className="text-[17px] sm:text-[18px] text-[var(--white)]">
                {BRAND.name} Estate, {BRAND.region}
              </p>
              <p className="text-[13px] text-[var(--taupe-light)]">Hanthana Ridge Road</p>
            </div>

            <div className="pt-5 border-t border-white/15 space-y-1.5">
              <p className="type-caps text-[var(--taupe-light)]">Call Us</p>
              <p className="text-[17px] sm:text-[18px] text-[var(--white)]">
                <a href={BRAND.phoneHref} className="hover:text-[var(--sand)] transition-colors">
                  {BRAND.phone}
                </a>
              </p>
              <p className="text-[13px] text-[var(--taupe-light)]">Daily, 8:00 – 20:00</p>
            </div>

            <div className="pt-5 border-t border-white/15 space-y-1.5">
              <p className="type-caps text-[var(--taupe-light)]">Email</p>
              <p className="text-[17px] sm:text-[18px] text-[var(--white)]">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-[var(--sand)] transition-colors"
                >
                  {BRAND.email}
                </a>
              </p>
              <p className="text-[13px] text-[var(--taupe-light)]">Replies within one day</p>
            </div>

            <div className="pt-5 border-t border-white/15 space-y-1.5">
              <p className="type-caps text-[var(--taupe-light)]">Reception</p>
              <p className="text-[17px] sm:text-[18px] text-[var(--white)]">Open 24 hours</p>
              <p className="text-[13px] text-[var(--taupe-light)]">
                Arrivals from {BRAND.checkIn}
              </p>
            </div>
          </div>
        </div>

        {/* BAND 2 — DIRECTORY (DISCOVER / STAY / FOLLOW — no divider below into giant wordmark) */}
        <div className="pt-14 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-3">
            <Link href="/" aria-label={`${BRAND.name} home`} className="inline-block">
              <VeraiaWordmark light className="text-[28px] tracking-[-0.04em]" />
            </Link>
            <p className="text-[14px] text-[var(--taupe-light)]">A quieter way to stay.</p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <p className="type-caps text-[var(--white)]">Discover</p>
              <ul className="mt-4 space-y-2.5">
                {DISCOVER_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      data-active={pathname === item.href ? "true" : "false"}
                      className="veraia-footer-link"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="type-caps text-[var(--white)]">Stay</p>
              <ul className="mt-4 space-y-2.5">
                {STAY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      data-active={pathname === item.href ? "true" : "false"}
                      className="veraia-footer-link"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="type-caps text-[var(--white)]">Follow</p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="veraia-footer-link"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="veraia-footer-link"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="veraia-footer-link"
                  >
                    Google Maps
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* BAND 3 — MONUMENTAL FULL-CANVAS LEFT-ALIGNED WORDMARK (~90% Viewport Span) */}
        <div className="pt-4 pb-8 md:pt-6 md:pb-12 overflow-hidden" aria-hidden="true">
          <VeraiaWordmark
            light
            className="text-[clamp(86px,24vw,335px)] tracking-[-0.055em] leading-[0.82]"
          />
        </div>

        {/* BAND 4 — BOTTOM LEGAL BAR */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[var(--taupe-light)]">
          <p>© 2026 {BRAND.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="veraia-footer-link !text-[13px]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="veraia-footer-link !text-[13px]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
