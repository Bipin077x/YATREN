interface BrandLogoProps {
  className?: string
}

export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle tribal geometric ring — decorative, low opacity */}
      <g opacity="0.12" stroke="#1a3d2b" strokeWidth="0.75">
        <path d="M22 4 L26 12 L34 12 L28 18 L30 26 L22 22 L14 26 L16 18 L10 12 L18 12 Z" />
        <circle cx="22" cy="22" r="17" strokeDasharray="3 4" />
        <path d="M22 8 L24 14 L30 14 L25 18 L27 24 L22 20 L17 24 L19 18 L14 14 L20 14 Z" />
      </g>

      {/* Forest canopy arc */}
      <path
        d="M22 6 C14 6 8 12 8 20 C8 28 14 34 22 38 C30 34 36 28 36 20 C36 12 30 6 22 6Z"
        fill="url(#leafGradient)"
        opacity="0.15"
      />

      {/* Main leaf */}
      <path
        d="M22 8 C16 8 12 14 12 21 C12 28 16 34 22 36 C22 36 22 24 22 8Z"
        fill="#1a3d2b"
      />
      <path
        d="M22 8 C28 8 32 14 32 21 C32 28 28 34 22 36 C22 36 22 24 22 8Z"
        fill="#245c3a"
      />

      {/* Leaf vein */}
      <path
        d="M22 10 L22 34"
        stroke="#faf8f4"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M22 16 C19 18 17 21 16 25"
        stroke="#faf8f4"
        strokeWidth="0.75"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        d="M22 16 C25 18 27 21 28 25"
        stroke="#faf8f4"
        strokeWidth="0.75"
        strokeLinecap="round"
        opacity="0.35"
      />

      <defs>
        <linearGradient id="leafGradient" x1="8" y1="6" x2="36" y2="38">
          <stop stopColor="#1a3d2b" />
          <stop offset="1" stopColor="#3d7a55" />
        </linearGradient>
      </defs>
    </svg>
  )
}
