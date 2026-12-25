import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowRight, BookOpen, Feather, Lightbulb, TabletSmartphone } from 'lucide-react';

export function ReadingProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: 'left center' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[#C99A45] via-[#E7C78A] to-[#6FD39B]"
    />
  );
}

const FLOW_STAGES = [
  { icon: Lightbulb, label: 'Your Idea' },
  { icon: Feather, label: 'Written & Edited' },
  { icon: BookOpen, label: 'Published Book' },
] as const;

export function IdeaToBookFlow() {
  return (
    <div
      aria-label="From your idea to written manuscript to published book"
      className="mt-7 rounded-sm border border-[#C99A45]/28 bg-[#22140F]/90 px-4 py-5 sm:px-6 sm:py-6"
    >
      <div className="flex items-center justify-between gap-2 sm:gap-4">
        {FLOW_STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          return (
            <div key={stage.label} className="flex flex-1 items-center gap-2 sm:gap-3">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.14 }}
                className="flex flex-1 flex-col items-center text-center"
              >
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.55,
                  }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C99A45]/60 bg-[#302019] shadow-[0_0_24px_-8px_rgba(231,199,138,0.45)] sm:h-12 sm:w-12"
                >
                  <Icon aria-hidden="true" className="h-[18px] w-[18px] text-[#E7C78A]" strokeWidth={1.6} />
                </motion.div>
                <span className="mt-2.5 text-[11px] font-semibold tracking-[0.06em] text-[#F7F0E5] sm:text-[12px]">
                  {stage.label}
                </span>
              </motion.div>

              {idx < FLOW_STAGES.length - 1 ? (
                <div className="relative flex w-7 shrink-0 items-center justify-center sm:w-12">
                  <div className="h-px w-full bg-[#C99A45]/30" />
                  <motion.div
                    animate={{ x: [-8, 10], opacity: [0, 1, 0] }}
                    transition={{
                      duration: 1.9,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.6,
                    }}
                    className="absolute text-[#E7C78A]"
                  >
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </motion.div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const BAR_HEIGHTS = [100, 72, 92, 60, 100, 82, 65, 96, 75, 100, 62, 88];

export function IsbnPairGraphic() {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-5">
      {[
        { title: 'Print Edition ISBN', subtitle: 'Paperback & Hardcover', icon: BookOpen },
        { title: 'Digital Edition ISBN', subtitle: 'Kindle & eBook', icon: TabletSmartphone },
      ].map((item, idx) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
            className="flex items-center justify-between gap-4 rounded-sm border border-[#C99A45]/25 bg-[#2A1A14]/85 px-5 py-4"
          >
            <div className="flex items-center gap-3.5 text-left">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C99A45]/45 bg-[#21130F]">
                <Icon aria-hidden="true" className="h-4 w-4 text-[#E7C78A]" strokeWidth={1.6} />
              </div>
              <div>
                <p className="font-serif text-[19px] font-medium leading-tight text-[#F7F0E5]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#C8B9A5]">
                  {item.subtitle}
                </p>
              </div>
            </div>

            {/* Decorative abstract barcode pulse (no fake ISBN digits) */}
            <div
              aria-hidden="true"
              className="flex h-8 shrink-0 items-end gap-[2.5px] opacity-80"
            >
              {BAR_HEIGHTS.map((h, i) => (
                <motion.span
                  key={i}
                  animate={{ opacity: [0.4, 0.95, 0.4] }}
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.1 + idx * 0.35,
                  }}
                  style={{ height: `${Math.round(h * 0.28)}px` }}
                  className="w-[2px] rounded-full bg-[#E7C78A]"
                />
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export function AnimatedMetric({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView) return;
    const match = value.match(/^(\d+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const target = Number(match[1]);
    const suffix = match[2];
    const controls = animate(0, target, {
      duration: 1.05,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplay(`${Math.round(latest)}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
