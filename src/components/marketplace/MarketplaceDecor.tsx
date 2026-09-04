/** Small handcrafted motif that sits beneath the section header. */
export function MarketplaceHeaderPattern() {
  return (
    <div className="mt-5 flex items-center gap-3" aria-hidden="true">
      <div className="h-px max-w-[52px] flex-1 bg-gradient-to-r from-transparent to-[#9a5a3a]/60" />
      <svg viewBox="0 0 132 14" fill="none" className="h-3.5 w-32 text-earth-700/35">
        {/* stitched thread line with woven diamond knots */}
        <path
          d="M0 7H22M110 7H132"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M30 7H48M84 7H102"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 4"
          strokeLinecap="round"
        />
        <path d="M66 2 L72 7 L66 12 L60 7 Z" fill="currentColor" />
        <rect x="52" y="4.5" width="5" height="5" transform="rotate(45 54.5 7)" fill="#9a5a3a" opacity="0.7" />
        <rect x="75" y="4.5" width="5" height="5" transform="rotate(45 77.5 7)" fill="#9a5a3a" opacity="0.7" />
      </svg>
      <div className="h-px max-w-[52px] flex-1 bg-gradient-to-l from-transparent to-[#9a5a3a]/60" />
    </div>
  )
}

/** Faint tribal/loom motifs anchored to the section edges. */
export function MarketplaceMotifs() {
  return (
    <>
      <svg
        className="pointer-events-none absolute -left-4 top-40 h-48 w-28 opacity-[0.045] lg:left-0 lg:h-60 lg:w-36"
        viewBox="0 0 150 260"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="#5a4538" strokeWidth="1">
          {/* warp threads */}
          <path d="M28 20V210" />
          <path d="M50 20V210" />
          <path d="M72 20V210" />
          {/* weft knots */}
          <path d="M18 70 L82 70M18 120 L82 120M18 170 L82 170" strokeDasharray="4 6" />
          <circle cx="50" cy="238" r="15" strokeDasharray="3 5" />
        </g>
        <rect x="46" y="234" width="7" height="7" transform="rotate(45 49.5 237.5)" fill="#9a5a3a" opacity="0.6" />
      </svg>

      <svg
        className="pointer-events-none absolute -right-4 bottom-28 h-40 w-28 scale-x-[-1] opacity-[0.045] lg:right-0 lg:h-52 lg:w-36"
        viewBox="0 0 140 220"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="#1a3d2b" strokeWidth="1">
          <path d="M30 50 L48 78 L30 106 L48 134" />
          <path d="M78 66 L96 94 L78 122 L96 150" />
        </g>
        <rect x="60" y="184" width="8" height="8" transform="rotate(45 64 188)" fill="#c4a35a" opacity="0.5" />
      </svg>
    </>
  )
}
