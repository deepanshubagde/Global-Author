import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  BadgeCheck,
  BookOpen,
  Compass,
  Crown,
  Feather,
  FileCheck,
  Globe,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react';
import { AUTHOR_JOURNEY_STEPS, type JourneyIconKey } from '../data/content';
import { Reveal } from './Reveal';

const ICON_MAP: Record<JourneyIconKey, LucideIcon> = {
  conversation: MessageCircle,
  compass: Compass,
  chapters: BookOpen,
  writing: Feather,
  refinement: FileCheck,
  isbn: BadgeCheck,
  global: Globe,
  crown: Crown,
};

export function AuthorPathway() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 82%', 'end 40%'],
  });

  // Synchronized golden flow across top row -> right curve -> bottom row
  const rowOneFill = useTransform(scrollYProgress, [0, 0.48], [0, 1]);
  const curveOpacity = useTransform(scrollYProgress, [0.42, 0.56], [0.22, 0.95]);
  const rowTwoFill = useTransform(scrollYProgress, [0.52, 1], [0, 1]);
  const mobileScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const rowOne = AUTHOR_JOURNEY_STEPS.slice(0, 4);
  const rowTwoReversed = [...AUTHOR_JOURNEY_STEPS.slice(4, 8)].reverse();

  return (
    <div ref={containerRef} className="relative mt-14 sm:mt-16 lg:mt-20">
      {/* Desktop mathematically-locked flowing golden pathway */}
      <div className="relative hidden lg:block">
        {/* Row 1: left to right */}
        <div className="relative">
          {/* Base dashed rail anchored at exact vertical center of 56px medallions */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[28px] left-7 right-7 border-t-[2px] border-dashed border-[#C99A45]/28"
          />
          {/* Scroll-driven solid gold fill rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: rowOneFill, transformOrigin: 'left center' }}
            className="pointer-events-none absolute top-[27px] left-7 right-7 h-[2px] bg-gradient-to-r from-[#E7C78A] via-[#C99A45] to-[#F0D79E]"
          />
          {/* Moving golden sheen (compositor-only transform) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[25px] left-7 right-7 h-[6px] overflow-hidden"
          >
            <motion.div
              animate={{ x: ['-100%', '100%'], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-full bg-[linear-gradient(90deg,transparent_0%,transparent_38%,rgba(245,223,168,0.92)_50%,transparent_62%,transparent_100%)] blur-[0.8px]"
            />
          </div>

          <div className="relative z-10 grid grid-cols-4 gap-8 pb-16">
            {rowOne.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <Reveal key={item.title} delay={idx * 0.06} className="group flex flex-col items-start pr-3">
                  <motion.div
                    whileHover={{ y: -4, scale: 1.06 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#C99A45]/80 bg-[#21130F] shadow-[0_0_0_6px_#302019,0_12px_28px_-10px_rgba(201,154,69,0.4)]"
                  >
                    <Icon aria-hidden="true" className="h-5 w-5 text-[#E7C78A]" strokeWidth={1.6} />
                  </motion.div>
                  <h3 className="mt-7 font-serif text-[23px] font-medium leading-[1.22] text-[#F7F0E5] transition-colors duration-200 group-hover:text-[#E7C78A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.68] text-[#C8B9A5]">
                    {item.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Subtle golden path divider transitioning to Row 2 */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: curveOpacity }}
          className="gold-rule pointer-events-none mb-14 h-px w-full"
        />

        {/* Row 2: serpentine right to left */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[28px] left-7 right-7 border-t-[2px] border-dashed border-[#C99A45]/28"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleX: rowTwoFill, transformOrigin: 'right center' }}
            className="pointer-events-none absolute top-[27px] left-7 right-7 h-[2px] bg-gradient-to-l from-[#E7C78A] via-[#C99A45] to-[#F0D79E]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[25px] left-7 right-7 h-[6px] overflow-hidden"
          >
            <motion.div
              animate={{ x: ['100%', '-100%'], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: 2.2 }}
              className="h-full w-full bg-[linear-gradient(90deg,transparent_0%,transparent_38%,rgba(245,223,168,0.92)_50%,transparent_62%,transparent_100%)] blur-[0.8px]"
            />
          </div>

          <div className="relative z-10 grid grid-cols-4 gap-8">
            {rowTwoReversed.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <Reveal
                  key={item.title}
                  delay={(3 - idx) * 0.06}
                  className="group flex flex-col items-start pr-3"
                >
                  <motion.div
                    whileHover={{ y: -4, scale: 1.06 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#C99A45]/80 bg-[#21130F] shadow-[0_0_0_6px_#302019,0_12px_28px_-10px_rgba(201,154,69,0.4)]"
                  >
                    <Icon aria-hidden="true" className="h-5 w-5 text-[#E7C78A]" strokeWidth={1.6} />
                  </motion.div>
                  <h3 className="mt-7 font-serif text-[23px] font-medium leading-[1.22] text-[#F7F0E5] transition-colors duration-200 group-hover:text-[#E7C78A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.68] text-[#C8B9A5]">
                    {item.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet vertical living golden pathway */}
      <div className="relative lg:hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-6 bottom-6 left-[23px] w-[2px] border-l border-dashed border-[#C99A45]/32"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: mobileScaleY, transformOrigin: 'top center' }}
          className="pointer-events-none absolute top-6 bottom-6 left-[23px] w-[2px] bg-gradient-to-b from-[#E7C78A] via-[#C99A45] to-[#F0D79E]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-6 bottom-6 left-[20px] w-[8px] overflow-hidden"
        >
          <motion.div
            animate={{ y: ['-100%', '100%'], opacity: [0.25, 0.95, 0.25] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-full bg-[linear-gradient(180deg,transparent_0%,transparent_40%,rgba(245,223,168,0.92)_50%,transparent_60%,transparent_100%)] blur-[1.2px]"
          />
        </div>

        <ol className="space-y-8 sm:space-y-10">
          {AUTHOR_JOURNEY_STEPS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal
                key={item.title}
                delay={Math.min(idx * 0.04, 0.2)}
                className="relative pl-16 sm:pl-20"
              >
                <div className="absolute top-0 left-0 flex h-12 w-12 items-center justify-center rounded-full border border-[#C99A45]/80 bg-[#21130F] shadow-[0_0_0_5px_#302019,0_8px_22px_-8px_rgba(201,154,69,0.38)]">
                  <Icon aria-hidden="true" className="h-[18px] w-[18px] text-[#E7C78A]" strokeWidth={1.6} />
                </div>
                <div className="pt-1">
                  <h3 className="font-serif text-[22px] font-medium leading-[1.22] text-[#F7F0E5] sm:text-[24px]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.68] text-[#C8B9A5] sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
