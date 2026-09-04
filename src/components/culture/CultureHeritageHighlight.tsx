import { useRef } from 'react'
import { CultureDivider, CultureMotifs } from './CultureDecor'
import {
  CULTURAL_EXPERIENCES,
  CULTURE_CATEGORIES,
  FEATURED_HERITAGE,
  type CulturalExperience,
  type CultureCategory,
} from './cultureConfig'

export interface CultureHeritageHighlightProps {
  onExploreHeritage?: () => void
  onExploreCategory?: (category: CultureCategory) => void
  onExploreExperience?: (experience: CulturalExperience) => void
  onMeetCommunities?: () => void
  onAddToItinerary?: (experience: CulturalExperience) => void
}

function StarIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 1.2L9.8 5.8L14.6 6.1L10.9 9.2L12.1 14L8 11.4L3.9 14L5.1 9.2L1.4 6.1L6.2 5.8L8 1.2Z" />
    </svg>
  )
}

export function CultureHeritageHighlight({
  onExploreHeritage,
  onExploreCategory,
  onExploreExperience,
  onMeetCommunities,
}: CultureHeritageHighlightProps) {
  const carouselRef = useRef<HTMLDivElement>(null)

  const scrollCarousel = (direction: 'left' | 'right') => {
    const node = carouselRef.current
    if (!node) return
    const card = node.querySelector<HTMLElement>('[data-culture-card]')
    const amount = (card?.offsetWidth ?? 260) + 16
    node.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' })
  }

  return (
    <section
      aria-labelledby="culture-heritage-heading"
      className="relative overflow-hidden bg-[#f7f1ea] py-16 sm:py-20 lg:py-24"
    >
      <CultureMotifs />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9a5a3a]">
            🏺 Culture • Heritage • Tradition
          </p>
          <h2
            id="culture-heritage-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-forest-900 sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
          >
            Discover the Living Culture of Jharkhand
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-earth-600/85 sm:text-lg">
            Explore ancient traditions, tribal art, festivals, heritage sites, music,
            crafts, and stories passed from generation to generation.
          </p>
          <CultureDivider />
        </div>

        {/* Editorial layout */}
        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 lg:grid-cols-12 lg:gap-5">
          <button
            type="button"
            onClick={onExploreHeritage}
            className="culture-card group relative min-h-[340px] overflow-hidden rounded-[24px] text-left sm:min-h-[400px] lg:col-span-7 lg:min-h-[560px]"
          >
            <img
              src={FEATURED_HERITAGE.image}
              alt={FEATURED_HERITAGE.imageAlt}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2b1a12]/90 via-[#2b1a12]/35 to-transparent transition-colors duration-400 group-hover:from-[#2b1a12]/95 group-hover:via-[#2b1a12]/45" />
            <div className="relative mt-auto flex h-full flex-col justify-end p-6 sm:p-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e2b48a]">
                Featured Heritage
              </span>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {FEATURED_HERITAGE.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
                {FEATURED_HERITAGE.description}
              </p>
              <span className="culture-cta mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/85 transition-all duration-300 group-hover:gap-3 group-hover:text-white">
                Explore Heritage
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </button>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-2 lg:gap-5">
            {CULTURE_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onExploreCategory?.(category)}
                className="culture-card group relative min-h-[180px] overflow-hidden rounded-[20px] text-left sm:min-h-[200px] lg:min-h-[270px]"
              >
                <img
                  src={category.image}
                  alt={category.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2b1a12]/90 via-[#2b1a12]/40 to-transparent transition-colors duration-300 group-hover:from-[#2b1a12]/95" />
                <div className="relative flex h-full flex-col justify-end p-4 sm:p-5">
                  <h3 className="text-base font-semibold text-white sm:text-lg">
                    <span aria-hidden="true">{category.emoji} </span>
                    {category.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                    {category.description}
                  </p>
                  <span className="culture-cta mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 transition-all duration-300 group-hover:gap-2.5 group-hover:text-white sm:text-sm">
                    {category.cta}
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Experiences carousel */}
        <div className="mt-12 sm:mt-14">
          <div className="flex items-end justify-between gap-4">
            <h3 className="text-lg font-semibold text-forest-900 sm:text-xl">
              Featured Cultural Experiences
            </h3>
            <div className="hidden gap-2 sm:flex">
              <button
                type="button"
                aria-label="Previous experiences"
                onClick={() => scrollCarousel('left')}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6d8c8] bg-white text-earth-700 hover:bg-[#f3eadf]"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next experiences"
                onClick={() => scrollCarousel('right')}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6d8c8] bg-white text-earth-700 hover:bg-[#f3eadf]"
              >
                →
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="culture-carousel mt-5 -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:-mx-0 sm:px-0"
          >
            {CULTURAL_EXPERIENCES.map((experience) => (
              <button
                key={experience.id}
                type="button"
                data-culture-card
                onClick={() => onExploreExperience?.(experience)}
                className="culture-card group w-[78vw] shrink-0 overflow-hidden rounded-[20px] border border-[#e6d8c8] bg-white text-left shadow-[0_6px_24px_rgba(43,26,18,0.06)] sm:w-[260px]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={experience.image}
                    alt={experience.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {experience.communityVerified && (
                    <span className="absolute left-3 top-3 rounded-full bg-white/92 px-2 py-1 text-[10px] font-semibold text-forest-800 shadow-sm">
                      ✓ Community Verified
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-semibold text-forest-900 sm:text-base">
                    {experience.name}
                  </h4>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-xs text-earth-600/80">{experience.category}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest-900">
                      <StarIcon className="h-3 w-3 text-gold-500" />
                      {experience.rating.toFixed(1)}
                    </span>
                  </div>
                  <span className="culture-cta mt-3 inline-flex items-center gap-1 text-xs font-medium text-earth-600/70 transition-all duration-300 group-hover:gap-2 group-hover:text-[#9a5a3a]">
                    View experience
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={onMeetCommunities}
            className="text-sm font-medium text-earth-600/80 transition-colors hover:text-forest-800"
          >
            Meet Local Communities
          </button>
          <button
            type="button"
            onClick={onExploreHeritage}
            className="inline-flex items-center gap-2 rounded-full bg-[#9a5a3a] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(154,90,58,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#864c31]"
          >
            <span aria-hidden="true">🏺</span>
            Explore All Culture & Heritage
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}
