interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex max-w-3xl flex-col ${alignment} ${className}`}>
      {eyebrow ? (
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C99A45]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.12] tracking-[0.01em] text-[#F7F0E5]">
        {title}
      </h2>
      <div
        aria-hidden="true"
        className={`mt-6 h-px w-20 ${align === 'center' ? 'gold-rule' : 'gold-rule-left'}`}
      />
      {subtitle ? (
        <p className="mt-6 max-w-2xl text-[15px] leading-[1.7] text-[#C8B9A5] sm:text-[16px]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
