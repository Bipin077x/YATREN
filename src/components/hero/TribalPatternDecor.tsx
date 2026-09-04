interface TribalPatternDecorProps {
  className?: string
}

export function TribalPatternDecor({ className = '' }: TribalPatternDecorProps) {
  return (
    <>
      {/* Left edge — subtle tribal geometry */}
      <svg
        className={`pointer-events-none absolute left-0 top-0 h-full w-24 opacity-[0.07] md:w-32 lg:w-40 ${className}`}
        viewBox="0 0 160 700"
        fill="none"
        preserveAspectRatio="xMinYMid slice"
        aria-hidden="true"
      >
        <g stroke="#faf8f4" strokeWidth="1">
          <path d="M20 80 L40 120 L20 160 L40 200 L20 240" />
          <path d="M60 60 L80 100 L60 140 L80 180 L60 220 L80 260 L60 300" />
          <path d="M100 100 L120 140 L100 180 L120 220 L100 260" />
          <circle cx="40" cy="400" r="24" strokeDasharray="4 6" />
          <path d="M30 480 L50 520 L30 560 L50 600" />
          <path d="M70 460 L90 500 L70 540 L90 580 L70 620" />
        </g>
        <g fill="#c4a35a" opacity="0.4">
          <rect x="16" y="340" width="8" height="8" transform="rotate(45 20 344)" />
          <rect x="56" y="380" width="6" height="6" transform="rotate(45 59 383)" />
          <rect x="96" y="320" width="8" height="8" transform="rotate(45 100 324)" />
        </g>
      </svg>

      {/* Right edge — mirrored subtle pattern */}
      <svg
        className="pointer-events-none absolute right-0 top-0 h-full w-24 scale-x-[-1] opacity-[0.05] md:w-32 lg:w-40"
        viewBox="0 0 160 700"
        fill="none"
        preserveAspectRatio="xMinYMid slice"
        aria-hidden="true"
      >
        <g stroke="#faf8f4" strokeWidth="1">
          <path d="M20 120 L40 160 L20 200 L40 240" />
          <path d="M60 140 L80 180 L60 220 L80 260 L60 300 L80 340" />
          <circle cx="40" cy="500" r="20" strokeDasharray="3 5" />
          <path d="M30 560 L50 600 L30 640" />
        </g>
      </svg>
    </>
  )
}
