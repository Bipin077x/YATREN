import { HeroSearch } from './HeroSearch'
import { TribalPatternDecor } from './TribalPatternDecor'
import {
  HERO_BACKGROUND_FALLBACK,
  HERO_BACKGROUND_IMAGE,
  type SearchSuggestion,
} from './heroConfig'

export interface HeroSectionProps {
  onSearch?: (query: string) => void
  onSelectSuggestion?: (suggestion: SearchSuggestion) => void
  onPlanTrip?: () => void
  onExploreMap?: () => void
  onDiscoverCulture?: () => void
}

function PlanTripIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
      <rect x="3" y="4" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 8H17" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 2V5M13 2V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function MapIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
      <path
        d="M3 5L8 3L12 5L17 3V15L12 17L8 15L3 17V5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8 3V15M12 5V17" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function CultureIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
      <path
        d="M10 3L12 8H17L13 11L14.5 16L10 13L5.5 16L7 11L3 8H8L10 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function HeroSection({
  onSearch,
  onSelectSuggestion,
  onPlanTrip,
  onExploreMap,
  onDiscoverCulture,
}: HeroSectionProps) {
  return (
    <section
      aria-label="Discover Jharkhand"
      className="relative flex min-h-[520px] w-full items-center overflow-hidden sm:min-h-[600px] lg:min-h-[700px] lg:max-h-[750px]"
    >
      {/* Cinematic background with slow zoom */}
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className="hero-bg-zoom absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${HERO_BACKGROUND_IMAGE}'), url('${HERO_BACKGROUND_FALLBACK}')`,
          }}
        />
        {/* Layered atmospheric depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/85 via-forest-900/55 to-forest-900/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/40 via-transparent to-forest-950/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(196,163,90,0.12),transparent_55%)]" />
      </div>

      <TribalPatternDecor />

      {/* Sustainable travel badge */}
      <div
        className="animate-hero-badge absolute right-4 top-20 z-10 flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-medium text-white/90 backdrop-blur-md sm:top-24 sm:gap-2 sm:px-4 sm:py-2 sm:text-xs md:right-8 lg:right-12 lg:top-28"
        aria-label="Sustainable Travel"
      >
        <span aria-hidden="true">🌿</span>
        <span>Sustainable Travel</span>
      </div>

      {/* Main content — left-center aligned */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-12 pt-[calc(72px+2.5rem)] sm:px-6 sm:pb-16 lg:px-8 lg:pb-20 lg:pt-[calc(72px+4rem)]">
        <div className="max-w-xl lg:max-w-2xl">
          {/* Eyebrow */}
          <p className="animate-hero-fade-up text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400/90 sm:text-xs">
            Explore • Experience • Preserve
          </p>

          {/* Headline */}
          <h1 className="animate-hero-fade-up animation-delay-100 mt-4 text-[2rem] font-bold leading-[1.1] tracking-tight text-white sm:mt-5 sm:text-4xl md:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Discover the Soul of Jharkhand
          </h1>

          {/* Subtitle */}
          <p className="animate-hero-fade-up animation-delay-200 mt-4 max-w-lg text-base leading-relaxed text-white/80 sm:mt-5 sm:text-lg lg:max-w-xl">
            Explore waterfalls, forests, tribal heritage, local communities and hidden
            destinations—all in one smart travel platform.
          </p>

          {/* Search */}
          <div className="animate-hero-fade-up animation-delay-300 mt-7 sm:mt-8 lg:mt-10">
            <HeroSearch
              onSearch={onSearch}
              onSelectSuggestion={onSelectSuggestion}
            />
          </div>

          {/* Quick actions */}
          <div className="animate-hero-fade-up animation-delay-400 mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center lg:mt-8">
            <button
              type="button"
              onClick={onPlanTrip}
              className="hero-cta-primary group inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-navbar)] bg-gold-500 px-6 py-3.5 text-sm font-semibold text-forest-950 shadow-[0_4px_24px_rgba(196,163,90,0.35)] transition-all duration-250 hover:-translate-y-0.5 hover:bg-gold-400 hover:shadow-[0_8px_32px_rgba(196,163,90,0.45)] active:translate-y-0 sm:text-base"
            >
              <span aria-hidden="true">🤖</span>
              <span>Plan My Trip</span>
              <PlanTripIcon />
            </button>

            <button
              type="button"
              onClick={onExploreMap}
              className="hero-cta-secondary group inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-navbar)] border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-250 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/18 active:translate-y-0 sm:text-base"
            >
              <span aria-hidden="true">🗺️</span>
              <span>Explore Map</span>
              <MapIcon />
            </button>

            <button
              type="button"
              onClick={onDiscoverCulture}
              className="hero-cta-secondary group inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-navbar)] border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-250 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/18 active:translate-y-0 sm:text-base"
            >
              <span aria-hidden="true">🏺</span>
              <span>Discover Culture</span>
              <CultureIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
