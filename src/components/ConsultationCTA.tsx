import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';

interface ConsultationCTAProps {
  label?: string;
  variant?: 'primary' | 'secondary' | 'compact';
  className?: string;
}

export function scrollToConsultation(event: MouseEvent<HTMLAnchorElement>) {
  const target = document.getElementById('consultation-form');
  if (target) {
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', '#consultation-form');
  }
}

export function ConsultationCTA({
  label = 'Book Your Free Consultation',
  variant = 'primary',
  className = '',
}: ConsultationCTAProps) {
  if (variant === 'secondary') {
    return (
      <a
        href="#consultation-form"
        onClick={scrollToConsultation}
        className={`group inline-flex min-h-[48px] max-w-full items-center justify-center gap-2.5 rounded-sm border border-[#C99A45]/60 bg-transparent px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E7C78A] transition-all duration-200 ease-out hover:border-[#E7C78A] hover:bg-[#C99A45]/10 hover:text-[#F7F0E5] whitespace-nowrap sm:px-7 sm:text-[12px] ${className}`}
      >
        <span>{label}</span>
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
        />
      </a>
    );
  }

  if (variant === 'compact') {
    return (
      <a
        href="#consultation-form"
        onClick={scrollToConsultation}
        className={`gold-cta-surface group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#21130F] shadow-[0_10px_28px_-12px_rgba(201,154,69,0.55)] transition-all duration-200 ease-out whitespace-nowrap ${className}`}
      >
        <span>{label}</span>
        <ArrowRight
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
        />
      </a>
    );
  }

  return (
    <a
      href="#consultation-form"
      onClick={scrollToConsultation}
      className={`gold-cta-surface group inline-flex min-h-[50px] max-w-full items-center justify-center gap-2.5 rounded-sm px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#21130F] shadow-[0_14px_38px_-14px_rgba(201,154,69,0.5)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_42px_-14px_rgba(231,199,138,0.55)] whitespace-nowrap sm:min-h-[52px] sm:gap-3 sm:px-8 sm:py-4 sm:text-[12px] sm:tracking-[0.16em] ${className}`}
    >
      <span>{label}</span>
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
      />
    </a>
  );
}
