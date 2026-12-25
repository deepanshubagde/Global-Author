import { motion } from 'framer-motion';

const MOTES = [
  { left: '12%', top: '24%', size: 3, duration: 9, delay: 0 },
  { left: '28%', top: '68%', size: 2, duration: 11, delay: 1.4 },
  { left: '46%', top: '18%', size: 2.5, duration: 10, delay: 0.6 },
  { left: '63%', top: '52%', size: 2, duration: 12, delay: 2.1 },
  { left: '78%', top: '30%', size: 3, duration: 8.5, delay: 0.8 },
  { left: '88%', top: '74%', size: 2, duration: 11.5, delay: 1.8 },
];

export function AmbientGoldMotes({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {MOTES.map((mote, i) => (
        <motion.span
          key={i}
          style={{
            left: mote.left,
            top: mote.top,
            width: mote.size,
            height: mote.size,
          }}
          initial={{ opacity: 0.12, y: 0 }}
          animate={{
            opacity: [0.12, 0.55, 0.16],
            y: [-10, -28, -10],
            x: [0, i % 2 === 0 ? 8 : -8, 0],
          }}
          transition={{
            duration: mote.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: mote.delay,
          }}
          className="absolute rounded-full bg-[#E7C78A] blur-[0.5px]"
        />
      ))}
    </div>
  );
}
