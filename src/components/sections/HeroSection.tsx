import { motion } from 'framer-motion';
import { MEDIA_ASSETS } from '../../data/content';
import { AmbientGoldMotes } from '../AmbientMotion';
import { ConsultationCTA } from '../ConsultationCTA';
import { EditorialImage } from '../EditorialImage';
import { StudioLogo } from '../StudioLogo';

export function HeroSection() {
  return (
    <section
      aria-label="The Global Author Studio"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#21130F]"
    >
      {/* Full-bleed cinematic hardcover background with gentle settle motion */}
      <motion.div
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <EditorialImage
          src={MEDIA_ASSETS.heroBook}
          alt="A cloth-bound dark chocolate hardcover book with gilded pages resting beside a manuscript and fountain pen on a sunlit walnut desk"
          loading="eager"
          containerClassName="h-full w-full"
          className="object-[72%_center] lg:object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A0E0B]/95 via-[#21130F]/82 to-[#21130F]/32 lg:from-[#1A0E0B]/95 lg:via-[#21130F]/74 lg:to-[#21130F]/18"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#21130F] via-transparent to-[#1A0E0B]/70"
        />
      </motion.div>

      <AmbientGoldMotes />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 hidden border border-[#C99A45]/14 md:block lg:inset-7"
      />

      {/* Upper royal studio logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-center px-5 pt-7 sm:px-10 sm:pt-10 lg:justify-start lg:px-14 lg:pt-12"
      >
        <StudioLogo />
      </motion.div>

      {/* Main hero editorial content — ultra-concise for instant mobile clarity */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 py-10 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <div className="max-w-xl">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.55rem,8vw,4.7rem)] font-medium leading-[1.03] tracking-[0.005em] text-[#F7F0E5]"
          >
            Your Book Deserves to Exist.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 font-serif text-[clamp(1.3rem,3.6vw,1.95rem)] font-normal italic leading-[1.3] text-[#E7C78A] sm:mt-5"
          >
            Turn Your Idea Into a Globally Published Book.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-md text-[14px] leading-[1.68] text-[#D8CBB8] sm:mt-6 sm:text-[16px]"
          >
            Writing, editing, design, ISBNs &amp; global distribution — done for you under one roof.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col items-start gap-4 sm:mt-9"
          >
            <ConsultationCTA
              label="Book Free Consultation"
              className="w-full sm:w-auto"
            />
          </motion.div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <div className="relative z-10 pb-6 sm:pb-8">
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
          className="mx-auto flex flex-col items-center gap-1.5 opacity-80"
        >
          <span className="h-7 w-px bg-gradient-to-b from-[#C99A45]/0 via-[#C99A45]/75 to-[#E7C78A]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#E7C78A]" />
        </motion.div>
      </div>

      <div aria-hidden="true" className="gold-rule absolute inset-x-0 bottom-0 h-px" />
    </section>
  );
}
