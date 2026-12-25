import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Phone, Plus, Quote } from 'lucide-react';
import {
  CONSULTANT_CONTACT,
  FAQ_ITEMS,
  MEDIA_ASSETS,
  TESTIMONIAL_PLACEHOLDERS,
} from '../../data/content';
import { ConsultationCTA } from '../ConsultationCTA';
import { EditorialImage } from '../EditorialImage';
import { Reveal } from '../Reveal';
import { SectionHeading } from '../SectionHeading';

export function ClosingSections() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const formAnchor = document.getElementById('consultation-form');
      const pastHero = window.scrollY > 520;
      let nearForm = false;

      if (formAnchor) {
        const rect = formAnchor.getBoundingClientRect();
        nearForm = rect.top < window.innerHeight * 0.92;
      }

      setShowFloatingCta(pastHero && !nearForm);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* SECTION 9 — TESTIMONIAL PLACEHOLDER SECTION (Swipeable on mobile) */}
      <section className="relative bg-[#21130F] py-16 sm:py-24 lg:py-30">
        <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
          <Reveal>
            <SectionHeading
              eyebrow="Author Stories"
              title="The Next Published Author Could Be You."
            />
          </Reveal>

          <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:mt-14 sm:px-0 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:pb-0">
            {TESTIMONIAL_PLACEHOLDERS.map((placeholder, idx) => (
              <Reveal
                key={placeholder.slot}
                delay={idx * 0.08}
                className="flex min-w-[82%] shrink-0 snap-center flex-col justify-between rounded-sm border border-[#C99A45]/20 bg-[#2A1A14]/75 p-6 sm:min-w-[60%] sm:p-9 md:min-w-0"
              >
                <div>
                  <Quote
                    aria-hidden="true"
                    className="h-5 w-5 text-[#C99A45]/55"
                    strokeWidth={1.5}
                  />
                  <p className="mt-4 font-serif text-[20px] italic leading-[1.42] text-[#D8CBB8] sm:text-[22px]">
                    {placeholder.prompt}
                  </p>
                </div>
                <div className="mt-7 border-t border-[#C99A45]/18 pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E7C78A]">
                    {placeholder.slot}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#C8B9A5]">{placeholder.category}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-3 text-center text-[11px] uppercase tracking-[0.18em] text-[#C8B9A5]/70 md:hidden">
            Swipe to preview
          </p>
        </div>
        <div aria-hidden="true" className="gold-rule absolute inset-x-0 bottom-0 h-px" />
      </section>

      {/* SECTION 10 — FREQUENTLY ASKED QUESTIONS */}
      <section className="relative bg-[#302019] py-16 sm:py-24 lg:py-30">
        <div className="mx-auto max-w-4xl px-5 sm:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Quick Answers"
              title="Questions Before You Begin?"
            />
          </Reveal>

          <div className="mt-10 divide-y divide-[#C99A45]/20 border-y border-[#C99A45]/20 sm:mt-14">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;

              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-200 hover:text-[#E7C78A] sm:gap-6 sm:py-6"
                    >
                      <span className="font-serif text-[20px] font-medium leading-[1.3] text-[#F7F0E5] sm:text-[25px]">
                        {item.question}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C99A45]/35 text-[#E7C78A]">
                        {isOpen ? (
                          <Minus aria-hidden="true" className="h-4 w-4" />
                        ) : (
                          <Plus aria-hidden="true" className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 pr-6 text-[14px] leading-[1.72] text-[#C8B9A5] sm:pb-7 sm:pr-10 sm:text-[15px]">
                          {item.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <Reveal delay={0.1} className="mt-12 flex flex-col items-center gap-3 text-center sm:mt-14">
            <p className="text-[14px] text-[#C8B9A5]">Have more questions?</p>
            <ConsultationCTA
              label="Book a Free Consultation"
              variant="secondary"
              className="w-full sm:w-auto"
            />
          </Reveal>
        </div>
        <div aria-hidden="true" className="gold-rule absolute inset-x-0 bottom-0 h-px" />
      </section>

      {/* SECTION 11 — FINAL CONVERSION SECTION */}
      <section className="relative flex min-h-[70svh] items-center overflow-hidden bg-[#21130F] py-24 sm:min-h-[76svh] sm:py-32">
        <div className="absolute inset-0">
          <EditorialImage
            src={MEDIA_ASSETS.closingBook}
            alt="An heirloom deep espresso hardcover book with gilded gold page edges illuminated by a warm beam of light"
            containerClassName="h-full w-full"
            className="object-[72%_center] lg:object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A0E0B]/95 via-[#21130F]/86 to-[#21130F]/32"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171412] via-transparent to-[#21130F]/60"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-10 lg:px-14">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C99A45]">
              Your Legacy Begins Now
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.15rem,5vw,3.9rem)] font-medium leading-[1.09] text-[#F7F0E5] sm:mt-5">
              One Day, Someone Will Hold a Book With Your Name on It.
            </h2>
            <div className="mt-6 space-y-3.5 text-[15px] leading-[1.72] text-[#D8CBB8] sm:mt-7 sm:space-y-4 sm:text-[16px]">
              <p className="font-serif text-[21px] italic text-[#E7C78A] sm:text-[23px]">
                That journey can begin today.
              </p>
              <p>
                Whether you have a fully developed manuscript or just an idea in your mind,
                let&apos;s discuss how we can turn it into a professionally published book.
              </p>
            </div>
            <div className="mt-9 flex flex-col items-start gap-4 sm:mt-10 sm:gap-5">
              <ConsultationCTA
                label="Book Free Consultation"
                className="w-full sm:w-auto"
              />
              <p className="text-[13px] tracking-[0.02em] text-[#C8B9A5] sm:text-[14px]">
                Your story deserves to be told. Let&apos;s bring it to life.
              </p>
            </div>
          </Reveal>
        </div>
        <div aria-hidden="true" className="gold-rule absolute inset-x-0 bottom-0 h-px" />
      </section>

      {/* CONTACT SUPPORT SECTION */}
      <section className="relative bg-[#171412] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-10">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C99A45]">
              Direct Advisory
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-medium text-[#F7F0E5] sm:mt-4">
              Need Personal Assistance?
            </h2>

            <div className="mt-7 space-y-1.5 sm:mt-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C8B9A5] sm:text-[12px]">
                {CONSULTANT_CONTACT.role}
              </p>
              <p className="font-serif text-[28px] font-medium tracking-[0.03em] text-[#E7C78A] sm:text-[30px]">
                {CONSULTANT_CONTACT.name}
              </p>
              <a
                href={CONSULTANT_CONTACT.telHref}
                className="mt-2 inline-flex items-center gap-2 text-[16px] font-medium tracking-[0.04em] text-[#F7F0E5] transition-colors duration-200 hover:text-[#E7C78A] tabular-nums sm:text-[17px]"
              >
                <Phone aria-hidden="true" className="h-4 w-4 text-[#C99A45]" />
                <span>{CONSULTANT_CONTACT.displayPhone}</span>
              </a>
            </div>

            <div className="mt-8 flex justify-center sm:mt-9">
              <a
                href={CONSULTANT_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] w-full max-w-xs items-center justify-center gap-2.5 rounded-sm border border-[#C99A45]/60 bg-[#25D366]/10 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.15em] text-[#F7F0E5] transition-all duration-200 hover:border-[#25D366]/70 hover:bg-[#25D366]/20 whitespace-nowrap sm:w-auto sm:max-w-none sm:px-8"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0 text-[#4AE383]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
        <div aria-hidden="true" className="gold-rule absolute inset-x-0 bottom-0 h-px" />
      </section>

      {/* FUTURE CONSULTATION FORM ANCHOR SECTION */}
      <section
        id="consultation-form"
        aria-label="Free Consultation Reservation"
        className="relative scroll-mt-0 bg-[#21130F] px-5 py-20 sm:px-10 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-3xl">
          <div className="rounded-sm border border-[#C99A45]/30 bg-[#2A1A14]/75 p-2 sm:p-3">
            <div className="flex flex-col items-center rounded-[2px] border border-[#C99A45]/18 px-5 py-12 text-center sm:px-12 sm:py-20">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C99A45] sm:tracking-[0.26em]">
                Your Author Journey Starts Here.
              </p>
              <h2 className="mt-4 font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium text-[#F7F0E5]">
                Free Consultation
              </h2>
              <div aria-hidden="true" className="gold-rule mt-6 h-px w-20" />
              <div
                data-consultation-slot="true"
                className="mt-7 w-full max-w-md rounded-sm border border-dashed border-[#C99A45]/30 bg-[#21130F]/55 px-5 py-8 sm:mt-8 sm:px-6 sm:py-10"
              >
                <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#E7C78A] sm:text-[13px]">
                  Consultation Form Space
                </p>
                <p className="mt-3 text-[13px] leading-[1.7] text-[#C8B9A5] sm:text-[14px]">
                  This dedicated section is reserved for the upcoming consultation booking form.
                  For immediate assistance, connect with our publishing consultant above.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile-only floating consultation CTA (respects 15% mobile height cap) */}
      <AnimatePresence>
        {showFloatingCta ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C99A45]/25 bg-[#171412]/95 px-4 py-2.5 backdrop-blur-md md:hidden"
          >
            <ConsultationCTA label="Book Free Consultation" variant="compact" />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
