import type { CountryCode } from '../data/content';

export function AmazonLogo({ className = 'h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Amazon"
    >
      <text
        x="16"
        y="31"
        fill="#F7F0E5"
        fontFamily="Manrope, Arial, sans-serif"
        fontWeight="700"
        fontSize="33"
        letterSpacing="-1.2"
      >
        amazon
      </text>
      <path
        d="M31 38.5C58 51.5 96 52 128 38.2"
        stroke="#FF9900"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M120.5 34.8L130.2 37.3L125.1 45.6"
        stroke="#FF9900"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FlipkartLogo({ className = 'h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 192 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Flipkart"
    >
      <g transform="translate(8, 8)">
        <rect x="0" y="7" width="32" height="29" rx="4" fill="#FFE500" />
        <path
          d="M9 7C9 2.8 12.1 0 16 0C19.9 0 23 2.8 23 7"
          stroke="#FFE500"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M19.8 14H15.2C13.7 14 13 14.8 12.7 16.4L10.3 29H14.5L15.4 23.7H18.9L19.6 20H16.1L16.4 18.2C16.6 17.5 17 17.2 17.9 17.2H19.4L19.8 14Z"
          fill="#2874F0"
        />
        <path
          d="M21 14H24.3L23.5 18.5H20.2L21 14Z"
          fill="#2874F0"
          opacity="0.85"
        />
      </g>
      <text
        x="51"
        y="34"
        fill="#F7F0E5"
        fontFamily="Manrope, Arial, sans-serif"
        fontWeight="700"
        fontStyle="italic"
        fontSize="30"
        letterSpacing="-0.5"
      >
        Flipkart
      </text>
      <rect x="52" y="40" width="114" height="2.4" rx="1.2" fill="#FFE500" opacity="0.85" />
    </svg>
  );
}

export function CountryFlag({ code, name }: { code: CountryCode; name: string }) {
  return (
    <span className="inline-flex h-5 w-7.5 shrink-0 overflow-hidden rounded-[2px] border border-[#F7F0E5]/15 shadow-sm">
      <svg
        viewBox="0 0 30 20"
        className="h-full w-full"
        role="img"
        aria-label={`${name} flag`}
      >
        {code === 'IN' && (
          <>
            <rect width="30" height="6.67" fill="#FF9933" />
            <rect y="6.67" width="30" height="6.66" fill="#FFFFFF" />
            <rect y="13.33" width="30" height="6.67" fill="#138808" />
            <circle cx="15" cy="10" r="2.2" fill="none" stroke="#000080" strokeWidth="0.65" />
            <circle cx="15" cy="10" r="0.55" fill="#000080" />
            {[0, 45, 90, 135].map((angle) => (
              <line
                key={angle}
                x1="15"
                y1="7.9"
                x2="15"
                y2="12.1"
                stroke="#000080"
                strokeWidth="0.35"
                transform={`rotate(${angle} 15 10)`}
              />
            ))}
          </>
        )}

        {code === 'US' && (
          <>
            <rect width="30" height="20" fill="#B22234" />
            {[1, 3, 5, 7, 9, 11].map((stripe) => (
              <rect
                key={stripe}
                y={stripe * (20 / 13)}
                width="30"
                height={20 / 13}
                fill="#FFFFFF"
              />
            ))}
            <rect width="12.6" height={7 * (20 / 13)} fill="#3C3B6E" />
            {[2.2, 4.8, 7.4, 10].map((cx) =>
              [2.2, 5.4, 8.6].map((cy) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.55" fill="#FFFFFF" />
              ))
            )}
          </>
        )}

        {code === 'GB' && (
          <>
            <rect width="30" height="20" fill="#012169" />
            <path d="M0 0L30 20M30 0L0 20" stroke="#FFFFFF" strokeWidth="3.8" />
            <path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.9" />
            <path d="M15 0V20M0 10H30" stroke="#FFFFFF" strokeWidth="5.4" />
            <path d="M15 0V20M0 10H30" stroke="#C8102E" strokeWidth="3.2" />
          </>
        )}

        {code === 'CA' && (
          <>
            <rect width="30" height="20" fill="#FFFFFF" />
            <rect width="7.5" height="20" fill="#D52B1E" />
            <rect x="22.5" width="7.5" height="20" fill="#D52B1E" />
            <path
              d="M15 3.6L16.1 6.7L17.9 6.1L17.1 9.1L19.4 8.3L19 9.7L20.5 10.6L17.9 12.6L18.3 13.7L15.4 13.4L15.5 16.5H14.5L14.6 13.4L11.7 13.7L12.1 12.6L9.5 10.6L11 9.7L10.6 8.3L12.9 9.1L12.1 6.1L13.9 6.7L15 3.6Z"
              fill="#D52B1E"
            />
          </>
        )}

        {code === 'AU' && (
          <>
            <rect width="30" height="20" fill="#00008B" />
            <g transform="scale(0.5)">
              <rect width="30" height="20" fill="#012169" />
              <path d="M0 0L30 20M30 0L0 20" stroke="#FFFFFF" strokeWidth="3.8" />
              <path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.9" />
              <path d="M15 0V20M0 10H30" stroke="#FFFFFF" strokeWidth="5.4" />
              <path d="M15 0V20M0 10H30" stroke="#C8102E" strokeWidth="3.2" />
            </g>
            <circle cx="7.5" cy="14.6" r="1.4" fill="#FFFFFF" />
            <circle cx="22.8" cy="5.2" r="0.9" fill="#FFFFFF" />
            <circle cx="26" cy="8.7" r="0.85" fill="#FFFFFF" />
            <circle cx="22.8" cy="15.2" r="0.95" fill="#FFFFFF" />
            <circle cx="19.5" cy="9.6" r="0.85" fill="#FFFFFF" />
            <circle cx="24" cy="11.2" r="0.5" fill="#FFFFFF" />
          </>
        )}

        {code === 'DE' && (
          <>
            <rect width="30" height="6.67" fill="#000000" />
            <rect y="6.67" width="30" height="6.66" fill="#DD0000" />
            <rect y="13.33" width="30" height="6.67" fill="#FFCE00" />
          </>
        )}

        {code === 'FR' && (
          <>
            <rect width="10" height="20" fill="#002395" />
            <rect x="10" width="10" height="20" fill="#FFFFFF" />
            <rect x="20" width="10" height="20" fill="#ED2939" />
          </>
        )}

        {code === 'ES' && (
          <>
            <rect width="30" height="5" fill="#AA151B" />
            <rect y="5" width="30" height="10" fill="#F1BF00" />
            <rect y="15" width="30" height="5" fill="#AA151B" />
            <rect x="6.5" y="7.8" width="3" height="4.4" rx="1" fill="#AA151B" opacity="0.9" />
            <rect x="7.2" y="8.5" width="1.6" height="2.6" rx="0.4" fill="#F1BF00" />
          </>
        )}

        {code === 'JP' && (
          <>
            <rect width="30" height="20" fill="#FFFFFF" />
            <circle cx="15" cy="10" r="5.2" fill="#BC002D" />
          </>
        )}
      </svg>
    </span>
  );
}
