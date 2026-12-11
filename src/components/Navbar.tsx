"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND, NAV_ITEMS } from "@/data/brand";
import { VeraiaWordmark } from "./BrandMark";
import { VeraiaButton } from "./VeraiaButton";

const DARK_HERO_ROUTES = new Set([
  "/",
  "/about",
  "/suites",
  "/rooms",
  "/dining",
  "/wellness",
  "/experiences",
  "/gatherings",
  "/gallery",
  "/journal",
  "/contact",
]);

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prevPathRef = useRef(pathname);

  // Automatic dark-ink adaptation for light-background routes (/privacy, /terms, /journal/[slug], and 404s)
  const isLightTop = !DARK_HERO_ROUTES.has(pathname);

  const useSolidMode = !menuOpen && (isLightTop || scrolled);

  // Instant top reset on SPA navigation (preserves native F5 scroll restoration)
  useLayoutEffect(() => {
    const changed = prevPathRef.current !== pathname;
    prevPathRef.current = pathname;
    setMenuOpen(false);
    if (changed && typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/journal") {
      return pathname === "/journal" || pathname.startsWith("/journal/");
    }
    return pathname === href;
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
        <div className="container-veraia py-5 flex items-center justify-between gap-4">
          {/* Left Wordmark Pill / Clean Logotype */}
          <Link
            href="/"
            aria-label={`${BRAND.name} home`}
            className={`pointer-events-auto inline-flex items-center rounded-full px-4 h-[38px] transition-colors duration-300 ${
              useSolidMode
                ? "bg-[rgba(246,243,239,0.88)] border border-[rgba(27,27,30,0.12)] backdrop-blur-[14px]"
                : "bg-[rgba(20,20,22,0.26)] border border-[rgba(255,255,255,0.2)] backdrop-blur-[14px]"
            }`}
          >
            <VeraiaWordmark light={!useSolidMode} className="text-[19px] tracking-[-0.04em]" />
          </Link>

          {/* Center Individual Frosted Glass Nav Pills (Exact Avenelle Signature) */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1.5 pointer-events-auto"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={active ? "true" : "false"}
                  aria-current={active ? "page" : undefined}
                  className={`veraia-nav-pill ${
                    useSolidMode ? "veraia-nav-pill--solid" : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 pointer-events-auto">
            <div className="hidden sm:block">
              <VeraiaButton
                label="Plan Your Stay"
                href="/contact"
                variant={useSolidMode ? "dark" : "glass"}
                className={`!py-[11px] !px-[18px] !text-[12px] ${
                  useSolidMode ? "!border-white/20" : ""
                }`}
              />
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`xl:hidden inline-flex items-center justify-center gap-2 h-[38px] px-4 rounded-full text-[12px] uppercase tracking-[0.04em] cursor-pointer transition-colors duration-300 ${
                menuOpen
                  ? "bg-[var(--white)] text-[var(--ink)] border border-[var(--white)]"
                  : useSolidMode
                    ? "bg-[rgba(246,243,239,0.9)] text-[var(--ink)] border border-[rgba(27,27,30,0.14)] backdrop-blur-[14px]"
                    : "bg-[rgba(20,20,22,0.3)] text-[var(--white)] border border-[rgba(255,255,255,0.22)] backdrop-blur-[14px]"
              }`}
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Obsidian Mobile & Tablet Menu */}
      <div
        data-open={menuOpen ? "true" : "false"}
        aria-hidden={!menuOpen}
        className="veraia-mobile-menu xl:hidden flex flex-col justify-between px-5 sm:px-10 pt-20 pb-8 overflow-y-auto"
      >
        <div className="divide-y divide-white/15 border-y border-white/15">
          {[
            { label: "Home", href: "/" },
            ...NAV_ITEMS,
            { label: "Gatherings", href: "/gatherings" },
            { label: "Gallery", href: "/gallery" },
            { label: "Contact", href: "/contact" },
          ].map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between py-2.5 text-[21px] sm:text-[26px] tracking-[-0.03em] text-[var(--white)] hover:text-[var(--sand)] transition-colors"
              >
                <span className={active ? "font-serif-italic text-[var(--sand)]" : ""}>
                  {item.label}
                </span>
                <span className="text-[11px] uppercase tracking-[0.08em] text-[var(--taupe-light)]">
                  {active ? "Current" : "↗"}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="text-[13px] text-[var(--taupe-light)] space-y-1">
            <p>{BRAND.address}</p>
            <p>{BRAND.phone} · {BRAND.email}</p>
          </div>
          <VeraiaButton
            label="Plan Your Stay"
            href="/contact"
            variant="light"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          />
        </div>
      </div>
    </>
  );
}
