import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import {
  BRAND,
  EXPERIENCE_CHAPTERS,
  HERO_FEATURED_SUITE,
} from "@/data/brand";
import { JOURNAL_POSTS } from "@/data/journal";
import { VeraiaWordmark } from "@/components/BrandMark";
import { EstateSeal } from "@/components/EstateSeal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { VeraiaArrowLink, VeraiaButton } from "@/components/VeraiaButton";
import { GuestWords } from "@/components/GuestWords";
import { ClosingBanner } from "@/components/ClosingBanner";
import { Reveal } from "@/components/MotionPrimitives";

const MARQUEE_PHRASES = [
  "Quiet mornings",
  "Golden afternoons",
  "Long dinners",
  "Open windows",
  "Kandy Highlands, Sri Lanka",
  "Since 2016",
] as const;

const CHAPTER_PAIR_IMAGES = [
  "/images/suite-terrace.jpg",
  "/images/room-light.jpg",
  "/images/dining-table.jpg",
  "/images/wellness-spa.jpg",
  "/images/exp-picnic.jpg",
  "/images/dining-pavilion.jpg",
] as const;

const HERO_HOTSPOTS = [
  { top: "56%", left: "34%", label: "The Pavilion" },
  { top: "64%", left: "51%", label: "Reflection Pool" },
  { top: "52%", left: "68%", label: "Hanthana Ridge" },
  { top: "74%", left: "44%", label: "Limestone Terrace" },
] as const;

const HERO_AVATARS = [
  { src: "/images/journal-morning.jpg", alt: "Guest stay in Kandy Highlands" },
  { src: "/images/courtyard-about.jpg", alt: "Morning light at Veraia" },
  { src: "/images/exp-picnic.jpg", alt: "Golden hour hillside picnic" },
] as const;

export default function HomePage() {
  const featuredJournal = JOURNAL_POSTS.slice(0, 3);

  return (
    <div className="bg-[var(--white)]">
      {/* =====================================================================
          HERO — FULL-VIEWPORT 100SVH ESTATE + MONUMENTAL ~92% WORDMARK + SUITE CARD
          ===================================================================== */}
      <section className="relative w-full min-h-[100svh] lg:min-h-[920px] overflow-hidden bg-[var(--ink)] flex flex-col justify-between">
        {/* Single-Download Desktop + Mobile Portrait <picture> LCP Hero */}
        <picture className="absolute inset-0 h-full w-full pointer-events-none">
          <source media="(max-width: 767px)" srcSet="/images/hero-estate-mobile.jpg" />
          <img
            src="/images/hero-estate.jpg"
            alt="Veraia limestone hilltop pavilion overlooking misty Kandy Highlands tea ridges"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
        </picture>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(27, 27, 30, 0.30) 0%, rgba(27, 27, 30, 0.14) 44%, rgba(27, 27, 30, 0.78) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Subtle Glowing Architectural Hotspot Dots on Desktop Hero Photo */}
        <div className="hidden lg:block absolute inset-0 z-10 pointer-events-none">
          {HERO_HOTSPOTS.map((dot) => (
            <div
              key={dot.label}
              className="group pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
              style={{ top: dot.top, left: dot.left }}
            >
              <span className="block h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.22)] transition-transform duration-300 group-hover:scale-125" />
              <span className="pointer-events-none absolute left-1/2 -top-8 -translate-x-1/2 whitespace-nowrap rounded-full bg-[rgba(20,20,22,0.72)] backdrop-blur-[10px] border border-white/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.06em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {dot.label}
              </span>
            </div>
          ))}
        </div>

        {/* Upper Hero Lockup: Top-Right Micro-Tag + Monumental Full-Canvas Veraia Wordmark */}
        <div className="container-veraia relative z-10 pt-22 sm:pt-24 lg:pt-24">
          <Reveal immediate y={16} delay={0} className="flex justify-end">
            <p className="type-caps text-white/90">{BRAND.est}</p>
          </Reveal>

          <Reveal immediate y={24} delay={60} className="mt-1 sm:mt-2">
            <div className="overflow-hidden">
              <VeraiaWordmark
                light
                className="text-[clamp(86px,24.5vw,340px)] tracking-[-0.055em] leading-[0.82]"
              />
            </div>
          </Reveal>

          {/* Overlapping 3-Avatar Social Proof Smoked-Glass Pill (Desktop only, tucked directly under Wordmark) */}
          <Reveal immediate y={18} delay={140} className="hidden md:flex justify-center mt-4">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-[rgba(48,40,32,0.46)] backdrop-blur-[14px] pl-2 pr-4 py-1.5 text-[13px] text-white/95">
              <span className="flex items-center">
                {HERO_AVATARS.map((av) => (
                  <img
                    key={av.src}
                    src={av.src}
                    alt={av.alt}
                    className="h-7 w-7 rounded-full object-cover ring-1 ring-white/80 -ml-2 first:ml-0"
                  />
                ))}
              </span>
              <span>Loved by 2,000+ guests</span>
            </div>
          </Reveal>
        </div>

        {/* Lower Hero Split: Bottom-Left Editorial Headline & CTAs | Bottom-Right Floating Suite Preview Card */}
        <div className="container-veraia relative z-10 pt-10 pb-8 sm:pb-10 lg:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal immediate y={28} delay={160} className="lg:col-span-7 space-y-5">
              <h1 className="type-h1 !text-[var(--white)] !text-[clamp(38px,4.2vw,60px)] !leading-[1.04]">
                Where quiet luxury
                <br />
                meets open <span className="font-serif-italic">skies.</span>
              </h1>
              <p className="text-[15px] sm:text-[16px] leading-[1.58] text-white/85 max-w-[430px]">
                A considered retreat shaped by natural light, timeless spaces, and the simple
                pleasure of slowing down.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3">
                <VeraiaButton label="Plan Your Stay" href="/contact" variant="light" />
                <VeraiaButton label="Discover Veraia" href="/about" variant="glass" />
              </div>
            </Reveal>

            {/* Bottom-Right Floating Warm Frosted Glass Suite Preview Card (Hidden on Mobile < md) */}
            <Reveal
              immediate
              y={28}
              delay={240}
              className="hidden md:flex lg:col-span-5 flex-col items-end gap-5"
            >
              <Link
                href={HERO_FEATURED_SUITE.href}
                className="group w-full max-w-[356px] rounded-[14px] border border-white/25 bg-[rgba(255,255,255,0.14)] backdrop-blur-[18px] p-3.5 flex items-center gap-4 text-[var(--white)] hover:bg-[rgba(255,255,255,0.22)] transition-colors duration-300"
              >
                <div className="h-[118px] w-[118px] shrink-0 overflow-hidden rounded-[10px] bg-[var(--ink)]">
                  <img
                    src={HERO_FEATURED_SUITE.image}
                    alt={HERO_FEATURED_SUITE.name}
                    className="veraia-zoom-104 h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-2">
                  <p className="text-[18px] leading-[1.15] tracking-[-0.02em] text-[var(--white)]">
                    {HERO_FEATURED_SUITE.name}
                  </p>
                  <dl className="space-y-1 text-[12px] text-white/80">
                    {HERO_FEATURED_SUITE.specs.map((s) => (
                      <div key={s.label} className="flex items-center gap-1.5">
                        <dt className="text-white/60">{s.label} :</dt>
                        <dd className="text-white truncate">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Link>

              <a
                href="#about-veraia"
                className="inline-flex items-center gap-2 type-caps text-white/80 hover:text-[var(--white)] transition-colors"
              >
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Scroll down</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEC 01 — (01) ABOUT VERAIA (Pure White #FFFFFF + Rotating Seal + Slim Portrait + * * *)
          ===================================================================== */}
      <section id="about-veraia" className="py-24 md:py-32 bg-[var(--white)]">
        <div className="container-veraia">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            {/* Left Rail (~25%): ALL-CAPS Eyebrow + Rotating Circular Estate Seal */}
            <Reveal y={28} className="lg:col-span-3 space-y-12">
              <SectionEyebrow number="01" word="About" italic={BRAND.name} />
              <div className="pt-4">
                <EstateSeal size={114} />
              </div>
            </Reveal>

            {/* Center-Left Editorial Column (~46%) with Generous Editorial Whitespace Drop */}
            <Reveal
              y={32}
              delay={100}
              className="lg:col-span-5 flex flex-col justify-between gap-20 lg:gap-48"
            >
              <h2 className="type-h2 !text-[clamp(42px,5.6vw,82px)] !leading-[1.0]">
                A <span className="font-serif-italic">Softer</span> Way
                <br />
                to Stay
              </h2>

              <div className="space-y-7 max-w-[440px]">
                <p className="text-[15px] sm:text-[16px] leading-[1.68] text-[var(--taupe)]">
                  At {BRAND.name}, every detail is designed to help you pause. From sunlit
                  limestone suites and tranquil spice gardens to harvest-led dining and
                  restorative mountain air, each moment invites you to settle in, breathe
                  deeply, and stay awhile.
                </p>
                <VeraiaButton
                  label={`Discover ${BRAND.name}`}
                  href="/about"
                  variant="outline-dark"
                />
              </div>
            </Reveal>

            {/* Right Offset Slim Portrait Photo (~240px) + * * * Caption Footer */}
            <Reveal y={36} delay={180} className="lg:col-span-4 lg:pt-36 space-y-3">
              <div className="aspect-[2/3] w-full max-w-[240px] lg:ml-auto overflow-hidden bg-[var(--sand)]">
                <img
                  src="/images/courtyard-about.jpg"
                  alt="The Courtyard at Veraia Estate in Kandy Highlands"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="max-w-[340px] lg:ml-auto flex items-center justify-between gap-4 text-[12px] text-[var(--taupe)] pt-1">
                <span className="tracking-[0.28em] text-[var(--taupe-light)]" aria-hidden="true">
                  * * *
                </span>
                <span>The Courtyard, {BRAND.name}</span>
                <span>©2016</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* EDITORIAL MARQUEE STRIP (Verbatim Avenelle Italic Serif Strip — Strict Mobile Clip) */}
      <div
        className="w-full max-w-full overflow-x-clip [contain:layout_paint] bg-[var(--white)] border-t border-[var(--line-dark)] py-8 md:py-10 select-none"
        aria-hidden="true"
      >
        <div className="veraia-marquee-track items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {MARQUEE_PHRASES.map((phrase) => (
                <div key={`${dup}-${phrase}`} className="flex items-center shrink-0">
                  <span className="font-serif-italic text-[34px] sm:text-[44px] leading-none text-[var(--ink)] px-6 sm:px-8 whitespace-nowrap">
                    {phrase}
                  </span>
                  <span className="text-[22px] text-[var(--taupe-light)]">*</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* =====================================================================
          SEC 02 — (02) STAY AT VERAIA (Obsidian #1B1B1E Sticky-Stacking 6-Chapter Deck)
          ===================================================================== */}
      <section className="bg-[var(--ink)] text-[var(--white)] pt-24 md:pt-32">
        <div className="container-veraia pb-16 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal y={30} className="lg:col-span-7 space-y-5">
              <SectionEyebrow number="02" word="Stay at" italic={BRAND.name} dark />
              <h2 className="type-h2 !text-[var(--white)] !text-[clamp(38px,4.8vw,68px)]">
                The {BRAND.name}
                <br />
                <span className="font-serif-italic">Experience.</span>
              </h2>
            </Reveal>

            <Reveal y={30} delay={120} className="lg:col-span-5 space-y-5 lg:pb-1">
              <p className="text-[15px] leading-[1.68] text-[var(--taupe-light)] max-w-[420px]">
                Six quiet ways to spend your days with us — each one shaped around natural
                light, honest Sri Lankan materials, and time that is entirely your own.
              </p>
              <VeraiaArrowLink label="Plan your stay" href="/contact" light />
            </Reveal>
          </div>
        </div>

        {/* 6 Sticky-Stacking Full-Width Horizontal Chapters (Exact Avenelle Deck Overlap) */}
        <div className="relative">
          {EXPERIENCE_CHAPTERS.map((ch, idx) => (
            <div
              key={ch.num}
              className="lg:sticky lg:top-0 bg-[var(--ink)] border-t border-white/15 py-12 md:py-16 lg:min-h-[82vh] flex items-center"
              style={{ zIndex: 10 + idx }}
            >
              <div className="container-veraia">
                <div className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                  {/* Left Sidebar (25%): Eyebrow Top | Arrow Pill + Description Bottom */}
                  <div className="lg:col-span-3 flex flex-col justify-between gap-8">
                    <SectionEyebrow
                      number={ch.num}
                      word={ch.kickerTop}
                      italic={ch.kickerBottom}
                      dark
                    />
                    <div className="space-y-4">
                      <Link
                        href={ch.href}
                        aria-label={ch.cta}
                        className="inline-flex items-center justify-center w-[50px] h-[28px] rounded-full border border-white/25 text-[var(--white)] hover:bg-[var(--white)] hover:text-[var(--ink)] transition-colors duration-300"
                      >
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </Link>
                      <p className="text-[14px] leading-[1.65] text-[var(--taupe-light)] max-w-[290px]">
                        {ch.description}
                      </p>
                    </div>
                  </div>

                  {/* Right Content (75%): Header Row + Asymmetric 2-Photo Strip (68% + 32%) */}
                  <div className="lg:col-span-9 space-y-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <h3 className="text-[32px] sm:text-[46px] font-normal leading-none tracking-[-0.03em] text-[var(--white)]">
                        {ch.titlePlain}{" "}
                        <span className="font-serif-italic">{ch.titleItalic}</span>
                      </h3>
                      <VeraiaArrowLink label={ch.cta} href={ch.href} light />
                    </div>

                    <Link
                      href={ch.href}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:h-[400px] lg:h-[460px]"
                    >
                      <div className="relative sm:col-span-8 min-h-0 overflow-hidden bg-[var(--ink-elevated)] aspect-[16/10] sm:aspect-auto sm:h-full">
                        <img
                          src={ch.image}
                          alt={`${ch.titlePlain} ${ch.titleItalic}`}
                          className="veraia-zoom-104 absolute inset-0 h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="relative sm:col-span-4 min-h-0 overflow-hidden bg-[var(--ink-elevated)] aspect-[4/3] sm:aspect-auto sm:h-full">
                        <img
                          src={CHAPTER_PAIR_IMAGES[idx]}
                          alt={`${ch.titleItalic} architectural detail`}
                          className="veraia-zoom-104 absolute inset-0 h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SEC 03 — (03) MOMENTS KEPT (Pure White #FFFFFF Top-Aligned Negative Space Bento)
          ===================================================================== */}
      <section className="py-24 md:py-32 bg-[var(--white)]">
        <div className="container-veraia">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14">
            <Reveal y={30} className="lg:col-span-7 space-y-5">
              <SectionEyebrow number="03" word="Moments" italic="Kept" />
              <h2 className="type-h2">
                Moments Worth
                <br />
                <span className="font-serif-italic">Remembering</span>
              </h2>
            </Reveal>

            <Reveal y={30} delay={100} className="lg:col-span-5 space-y-4">
              <p className="text-[15px] leading-[1.65] text-[var(--taupe)] max-w-[400px]">
                At {BRAND.name}, the smallest moments often become the ones you carry home
                longest.
              </p>
              <VeraiaArrowLink label="View the Gallery" href="/gallery" underlined />
            </Reveal>
          </div>

          {/* 4-Column x 3-Row Staggered Editorial Bento Grid (Pure White Open Negative-Space Text Cells) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Row 1 */}
            <Reveal y={28} className="aspect-square overflow-hidden bg-[var(--sand)]">
              <img
                src="/images/journal-morning.jpg"
                alt="Quiet morning Ceylon tea overlooking misty hills"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </Reveal>

            <Reveal
              y={28}
              delay={60}
              className="flex flex-col justify-start gap-3 pt-1 pr-4 bg-[var(--white)]"
            >
              <span className="text-[12px] text-[var(--taupe)]">(01)</span>
              <h3 className="type-h3">
                <span className="font-serif-italic">Quiet</span> mornings.
              </h3>
              <p className="type-body max-w-[260px]">
                Single-estate tea on the terrace while the valley mist still sleeps.
              </p>
            </Reveal>

            <Reveal
              y={28}
              delay={120}
              className="relative sm:col-span-2 min-h-0 aspect-[16/9] sm:aspect-auto sm:h-full overflow-hidden bg-[var(--sand)]"
            >
              <img
                src="/images/wellness-pool.jpg"
                alt="Glass-still travertine infinity garden pool in morning light"
                className="sm:absolute sm:inset-0 h-full w-full object-cover"
                loading="lazy"
              />
            </Reveal>

            {/* Row 2 */}
            <Reveal y={28} className="aspect-square overflow-hidden bg-[var(--sand)]">
              <img
                src="/images/journal-kitchen.jpg"
                alt="Handcrafted stoneware and freshly gathered highland herbs"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </Reveal>

            <Reveal y={28} delay={60} className="aspect-square overflow-hidden bg-[var(--sand)]">
              <img
                src="/images/suite-terrace.jpg"
                alt="Shaded stone terrace pergola in golden afternoon light"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </Reveal>

            <Reveal
              y={28}
              delay={120}
              className="flex flex-col justify-start gap-3 pt-1 pr-4 bg-[var(--white)]"
            >
              <span className="text-[12px] text-[var(--taupe)]">(02)</span>
              <h3 className="type-h3">
                Golden <span className="font-serif-italic">afternoons.</span>
              </h3>
              <p className="type-body max-w-[260px]">
                Shade, a book, and nowhere else to be.
              </p>
            </Reveal>

            <Reveal y={28} delay={160} className="aspect-square overflow-hidden bg-[var(--sand)]">
              <img
                src="/images/exp-picnic.jpg"
                alt="Golden-hour hillside picnic across Kandy Highlands meadow"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </Reveal>

            {/* Row 3 */}
            <Reveal
              y={28}
              className="flex flex-col justify-start gap-3 pt-1 pr-4 bg-[var(--white)]"
            >
              <span className="text-[12px] text-[var(--taupe)]">(03)</span>
              <h3 className="type-h3">
                Long <span className="font-serif-italic">dinners.</span>
              </h3>
              <p className="type-body max-w-[260px]">
                Tables that stay set until the beeswax candles burn low.
              </p>
            </Reveal>

            <Reveal
              y={28}
              delay={80}
              className="relative sm:col-span-2 min-h-0 aspect-[16/9] sm:aspect-auto sm:h-full overflow-hidden bg-[var(--sand)]"
            >
              <img
                src="/images/gatherings-main.jpg"
                alt="Candlelit outdoor linen dining table beneath highland shade trees"
                className="sm:absolute sm:inset-0 h-full w-full object-cover"
                loading="lazy"
              />
            </Reveal>

            <Reveal
              y={28}
              delay={140}
              className="flex flex-col justify-start gap-3 pt-1 pr-4 bg-[var(--white)]"
            >
              <span className="text-[12px] text-[var(--taupe)]">(04)</span>
              <h3 className="type-h3">
                Open <span className="font-serif-italic">windows.</span>
              </h3>
              <p className="type-body max-w-[260px]">
                Cool mountain evenings ending with the sound of cicadas.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEC 04 — (04) GUEST WORDS (Warm Limestone #F6F3EF Interactive Switcher)
          ===================================================================== */}
      <GuestWords />

      {/* =====================================================================
          SEC 05 — (05) THE LOCATION (Pure White + MapPin Badge + Edge-Breaking Cutout Inset)
          ===================================================================== */}
      <section className="py-24 md:py-32 bg-[var(--white)]">
        <div className="container-veraia">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal y={30} className="lg:col-span-5 space-y-6">
              <SectionEyebrow number="05" word="The" italic="Location" />
              <h2 className="type-h2">
                A Place Shaped by
                <br />
                Its <span className="font-serif-italic">Surroundings</span>
              </h2>
              <p className="text-[15px] leading-[1.68] text-[var(--taupe)] max-w-[420px]">
                Set high along Hanthana Ridge away from city noise, {BRAND.name} is a place
                where limestone architecture, emerald tea terraces, and open mountain skies
                exist in quiet harmony.
              </p>

              <div className="pt-6 border-t border-[var(--line-dark)] grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[18px] text-[var(--ink)]">{BRAND.name} Estate</p>
                  <p className="text-[14px] text-[var(--taupe)] mt-0.5">{BRAND.region}</p>
                </div>
                <div>
                  <p className="text-[18px] text-[var(--ink)]">{BRAND.coordsLat}</p>
                  <p className="text-[14px] text-[var(--taupe)] mt-0.5">{BRAND.coordsLng}</p>
                </div>
              </div>

              <div className="pt-2">
                <VeraiaButton
                  label="View on Maps"
                  href={BRAND.mapsUrl}
                  external
                  variant="outline-dark"
                />
              </div>
            </Reveal>

            <Reveal y={36} delay={120} className="lg:col-span-7">
              <div className="relative pb-6 sm:pb-10">
                <div className="relative aspect-[4/3.1] w-full overflow-hidden bg-[var(--sand)]">
                  <img
                    src="/images/location-aerial.jpg"
                    alt="Panoramic view of Veraia Estate nestled in emerald Hanthana hills"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[rgba(20,20,22,0.44)] backdrop-blur-[12px] px-4 py-2 text-[12px] text-[var(--white)]">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                    <span>{BRAND.distanceNote}</span>
                  </span>
                </div>

                {/* Overlapping Bottom-Right Vertical Inset Photo with Crisp 8px White Cutout Border */}
                <div className="hidden sm:block absolute bottom-0 -right-2 lg:-right-4 w-[180px] md:w-[200px] aspect-[4/5] bg-[var(--white)] p-2 shadow-sm">
                  <img
                    src="/images/exp-tea-walk.jpg"
                    alt="Hanthana highland tea ridge footpath"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEC 06 — (06) SLOW LIVING (Full-Screen Golden/Twilight Interlude — Only "Reason." Italic)
          ===================================================================== */}
      <ClosingBanner
        eyebrowNumber="06"
        eyebrowWord="Slow"
        eyebrowItalic="Living"
        titleLine1="Arrive Without Hurry."
        titleLine2Plain="Stay Without"
        titleLine2Italic="Reason."
        description="Leave the schedule behind. Let the morning take its time, let the afternoon wander, and allow the evening to unfold naturally."
        ctaLabel="Begin Your Stay"
        ctaHref="/contact"
        image="/images/slow-living-dark.jpg"
      />

      {/* =====================================================================
          SEC 07 — (07) THE JOURNAL (Pure White #FFFFFF, 2-Line Header + Continuous Open White into Sec 08)
          ===================================================================== */}
      <section className="py-24 md:py-32 bg-[var(--white)]">
        <div className="container-veraia">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14">
            <Reveal y={30} className="lg:col-span-7 space-y-5">
              <SectionEyebrow number="07" word="The" italic="Journal" />
              <h2 className="type-h2">
                Notes from
                <br />
                <span className="font-serif-italic">{BRAND.name}</span>
              </h2>
            </Reveal>
            <Reveal y={30} delay={100} className="lg:col-span-5 space-y-4">
              <p className="text-[15px] leading-[1.65] text-[var(--taupe)] max-w-[400px]">
                Stories, places, seasonal rituals, and quiet observations from life on
                Hanthana Ridge.
              </p>
              <VeraiaArrowLink label="Read the Journal" href="/journal" underlined />
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredJournal.map((post, idx) => (
              <Reveal key={post.slug} y={30} delay={idx * 80} className="h-full">
                <Link
                  href={`/journal/${post.slug}`}
                  className="group h-full flex flex-col space-y-4"
                >
                  <div className="aspect-[3/2.2] w-full overflow-hidden bg-[var(--sand)]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="veraia-zoom-106 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-center gap-2.5 text-[12px] uppercase tracking-[0.04em] pt-1">
                    <span className="text-[var(--ink)]">{post.category}</span>
                    <span className="h-1 w-1 rounded-full bg-[var(--taupe-light)]" aria-hidden="true" />
                    <span className="text-[var(--taupe)]">{post.readTime}</span>
                  </div>
                  <h3 className="type-h4 veraia-journal-title">{post.title}</h3>
                  <p className="type-body">{post.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEC 08 — (08) YOUR STAY ("Thoughtfully Considered." — Continuous Open White)
          ===================================================================== */}
      <section className="pt-8 pb-24 md:pt-12 md:pb-32 bg-[var(--white)]">
        <div className="container-veraia">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal y={32} className="lg:col-span-7">
              <div className="aspect-[4/3.1] w-full overflow-hidden bg-[var(--sand)]">
                <img
                  src="/images/suite-residence.jpg"
                  alt="Warm limestone colonnade and residence living salon at Veraia"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>

            <Reveal y={32} delay={120} className="lg:col-span-5 space-y-6">
              <SectionEyebrow number="08" word="Your" italic="Stay" />
              <h2 className="type-h2">
                Thoughtfully
                <br />
                <span className="font-serif-italic">Considered.</span>
              </h2>
              <p className="text-[15px] leading-[1.68] text-[var(--taupe)]">
                Whether you come for three unhurried nights above the mist or an entire week
                of quiet highland living, our estate host prepares every stay around your own
                pace.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <VeraiaButton label="Plan Your Stay" href="/contact" variant="dark" />
                <VeraiaButton label="View Suites" href="/suites" variant="outline-dark" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
