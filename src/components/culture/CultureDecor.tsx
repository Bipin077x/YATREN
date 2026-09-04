export function CultureDivider() {
  return (
    <div className="culture-divider mt-5 flex items-center gap-3" aria-hidden="true">
      <div className="h-px max-w-[56px] flex-1 bg-gradient-to-r from-transparent to-[#c47854]/70" />
      <svg viewBox="0 0 140 14" fill="none" className="h-3.5 w-32 text-earth-700/35">
        <path
          d="M0 7H28M40 7H58M82 7H100M112 7H140"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path d="M64 3.5 L70 7 L64 10.5 L58 7 Z" fill="currentColor" />
        <rect
          x="104"
          y="4.5"
          width="5"
          height="5"
          transform="rotate(45 106.5 7)"
          fill="currentColor"
          opacity="0.7"
        />
        <rect
          x="31"
          y="4.5"
          width="5"
          height="5"
          transform="rotate(45 33.5 7)"
          fill="currentColor"
          opacity="0.7"
        />
      </svg>
      <div className="h-px max-w-[56px] flex-1 bg-gradient-to-l from-transparent to-[#c47854]/70" />
    </div>
  )
}

export function CultureMotifs() {
  return (
    <>
      <svg
        className="culture-motif pointer-events-none absolute left-0 top-24 h-44 w-24 opacity-[0.05] lg:h-56 lg:w-32"
        viewBox="0 0 120 220"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="#5a4538" strokeWidth="1">
          <path d="M18 30 L36 56 L18 82 L36 108 L18 134" />
          <path d="M58 48 L76 74 L58 100 L76 126" />
          <circle cx="36" cy="176" r="16" strokeDasharray="3 5" />
        </g>
        <rect x="70" y="160" width="7" height="7" transform="rotate(45 73.5 163.5)" fill="#c47854" />
      </svg>
      <svg
        className="culture-motif pointer-events-none absolute right-0 bottom-32 h-40 w-24 scale-x-[-1] opacity-[0.05] lg:h-52 lg:w-32"
        viewBox="0 0 120 200"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="#5a4538" strokeWidth="1">
          <path d="M24 40 L42 66 L24 92 L42 118" />
          <path d="M64 70 L82 96 L64 122" />
        </g>
      </svg>
    </>
  )
}
