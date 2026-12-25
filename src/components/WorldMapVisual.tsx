import { motion } from 'framer-motion';

export function WorldMapVisual() {
  const hubs = [
    { name: 'Toronto', cx: 245, cy: 132 },
    { name: 'New York', cx: 266, cy: 152 },
    { name: 'London', cx: 472, cy: 118 },
    { name: 'Madrid', cx: 462, cy: 156 },
    { name: 'Paris', cx: 486, cy: 134 },
    { name: 'Berlin', cx: 514, cy: 120 },
    { name: 'India', cx: 696, cy: 205 },
    { name: 'Tokyo', cx: 842, cy: 162 },
    { name: 'Sydney', cx: 856, cy: 332 },
  ];

  const routes = [
    'M696 205 Q585 104 472 118',
    'M696 205 Q595 136 514 120',
    'M472 118 Q365 66 266 152',
    'M696 205 Q772 138 842 162',
    'M696 205 Q798 242 856 332',
    'M266 152 Q256 140 245 132',
  ];

  return (
    <div className="relative w-full overflow-hidden rounded-sm border border-[#C99A45]/22 bg-[#1B100C]/95 px-2 py-4 sm:px-8 sm:py-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(201,154,69,0.14)_0%,rgba(27,16,12,0)_62%)]"
      />
      <svg
        viewBox="0 0 1000 440"
        className="relative z-10 h-auto w-full"
        role="img"
        aria-label="Global distribution network reaching over 150 countries"
      >
        <defs>
          <linearGradient id="continentFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3E2920" />
            <stop offset="100%" stopColor="#2B1C16" />
          </linearGradient>
          <linearGradient id="routeStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E7C78A" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#C99A45" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#6FD39B" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Subtle latitude / longitude graticule */}
        <g stroke="#C99A45" strokeOpacity="0.08" strokeWidth="1">
          {[90, 175, 260, 345].map((y) => (
            <line key={`lat-${y}`} x1="20" y1={y} x2="980" y2={y} />
          ))}
          {[160, 330, 500, 670, 840].map((x) => (
            <line key={`lng-${x}`} x1={x} y1="20" x2={x} y2="420" />
          ))}
        </g>

        {/* Minimalist geometric editorial world silhouette */}
        <g fill="url(#continentFill)" stroke="#C99A45" strokeOpacity="0.22" strokeWidth="1">
          <path d="M98 78 L142 62 L212 64 L274 88 L296 116 L284 146 L262 174 L232 198 L220 224 L196 226 L186 204 L164 188 L140 172 L120 144 L94 126 Z" />
          <path d="M308 38 L354 34 L366 64 L334 84 L302 68 Z" />
          <path d="M226 244 L268 240 L312 266 L326 306 L300 352 L272 396 L252 406 L240 364 L236 312 L218 274 Z" />
          <path d="M446 86 L496 72 L548 80 L562 110 L542 138 L516 154 L484 162 L454 168 L442 142 L458 118 Z" />
          <path d="M460 104 L472 100 L476 118 L462 122 Z" />
          <path d="M452 184 L518 176 L568 198 L588 238 L568 286 L548 338 L520 368 L496 346 L486 296 L464 264 L442 226 Z" />
          <path d="M558 76 L632 62 L738 66 L834 84 L886 116 L858 148 L824 168 L792 198 L764 224 L732 216 L706 238 L684 236 L674 202 L636 196 L594 190 L562 162 L552 118 Z" />
          <path d="M838 146 L854 142 L858 164 L842 174 Z" />
          <path d="M746 248 L790 250 L806 266 L760 268 Z" />
          <path d="M778 292 L842 282 L884 304 L886 342 L854 366 L810 356 L776 332 Z" />
          <path d="M908 362 L920 358 L926 384 L912 390 Z" />
        </g>

        {/* Static subtle base routes */}
        <g fill="none" stroke="#C99A45" strokeOpacity="0.26" strokeWidth="1.2" strokeDasharray="4 6">
          {routes.map((d) => (
            <path key={`base-${d}`} d={d} />
          ))}
        </g>

        {/* Animated golden routes radiating across continents */}
        <g fill="none" stroke="url(#routeStroke)" strokeWidth="1.8" strokeLinecap="round">
          {routes.map((d, idx) => (
            <motion.path
              key={`flow-${d}`}
              d={d}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.95 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 1.35,
                delay: idx * 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          ))}
        </g>

        {/* Continuous subtle traveling pulses along routes */}
        <g fill="none" stroke="#F5DFA8" strokeWidth="2.2" strokeLinecap="round">
          {routes.map((d, idx) => (
            <motion.path
              key={`pulse-${d}`}
              d={d}
              initial={{ pathLength: 0.14, pathOffset: 0, opacity: 0 }}
              animate={{
                pathOffset: [0, 0.86],
                opacity: [0, 0.9, 0],
              }}
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: idx * 0.55,
              }}
            />
          ))}
        </g>

        {/* Publishing hub nodes with breathing outer halo */}
        {hubs.map((hub, idx) => (
          <g key={hub.name}>
            <motion.circle
              cx={hub.cx}
              cy={hub.cy}
              r="9"
              fill={hub.name === 'India' ? '#6FD39B' : '#E7C78A'}
              initial={{ opacity: 0.15, scale: 0.8 }}
              animate={{ opacity: [0.12, 0.42, 0.12], scale: [0.85, 1.35, 0.85] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: idx * 0.25,
              }}
              style={{ transformOrigin: `${hub.cx}px ${hub.cy}px` }}
            />
            <circle
              cx={hub.cx}
              cy={hub.cy}
              r={hub.name === 'India' ? '4.2' : '3.2'}
              fill={hub.name === 'India' ? '#6FD39B' : '#E7C78A'}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
