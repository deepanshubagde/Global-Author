export function StudioLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-3.5 sm:gap-4 ${className}`}>
      {/* Royal antique-gold crest emblem */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-11 w-11 shrink-0 sm:h-12 sm:w-12"
        role="img"
        aria-label="The Global Author Studio emblem"
      >
        <defs>
          <linearGradient id="crestGold" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F0D79E" />
            <stop offset="50%" stopColor="#C99A45" />
            <stop offset="100%" stopColor="#A67A2C" />
          </linearGradient>
        </defs>
        {/* Outer royal diamond-octagon frame */}
        <path
          d="M32 3L55 15.5V48.5L32 61L9 48.5V15.5L32 3Z"
          stroke="url(#crestGold)"
          strokeWidth="1.5"
          fill="#1B100C"
          fillOpacity="0.85"
        />
        <path
          d="M32 7.5L51 17.8V46.2L32 56.5L13 46.2V17.8L32 7.5Z"
          stroke="url(#crestGold)"
          strokeOpacity="0.4"
          strokeWidth="0.8"
        />
        {/* Minimal royal crown peak */}
        <path
          d="M24 20.5L27.5 16L32 19.5L36.5 16L40 20.5"
          stroke="url(#crestGold)"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Open hardcover book */}
        <path
          d="M17.5 29.5C22.5 27.6 27.5 28.4 32 31.8C36.5 28.4 41.5 27.6 46.5 29.5V43.5C41.5 41.8 36.5 42.4 32 45.6C27.5 42.4 22.5 41.8 17.5 43.5V29.5Z"
          stroke="url(#crestGold)"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        {/* Center spine & subtle quill stroke */}
        <line
          x1="32"
          y1="23.5"
          x2="32"
          y2="45.6"
          stroke="url(#crestGold)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M32 23.5C34.2 21.8 34.4 25.4 32 28.5"
          stroke="url(#crestGold)"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        {/* Corner book pages hint */}
        <line x1="21" y1="34" x2="28" y2="35" stroke="#E7C78A" strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round" />
        <line x1="21" y1="38" x2="28" y2="39" stroke="#E7C78A" strokeOpacity="0.4" strokeWidth="1" strokeLinecap="round" />
        <line x1="43" y1="34" x2="36" y2="35" stroke="#E7C78A" strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round" />
        <line x1="43" y1="38" x2="36" y2="39" stroke="#E7C78A" strokeOpacity="0.4" strokeWidth="1" strokeLinecap="round" />
      </svg>

      {/* Refined editorial wordmark */}
      <div className="flex flex-col leading-none">
        <span className="font-serif text-[19px] font-semibold tracking-[0.06em] text-[#F7F0E5] sm:text-[22px]">
          The Global Author Studio
        </span>
        <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.26em] text-[#C99A45] sm:text-[10px]">
          Your Idea &middot; Your Book &middot; Global Execution
        </span>
      </div>
    </div>
  );
}
