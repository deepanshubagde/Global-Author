import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Compass,
  Globe,
  Megaphone,
  ShieldCheck,
  UserCheck,
  type LucideIcon,
} from 'lucide-react';
import {
  AUTHOR_BENEFITS,
  AUTHOR_SUPPORT_ITEMS,
  BOOK_FORMATS,
  DISTRIBUTION_STATS,
  MARKET_COUNTRIES,
  MEDIA_ASSETS,
  type SupportIconKey,
} from '../../data/content';
import { AmazonLogo, CountryFlag, FlipkartLogo } from '../BrandAssets';
import { ConsultationCTA } from '../ConsultationCTA';
import { EditorialImage } from '../EditorialImage';
import { Reveal } from '../Reveal';
import { SectionHeading } from '../SectionHeading';
import { AnimatedMetric, IsbnPairGraphic } from '../VisualExplainers';
import { WorldMapVisual } from '../WorldMapVisual';

const SUPPORT_ICON_MAP: Record<SupportIconKey, LucideIcon> = {
  megaphone: Megaphone,
  user: UserCheck,
  compass: Compass,
  award: Award,
  globe: Globe,
};

export function PublishingSections() {
  const [activeFormatId, setActiveFormatId] = useState<(typeof BOOK_FORMATS)[number]['id']>('hardcover');
  const activeFormat = BOOK_FORMATS.find((f) => f.id === activeFormatId) ?? BOOK_FORMATS[0];

  return (
    <>
      {/* SECTION 5 — GLOBAL DISTRIBUTION */}
      <section className="relative bg-[#21130F] py-16 sm:py-24 lg:py-30">
        <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
          <Reveal>
            <SectionHeading
              eyebrow="Global Reach"
              title="Your Book. A Global Audience."
            />
          </Reveal>

          {/* Amazon & Flipkart showcase */}
          <Reveal delay={0.08} className="mt-10 sm:mt-12">
            <div className="flex flex-col items-center justify-center gap-6 rounded-sm border border-[#C99A45]/22 bg-[#2A1A14] px-6 py-7 sm:flex-row sm:gap-16 sm:py-9">
              <AmazonLogo className="h-9 w-auto sm:h-11" />
              <div aria-hidden="true" className="h-px w-16 bg-[#C99A45]/25 sm:h-9 sm:w-px" />
              <FlipkartLogo className="h-9 w-auto sm:h-11" />
            </div>
          </Reveal>

          {/* Live animated world map */}
          <Reveal delay={0.1} className="mt-6 sm:mt-8">
            <WorldMapVisual />
          </Reveal>

          {/* Animated 4-column distribution stats */}
          <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-[#C99A45]/20 bg-[#C99A45]/20 sm:mt-8 lg:grid-cols-4">
            {DISTRIBUTION_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center bg-[#281813] px-4 py-5 text-center sm:py-7"
              >
                <p className="font-serif text-[28px] font-medium leading-none text-[#E7C78A] sm:text-[38px]">
                  <AnimatedMetric value={stat.value} />
                </p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8B9A5] sm:text-[11px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Crisp 3-column mobile flag grid */}
          <Reveal delay={0.1} className="mt-9 sm:mt-12">
            <div className="grid grid-cols-3 gap-x-3 gap-y-4 border-t border-[#C99A45]/18 pt-7 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-7 sm:gap-y-4">
              {MARKET_COUNTRIES.map((country) => (
                <div key={country.code} className="flex items-center justify-center gap-2 sm:justify-start">
                  <CountryFlag code={country.code} name={country.name} />
                  <span className="text-[12px] font-medium text-[#D8CBB8] sm:text-[13px]">
                    {country.name}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-5 flex items-center justify-center gap-2 text-[12px] tracking-[0.04em] text-[#6FD39B]">
              <Globe aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>Available across 150+ international markets</span>
            </p>
          </Reveal>

          <Reveal delay={0.12} className="mt-10 flex justify-center sm:mt-12">
            <ConsultationCTA label="Publish Globally" className="w-full sm:w-auto" />
          </Reveal>
        </div>
        <div aria-hidden="true" className="gold-rule absolute inset-x-0 bottom-0 h-px" />
      </section>

      {/* SECTION 6 — INTERACTIVE BOOK FORMATS & DUAL ISBN */}
      <section className="relative bg-[#302019] py-16 sm:py-24 lg:py-30">
        <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
          <Reveal>
            <SectionHeading
              eyebrow="Production Craft"
              title="Every Edition, Crafted to Impress."
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-10 sm:mt-12">
            <div className="overflow-hidden rounded-sm border border-[#C99A45]/24 bg-[#21130F] shadow-[0_28px_70px_-28px_rgba(0,0,0,0.7)]">
              <EditorialImage
                src={MEDIA_ASSETS.bookFormats}
                alt="Three luxury book editions resting on dark slate: a cloth-bound hardcover edition with gilded edges, a matte paperback edition, and a minimalist eBook reader"
                containerClassName="aspect-[16/9] w-full"
                className="object-center"
              />
            </div>
          </Reveal>

          {/* Interactive animated format selector */}
          <div className="mt-8 sm:mt-10">
            <div
              role="tablist"
              aria-label="Book formats"
              className="mx-auto grid max-w-md grid-cols-3 rounded-sm border border-[#C99A45]/28 bg-[#21130F] p-1"
            >
              {BOOK_FORMATS.map((format) => {
                const isSelected = format.id === activeFormatId;
                return (
                  <button
                    key={format.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFormatId(format.id)}
                    className={`relative rounded-[2px] px-2 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 sm:text-[12px] ${
                      isSelected ? 'text-[#21130F]' : 'text-[#C8B9A5] hover:text-[#F7F0E5]'
                    }`}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="activeFormatTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-[2px] bg-[#E7C78A]"
                      />
                    ) : null}
                    <span className="relative z-10">{format.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mx-auto mt-5 min-h-[72px] max-w-lg text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFormat.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99A45]">
                    {activeFormat.tag}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-[1.65] text-[#F7F0E5] sm:text-[15px]">
                    {activeFormat.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Animated Dual-ISBN highlight */}
          <Reveal delay={0.1} className="mt-10 sm:mt-12">
            <div className="rounded-sm border border-[#C99A45]/32 bg-[#21130F]/90 p-5 text-center sm:p-9">
              <h3 className="font-serif text-[clamp(1.6rem,3vw,2.35rem)] font-medium text-[#E7C78A]">
                2 Official ISBN Numbers Included
              </h3>
              <IsbnPairGraphic />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="mt-10 flex justify-center sm:mt-12">
            <ConsultationCTA label="Discuss Your Book" className="w-full sm:w-auto" />
          </Reveal>
        </div>
        <div aria-hidden="true" className="gold-rule absolute inset-x-0 bottom-0 h-px" />
      </section>

      {/* SECTION 7 — EXCLUSIVE AUTHOR BENEFITS */}
      <section className="relative bg-[#21130F] py-16 sm:py-24 lg:py-30">
        <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
          <Reveal>
            <SectionHeading
              eyebrow="Author Privileges"
              title="More Than Just Getting Published."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-[#C99A45]/20 bg-[#C99A45]/20 sm:mt-14 lg:grid-cols-4">
            {AUTHOR_BENEFITS.map((benefit, idx) => (
              <Reveal
                key={benefit.title}
                delay={idx * 0.06}
                className="flex h-full flex-col items-center bg-[#261712] px-4 py-7 text-center sm:items-start sm:p-9 sm:text-left"
              >
                <p className="font-serif text-[44px] font-medium leading-none text-[#E7C78A] sm:text-[54px]">
                  <AnimatedMetric value={benefit.stat} />
                </p>
                <h3 className="mt-3.5 font-serif text-[19px] font-medium leading-[1.2] text-[#F7F0E5] sm:mt-4 sm:text-[23px]">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-[12px] leading-[1.55] text-[#C8B9A5] sm:mt-2 sm:text-[14px]">
                  {benefit.description}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Grounded emerald-gold trust strip */}
          <Reveal delay={0.12} className="mt-8 sm:mt-10">
            <div className="flex flex-col items-center justify-center gap-3 rounded-sm border border-[#6FD39B]/28 bg-[#1E251F]/55 px-5 py-5 text-center sm:flex-row sm:gap-10 sm:py-6">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#6FD39B]">
                <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span>Transparent One-Time Fee</span>
              </div>
              <span aria-hidden="true" className="hidden h-4 w-px bg-[#6FD39B]/35 sm:block" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#E7C78A]">
                Zero Renewal Charges
              </span>
            </div>
          </Reveal>
        </div>
        <div aria-hidden="true" className="gold-rule absolute inset-x-0 bottom-0 h-px" />
      </section>

      {/* SECTION 8 — BEYOND PUBLICATION (Visual icon grid) */}
      <section className="relative bg-[#302019] py-16 sm:py-24 lg:py-30">
        <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="order-2 lg:order-1 lg:col-span-5">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-sm border border-[#C99A45]/24 bg-[#21130F] shadow-[0_26px_65px_-26px_rgba(0,0,0,0.68)] sm:min-h-[380px]">
                <EditorialImage
                  src={MEDIA_ASSETS.authorPortrait}
                  alt="Published executive author in a tailored dark blazer holding a cloth-bound hardcover book inside a warm wood-paneled library"
                  containerClassName="h-full w-full"
                  className="aspect-[4/5] object-top lg:aspect-auto lg:h-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#21130F]/55 via-transparent to-transparent"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-7">
              <SectionHeading
                eyebrow="Beyond Publication"
                title="Published. Positioned. Seen."
                subtitle="We guide you beyond printing so you step into your author role with confidence."
                align="left"
              />

              <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4">
                {AUTHOR_SUPPORT_ITEMS.map((item, idx) => {
                  const Icon = SUPPORT_ICON_MAP[item.icon];
                  const isWide = idx === AUTHOR_SUPPORT_ITEMS.length - 1;
                  return (
                    <motion.div
                      key={item.label}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className={`flex items-center gap-3.5 rounded-sm border border-[#C99A45]/22 bg-[#241611]/90 px-4 py-4 ${
                        isWide ? 'col-span-2' : ''
                      }`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C99A45]/45 bg-[#302019]">
                        <Icon aria-hidden="true" className="h-[18px] w-[18px] text-[#E7C78A]" strokeWidth={1.6} />
                      </div>
                      <span className="text-[13px] font-medium leading-[1.35] text-[#F7F0E5] sm:text-[15px]">
                        {item.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8 sm:mt-10">
                <ConsultationCTA
                  label="Become a Published Author"
                  className="w-full sm:w-auto"
                />
              </div>
            </Reveal>
          </div>
        </div>
        <div aria-hidden="true" className="gold-rule absolute inset-x-0 bottom-0 h-px" />
      </section>
    </>
  );
}
