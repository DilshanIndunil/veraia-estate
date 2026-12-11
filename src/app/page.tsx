import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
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

export default function HomePage() {
  const featuredJournal = JOURNAL_POSTS.slice(0, 3);

  return (
    <div className="bg-[var(--white)]">
      {/* =====================================================================
          HERO — FULL-BLEED KANDY HIGHLANDS ESTATE + GIANT WORDMARK + SUITE CARD
          ===================================================================== */}
      <section className="relative w-full min-h-[100svh] lg:min-h-[800px] overflow-hidden bg-[var(--ink)] flex flex-col justify-between">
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
              "linear-gradient(180deg, rgba(27, 27, 30, 0.32) 0%, rgba(27, 27, 30, 0.16) 42%, rgba(27, 27, 30, 0.78) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Upper Hero Lockup: Top-Right Micro-Tag + Giant Full-Width Veraia Wordmark */}
        <div className="container-veraia relative z-10 pt-22 sm:pt-24 lg:pt-24">
          <Reveal immediate y={16} delay={0} className="flex justify-end">
            <p className="type-caps text-white/85">{BRAND.est}</p>
          </Reveal>

          <Reveal immediate y={24} delay={60} className="mt-2 sm:mt-3">
            <div className="overflow-hidden">
              <VeraiaWordmark
                light
                className="text-[clamp(76px,18vw,250px)] tracking-[-0.06em] leading-[0.86]"
              />
            </div>
          </Reveal>

          {/* Subtle Social Proof Smoked-Glass Pill (Desktop only, clean mobile declutter) */}
          <Reveal immediate y={18} delay={140} className="hidden md:flex justify-center mt-4">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-[rgba(20,20,22,0.34)] backdrop-blur-[14px] px-4 py-2 text-[13px] text-white/90">
              <span className="inline-flex h-2 w-2 rounded-full bg-[var(--sand)]" aria-hidden="true" />
              <span>Loved by 2,000+ highland guests · 4.9 / 5</span>
            </div>
          </Reveal>
        </div>

        {/* Lower Hero Split: Bottom-Left Editorial Headline & CTAs | Bottom-Right Floating Suite Preview Card */}
        <div className="container-veraia relative z-10 pt-10 pb-8 sm:pb-10 lg:pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal immediate y={28} delay={160} className="lg:col-span-7 space-y-5">
              <h1 className="type-h1 !text-[var(--white)] !text-[clamp(38px,4.2vw,60px)] !leading-[1.04]">
                Where quiet luxury
                <br />
                meets open <span className="font-serif-italic">skies.</span>
              </h1>
              <p className="text-[15px] sm:text-[16px] leading-[1.6] text-white/82 max-w-[440px]">
                A considered retreat shaped by natural light, timeless spaces, and the simple
                pleasure of slowing down in Sri Lanka’s Kandy Highlands.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3">
                <VeraiaButton label="Plan Your Stay" href="/contact" variant="light" />
                <VeraiaButton label="Discover Veraia" href="/about" variant="glass" />
              </div>
            </Reveal>

            {/* Bottom-Right Floating Tinted Glass Suite Preview Card (Hidden on Mobile < md) */}
            <Reveal
              immediate
              y={28}
              delay={240}
              className="hidden md:flex lg:col-span-5 flex-col items-end gap-5"
            >
              <Link
                href={HERO_FEATURED_SUITE.href}
                className="group w-full max-w-[356px] rounded-[14px] border border-white/25 bg-[rgba(34,30,26,0.52)] backdrop-blur-[16px] p-3.5 flex items-center gap-4 text-[var(--white)] hover:bg-[rgba(34,30,26,0.68)] transition-colors duration-300"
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
                  <dl className="space-y-1 text-[12px] text-white/75">
                    {HERO_FEATURED_SUITE.specs.map((s) => (
                      <div key={s.label} className="flex items-center gap-1.5">
                        <dt className="text-white/55">{s.label} :</dt>
                        <dd className="text-white/95 truncate">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Link>

              <a
                href="#about-veraia"
                className="inline-flex items-center gap-2 type-caps text-white/75 hover:text-[var(--white)] transition-colors"
              >
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Scroll down</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEC 01 — (01) ABOUT VERAIA (Pure White #FFFFFF + Rotating Estate Seal)
          ===================================================================== */}
      <section id="about-veraia" className="py-24 md:py-32 bg-[var(--white)]">
        <div className="container-veraia">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            {/* Left Rail (~25%): Eyebrow + Rotating Circular Estate Seal */}
            <Reveal y={28} className="lg:col-span-3 space-y-10">
              <SectionEyebrow number="01" word="About" italic={BRAND.name} />
              <div className="pt-2">
                <EstateSeal size={114} />
              </div>
            </Reveal>

            {/* Center-Left Editorial Column (~50%) */}
            <Reveal y={32} delay={100} className="lg:col-span-5 flex flex-col justify-between gap-16 lg:gap-36">
              <h2 className="type-h2 !text-[clamp(40px,5.2vw,76px)] !leading-[1.02]">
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

            {/* Right Offset Sharp-Corner Portrait Courtyard Photo (~33%) */}
            <Reveal y={36} delay={180} className="lg:col-span-4 lg:pt-28 space-y-3">
              <div className="aspect-[3/4] w-full max-w-[340px] lg:ml-auto overflow-hidden bg-[var(--sand)]">
                <img
                  src="/images/courtyard-about.jpg"
                  alt="The Courtyard at Veraia Estate in Kandy Highlands"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="max-w-[340px] lg:ml-auto flex items-center justify-between text-[12px] text-[var(--taupe)]">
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
          SEC 02 — (02) STAY AT VERAIA (Deep Obsidian #1B1B1E, 6 Horizontal Chapters)
          ===================================================================== */}
      <section className="bg-[var(--ink)] text-[var(--white)] pt-24 md:pt-32">
        <div className="container-veraia pb-16 md:pb-20 border-b border-white/15">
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

        {/* 6 Full-Width Horizontal Split Chapters (Left 25% Sidebar | Right 75% Asymmetric 2-Photo Strip) */}
        <div className="divide-y divide-white/15">
          {EXPERIENCE_CHAPTERS.map((ch, idx) => (
            <div key={ch.num} className="bg-[var(--ink)] py-12 md:py-16">
              <div className="container-veraia">
                <Reveal y={32} className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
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
                      <h3 className="text-[32px] sm:text-[44px] font-normal leading-none tracking-[-0.03em] text-[var(--white)]">
                        {ch.titlePlain}{" "}
                        <span className="font-serif-italic">{ch.titleItalic}</span>
                      </h3>
                      <VeraiaArrowLink label={ch.cta} href={ch.href} light />
                    </div>

                    <Link
                      href={ch.href}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:h-[380px] lg:h-[430px]"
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
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SEC 03 — (03) MOMENTS KEPT (Pure White #FFFFFF, 4-Col x 3-Row Bento Grid)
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
              <VeraiaArrowLink label="View the Gallery" href="/gallery" />
            </Reveal>
          </div>

          {/* 4-Column x 3-Row Staggered Editorial Bento Masonry Grid */}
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
              className="flex flex-col justify-between p-6 sm:p-7 bg-[var(--limestone)] min-h-[240px]"
            >
              <span className="text-[12px] text-[var(--taupe)]">(01)</span>
              <div className="space-y-2">
                <h3 className="type-h3">
                  <span className="font-serif-italic">Quiet</span> mornings.
                </h3>
                <p className="type-body">
                  Single-estate tea on the terrace while the valley mist still sleeps.
                </p>
              </div>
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
              className="flex flex-col justify-between p-6 sm:p-7 bg-[var(--limestone)] min-h-[240px]"
            >
              <span className="text-[12px] text-[var(--taupe)]">(02)</span>
              <div className="space-y-2">
                <h3 className="type-h3">
                  Golden <span className="font-serif-italic">afternoons.</span>
                </h3>
                <p className="type-body">Shade, a book, and nowhere else to be.</p>
              </div>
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
              className="flex flex-col justify-between p-6 sm:p-7 bg-[var(--limestone)] min-h-[240px]"
            >
              <span className="text-[12px] text-[var(--taupe)]">(03)</span>
              <div className="space-y-2">
                <h3 className="type-h3">
                  Long <span className="font-serif-italic">dinners.</span>
                </h3>
                <p className="type-body">
                  Tables that stay set until the beeswax candles burn low.
                </p>
              </div>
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
              className="flex flex-col justify-between p-6 sm:p-7 bg-[var(--limestone)] min-h-[240px]"
            >
              <span className="text-[12px] text-[var(--taupe)]">(04)</span>
              <div className="space-y-2">
                <h3 className="type-h3">
                  Open <span className="font-serif-italic">windows.</span>
                </h3>
                <p className="type-body">
                  Cool mountain evenings ending with the sound of cicadas.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEC 04 — (04) GUEST WORDS (Warm Limestone #F6F3EF Interactive Switcher)
          ===================================================================== */}
      <GuestWords />

      {/* =====================================================================
          SEC 05 — (05) THE LOCATION (Pure White + Overlapping Cutout Inset Photo)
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

              <div className="pt-6 border-t border-[var(--line-dark)] grid grid-cols-2 gap-6 text-[14px]">
                <div>
                  <p className="text-[var(--ink)]">{BRAND.name} Estate</p>
                  <p className="text-[var(--taupe)]">{BRAND.region}</p>
                </div>
                <div>
                  <p className="text-[var(--ink)]">{BRAND.coordsLat}</p>
                  <p className="text-[var(--taupe)]">{BRAND.coordsLng}</p>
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
                  <span className="absolute bottom-5 left-5 rounded-full border border-white/25 bg-[rgba(20,20,22,0.42)] backdrop-blur-[12px] px-4 py-2 text-[12px] text-[var(--white)]">
                    {BRAND.distanceNote}
                  </span>
                </div>

                {/* Overlapping Bottom-Right Vertical Inset Photo with Crisp 8px White Cutout Border */}
                <div className="hidden sm:block absolute bottom-0 right-5 w-[176px] md:w-[196px] aspect-[4/5] bg-[var(--white)] p-2 shadow-sm">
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
          SEC 06 — (06) SLOW LIVING (Full-Bleed Golden/Twilight Interlude)
          ===================================================================== */}
      <ClosingBanner
        eyebrowNumber="06"
        eyebrowWord="Slow"
        eyebrowItalic="Living"
        titlePlain="Arrive Without Hurry."
        titleItalic="Stay Without Reason."
        description="Leave the schedule behind. Let the morning take its time, let the afternoon wander, and allow the evening to unfold naturally."
        ctaLabel="Begin Your Stay"
        ctaHref="/contact"
        image="/images/slow-living-dark.jpg"
      />

      {/* =====================================================================
          SEC 07 — (07) THE JOURNAL (Pure White #FFFFFF, 3-Column Editorial Grid)
          ===================================================================== */}
      <section className="py-24 md:py-32 bg-[var(--white)] border-b border-[var(--line-dark)]">
        <div className="container-veraia">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14">
            <Reveal y={30} className="lg:col-span-7 space-y-5">
              <SectionEyebrow number="07" word="The" italic="Journal" />
              <h2 className="type-h2">
                Notes from <span className="font-serif-italic">{BRAND.name}</span>
              </h2>
            </Reveal>
            <Reveal y={30} delay={100} className="lg:col-span-5 space-y-4">
              <p className="text-[15px] leading-[1.65] text-[var(--taupe)] max-w-[400px]">
                Stories, places, seasonal rituals, and quiet observations from life on
                Hanthana Ridge.
              </p>
              <VeraiaArrowLink label="Read the Journal" href="/journal" />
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
                  <div className="flex items-center gap-2.5 text-[12px] uppercase tracking-[0.04em] text-[var(--taupe)] pt-1">
                    <span>{post.category}</span>
                    <span className="h-1 w-1 rounded-full bg-[var(--taupe)]" aria-hidden="true" />
                    <span>{post.readTime}</span>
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
          SEC 08 — (08) YOUR STAY ("Thoughtfully Considered." — Pure White)
          ===================================================================== */}
      <section className="py-24 md:py-32 bg-[var(--white)]">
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
