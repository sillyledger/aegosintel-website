export function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true" className={className}>
      <path d="M2 3.75 5 6.75l3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUp({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 13V3.5M3.75 7.5 8 3.25l4.25 4.25" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LogoMark() {
  return (
    <svg viewBox="3.5 8 57 48" width="19" height="16" fill="currentColor" aria-hidden="true">
      <path d="M25 8H39L60.5 56H48.3L32 19.6 15.7 56H3.5Z" />
      <path d="M26.5 45h11v11h-11z" />
    </svg>
  );
}
