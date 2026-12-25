import { motion } from 'framer-motion';
import {
  BookOpen,
  Compass,
  Crown,
  Feather,
  FileCheck,
  Globe,
  Infinity as InfinityIcon,
  type LucideIcon,
} from 'lucide-react';
import {
  CORE_SERVICES,
  EMOTIONAL_HIGHLIGHTS,
  MEDIA_ASSETS,
  type EmotionalIconKey,
  type ServiceIconKey,
} from '../../data/content';
import { AmbientGoldMotes } from '../AmbientMotion';
import { AuthorPathway } from '../AuthorPathway';
import { ConsultationCTA } from '../ConsultationCTA';
import { EditorialImage } from '../EditorialImage';
import { Reveal } from '../Reveal';
import { SectionHeading } from '../SectionHeading';
import { IdeaToBookFlow } from '../VisualExplainers';

const EMOTIONAL_ICON_MAP: Record<EmotionalIconKey, LucideIcon> = {
  book: BookOpen,
  globe: Globe,
  crown: Crown,
};

const SERVICE_ICON_MAP: Record<ServiceIconKey, LucideIcon> = {
  strategy: Compass,
  writing: Feather,
  editing: FileCheck,
  publishing: Globe,
};

export function ProcessSections() {
  return (
    <>
      {/* SECTION 2 — VISUAL IDEA-TO-BOOK HOOK */}
      <section className="relative overflow-hidden bg-[#302019] py-16 sm:py-24 lg:py-30">
        <AmbientGoldMotes className="opacity-40" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-14">
            <Reveal className="flex flex-col justify-center lg:col-span-6">
              <SectionHeading
                eyebrow="A Book Worth Writing"
                title="Now Is the Time to Write Your Book."
                align="left"
              />

              {/* Animated visual explainer: Idea -> Written & Edited -> Published Book */}
              <IdeaToBookFlow />

              {/* Compact 3-column royal visual pillars */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-4">
                {EMOTIONAL_HIGHLIGHTS.map((item, idx) => {
                  const Icon = EMOTIONAL_ICON_MAP[item.icon];
                  return (
                    <Reveal
                      key={item.title}
                      delay={idx * 0.06}
                      className="flex flex-col items-center rounded-sm border border-[#C99A45]/20 bg-[#241611]/85 px-2.5 py-4 text-center sm:px-4 sm:py-5"
                    >
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5 text-[#E7C78A]"
                        strokeWidth={1.6}
                      />
                      <h3 className="mt-2.5 font-serif text-[16px] font-medium leading-[1.15] text-[#F7F0E5] sm:text-[19px]">
                        {item.title}
                      </h3>
                      <p className="mt-1 hidden text-[12px] leading-[1.45] text-[#C8B9A5] sm:block">
                        {item.note}
                      </p>
                    </Reveal>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6FD39B] sm:text-[12px]">
                <InfinityIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span>Unlimited Inventory Included</span>
              </div>

              <div className="mt-7">
                <ConsultationCTA
                  label="Book Free Consultation"
                  className="w-full sm:w-auto"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative h-full min-h-[240px] overflow-hidden rounded-sm border border-[#C99A45]/25 bg-[#21130F] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
                <EditorialImage
                  src={MEDIA_ASSETS.emotionalDesk}
                  alt="Neatly stacked cream manuscript pages beside a gold-nib fountain pen and reading glasses on a sunlit mahogany writing desk"
                  containerClassName="h-full w-full"
                  className="aspect-[16/10] lg:aspect-auto lg:h-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#21130F]/55 via-transparent to-transparent"
                />
              </div>
            </Reveal>
          </div>
        </div>
        <div aria-hidden="true" className="gold-rule absolute inset-x-0 bottom-0 h-px" />
      </section>

      {/* SECTION 3 — VISUAL 2x2 DONE-FOR-YOU SERVICES */}
      <section className="relative bg-[#21130F] py-16 sm:py-24 lg:py-30">
        <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
          <Reveal>
            <SectionHeading
              eyebrow="Done-For-You Execution"
              title="From a Blank Page to a Finished Book."
              subtitle="Everything managed under one roof."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-5 lg:grid-cols-4">
            {CORE_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICON_MAP[service.icon];
              return (
                <Reveal key={service.title} delay={idx * 0.06} className="h-full">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="flex h-full flex-col items-center rounded-sm border border-[#C99A45]/22 bg-[#281813] p-5 text-center transition-colors duration-200 hover:border-[#C99A45]/50 sm:items-start sm:p-8 sm:text-left"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{
                        duration: 4.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: idx * 0.45,
                      }}
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C99A45]/55 bg-[#21130F] shadow-[0_0_24px_-8px_rgba(201,154,69,0.45)]"
                    >
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5 text-[#E7C78A]"
                        strokeWidth={1.6}
                      />
                    </motion.div>
                    <h3 className="mt-4 font-serif text-[20px] font-medium leading-[1.18] text-[#F7F0E5] sm:mt-6 sm:text-[24px]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-[12px] leading-[1.55] text-[#C8B9A5] sm:text-[14px]">
                      {service.description}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1} className="mt-6 sm:mt-8">
            <div className="flex items-center justify-center gap-3.5 rounded-sm border border-[#C99A45]/30 bg-[#302019]/85 px-5 py-4 text-center sm:px-8 sm:py-5">
              <Feather aria-hidden="true" className="h-4 w-4 shrink-0 text-[#E7C78A]" />
              <p className="font-serif text-[19px] font-medium text-[#E7C78A] sm:text-[22px]">
                Ghostwriting Available On Demand.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="mt-10 flex justify-center sm:mt-12">
            <ConsultationCTA
              label="Let's Discuss Your Book"
              className="w-full sm:w-auto"
            />
          </Reveal>
        </div>
        <div aria-hidden="true" className="gold-rule absolute inset-x-0 bottom-0 h-px" />
      </section>

      {/* SECTION 4 — ANIMATED GOLDEN AUTHOR PATHWAY */}
      <section className="relative overflow-hidden bg-[#302019] py-16 sm:py-24 lg:py-30">
        <AmbientGoldMotes className="opacity-35" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
          <Reveal>
            <SectionHeading
              eyebrow="The Author Pathway"
              title="Your Path From Idea to Author."
              subtitle="A clear, guided journey from first call to worldwide release."
            />
          </Reveal>

          <AuthorPathway />

          <Reveal delay={0.1} className="mt-12 flex justify-center sm:mt-16">
            <ConsultationCTA
              label="Start Your Author Journey"
              className="w-full sm:w-auto"
            />
          </Reveal>
        </div>
        <div aria-hidden="true" className="gold-rule absolute inset-x-0 bottom-0 h-px" />
      </section>
    </>
  );
}
