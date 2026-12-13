/** Brand mark: a terminal prompt (">_") on a lime tile. Simple shapes so it stays readable at favicon size. */
export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Hackathon logo" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="14" fill="#c6f432" />
      <path d="M17 20 L31 32 L17 44" fill="none" stroke="#0b0b0c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="34" y="40" width="15" height="7" rx="3.5" fill="#0b0b0c" />
    </svg>
  );
}

export function Logo({ showText = true }: { showText?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      {showText && (
        <span className="font-heading text-lg font-bold tracking-tight">
          hackathon<span className="text-brand">.</span>
        </span>
      )}
    </span>
  );
}
