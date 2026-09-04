export function ExperienceDecor() {
  return (
    <>
      <svg
        className="pointer-events-none absolute -left-4 top-32 h-48 w-32 opacity-[0.04] lg:left-0 lg:h-64 lg:w-40"
        viewBox="0 0 160 260"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="#1a3d2b" strokeWidth="1">
          <path d="M20 40 L40 70 L20 100 L40 130 L20 160" />
          <path d="M70 30 L90 60 L70 90 L90 120 L70 150 L90 180" />
          <circle cx="40" cy="210" r="18" strokeDasharray="3 5" />
        </g>
        <g fill="#c4a35a">
          <rect x="55" y="200" width="6" height="6" transform="rotate(45 58 203)" opacity="0.5" />
          <rect x="100" y="80" width="8" height="8" transform="rotate(45 104 84)" opacity="0.35" />
        </g>
      </svg>

      <svg
        className="pointer-events-none absolute -right-4 bottom-24 h-40 w-28 scale-x-[-1] opacity-[0.04] lg:right-0 lg:h-52 lg:w-36"
        viewBox="0 0 140 220"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="#1a3d2b" strokeWidth="1">
          <path d="M30 50 L50 80 L30 110 L50 140" />
          <path d="M80 70 L100 100 L80 130 L100 160" />
        </g>
        <path
          d="M60 190 C55 180 65 170 70 180 C75 190 65 200 60 190Z"
          fill="#245c3a"
          opacity="0.25"
        />
      </svg>
    </>
  )
}

export function TribalHeaderPattern() {
  return (
    <div className="mt-5 flex items-center gap-3" aria-hidden="true">
      <div className="h-px flex-1 max-w-[48px] bg-gradient-to-r from-transparent to-gold-400/60" />
      <svg viewBox="0 0 120 12" fill="none" className="h-3 w-28 text-forest-700/30">
        <path
          d="M0 6H20M30 6H50M60 2L66 6L60 10M72 6H92M100 6H120"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="60" cy="6" r="2" fill="currentColor" />
        <rect x="24" y="4" width="4" height="4" transform="rotate(45 26 6)" fill="currentColor" opacity="0.6" />
        <rect x="96" y="4" width="4" height="4" transform="rotate(45 98 6)" fill="currentColor" opacity="0.6" />
      </svg>
      <div className="h-px flex-1 max-w-[48px] bg-gradient-to-l from-transparent to-gold-400/60" />
    </div>
  )
}
