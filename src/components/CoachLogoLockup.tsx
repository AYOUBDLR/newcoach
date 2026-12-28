interface CoachLogoLockupProps {
  brandName: string;
  subtitle?: string;
  variant?: 'light' | 'dark';
}

export function CoachLogoLockup({
  brandName,
  subtitle = 'Gift Card',
  variant = 'light',
}: CoachLogoLockupProps) {
  const isLight = variant === 'light';
  const primaryColor = isLight ? 'text-brand-50' : 'text-brand-800';
  const accentColor = isLight ? 'text-[#e3c79e]' : 'text-coach-brass';
  const strokeColor = isLight ? '#e3c79e' : '#8c6239';
  const lineColor = isLight ? 'bg-[#e3c79e]/60' : 'bg-coach-brass/40';

  return (
    <div className="flex flex-col items-center justify-center text-center select-none">
      {/* Minimal heritage crest emblem */}
      <svg
        width="44"
        height="26"
        viewBox="0 0 44 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="mb-2"
      >
        <path
          d="M22 2L40 13L22 24L4 13L22 2Z"
          stroke={strokeColor}
          strokeWidth="1.25"
        />
        <path
          d="M22 6.5L32.5 13L22 19.5L11.5 13L22 6.5Z"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeOpacity="0.85"
        />
        <circle cx="22" cy="13" r="2.2" fill={strokeColor} />
      </svg>

      {/* Primary serif wordmark */}
      <span
        className={`font-display text-3xl font-bold tracking-[0.28em] leading-none pl-[0.28em] sm:text-[2.25rem] ${primaryColor}`}
      >
        {brandName}
      </span>

      {/* Fine framed subtitle */}
      <div className="mt-2.5 flex items-center gap-3">
        <span className={`h-px w-6 ${lineColor}`} aria-hidden="true" />
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.26em] leading-none pl-[0.26em] ${accentColor}`}
        >
          {subtitle}
        </span>
        <span className={`h-px w-6 ${lineColor}`} aria-hidden="true" />
      </div>
    </div>
  );
}
