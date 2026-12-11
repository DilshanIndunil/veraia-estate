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

/** Exact Avenelle Headroom Floating Glass Pill Navbar (hides smoothly on scroll down, reappears on scroll up) */
export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prevPathRef = useRef(pathname);
  const lastScrollY = useRef(0);

  const isLightTop = !DARK_HERO_ROUTES.has(pathname);
  // Light-ink pills on dark heroes & scroll-up glass pills; dark-ink solid pills ONLY at top of light pages (/privacy, /terms, /journal/[slug], 404)
  const useLightTopSolid = !menuOpen && isLightTop && !scrolled;

  useLayoutEffect(() => {
    const changed = prevPathRef.current !== pathname;
    prevPathRef.current = pathname;
    setMenuOpen(false);
    setHidden(false);
    lastScrollY.current = 0;
    if (changed && typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      if (y <= 80) {
        setHidden(false);
      } else if (y > lastScrollY.current + 8) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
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
      <header
        className={`fixed top-0 inset-x-0 z-50 pointer-events-none transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden && !menuOpen ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div className="container-veraia py-5 flex items-center justify-between gap-4">
          {/* Left Wordmark Smoked-Glass Capsule */}
          <Link
            href="/"
            aria-label={`${BRAND.name} home`}
            className={`pointer-events-auto inline-flex items-center rounded-full px-4 h-[38px] transition-colors duration-300 ${
              useLightTopSolid
                ? "bg-[rgba(246,243,239,0.92)] border border-[rgba(27,27,30,0.14)] backdrop-blur-[14px]"
                : "bg-[rgba(20,20,22,0.42)] border border-[rgba(255,255,255,0.22)] backdrop-blur-[14px]"
            }`}
          >
            <VeraiaWordmark light={!useLightTopSolid} className="text-[19px] tracking-[-0.04em]" />
          </Link>

          {/* Center 7 Individual Dark Frosted Glass Nav Pills (Exact Avenelle Signature) */}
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
                    useLightTopSolid
                      ? "veraia-nav-pill--solid"
                      : scrolled
                        ? "!bg-[rgba(20,20,22,0.52)] !border-[rgba(255,255,255,0.22)]"
                        : ""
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
                variant={useLightTopSolid ? "dark" : "glass"}
                className={`!py-[11px] !px-[18px] !text-[12px] ${
                  scrolled && !useLightTopSolid ? "!bg-[rgba(20,20,22,0.52)]" : ""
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
                  : useLightTopSolid
                    ? "bg-[rgba(246,243,239,0.92)] text-[var(--ink)] border border-[rgba(27,27,30,0.14)] backdrop-blur-[14px]"
                    : "bg-[rgba(20,20,22,0.44)] text-[var(--white)] border border-[rgba(255,255,255,0.22)] backdrop-blur-[14px]"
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
            <p>
              {BRAND.phone} · {BRAND.email}
            </p>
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
