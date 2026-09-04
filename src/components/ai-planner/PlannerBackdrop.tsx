export function PlannerBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full opacity-[0.07]" viewBox="0 0 1200 800" fill="none">
        <path
          d="M80 120 C180 90 240 180 340 160 C460 132 520 240 640 210 C760 180 820 90 940 140 C1040 176 1100 240 1180 200"
          stroke="#1a3d2b"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        <path
          d="M40 420 C160 380 280 460 400 430 C540 392 620 300 760 340 C900 380 980 480 1140 440"
          stroke="#1a3d2b"
          strokeWidth="1.2"
          strokeDasharray="5 9"
        />
        <path
          d="M120 680 C260 620 360 700 500 660 C640 620 740 540 880 580 C1000 612 1080 700 1180 660"
          stroke="#6b5344"
          strokeWidth="1"
          strokeDasharray="4 10"
        />
        <circle cx="340" cy="160" r="4" fill="#c4a35a" />
        <circle cx="640" cy="210" r="3.5" fill="#245c3a" />
        <circle cx="400" cy="430" r="4" fill="#245c3a" />
        <circle cx="760" cy="340" r="3" fill="#c4a35a" />
        <circle cx="500" cy="660" r="4" fill="#1a3d2b" />
        <circle cx="880" cy="580" r="3" fill="#c4a35a" />
        <path d="M70 70 L90 100 L70 130" stroke="#1a3d2b" strokeWidth="0.8" />
        <path d="M1080 90 L1100 120 L1080 150" stroke="#1a3d2b" strokeWidth="0.8" />
        <rect x="96" y="98" width="6" height="6" transform="rotate(45 99 101)" fill="#c4a35a" opacity="0.7" />
        <rect x="1106" y="118" width="6" height="6" transform="rotate(45 1109 121)" fill="#c4a35a" opacity="0.5" />
      </svg>
    </div>
  )
}
