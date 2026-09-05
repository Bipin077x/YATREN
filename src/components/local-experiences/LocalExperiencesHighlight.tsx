import { useMemo, useRef, useState } from 'react'
import { LocalExperienceCard } from './LocalExperienceCard'
import {
  EXPERIENCE_CATEGORIES,
  FEATURED_LOCAL_EXPERIENCE,
  LOCAL_EXPERIENCES,
  type LocalExperience,
  type LocalExperienceCategory,
} from './experiencesConfig'

export interface LocalExperiencesHighlightProps {
  onViewExperience?: (experience: LocalExperience) => void
  onViewMap?: (experience: LocalExperience) => void
  onHostClick?: (experience: LocalExperience) => void
  onExploreAll?: () => void
  onBecomeHost?: () => void
}

export function LocalExperiencesHighlight({
  onViewExperience,
  onViewMap,
  onHostClick,
  onExploreAll,
  onBecomeHost,
}: LocalExperiencesHighlightProps) {
  const [category, setCategory] = useState<LocalExperienceCategory>('all')
  const [featuredSaved, setFeaturedSaved] = useState(false)
  const carouselRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(
    () =>
      category === 'all'
        ? LOCAL_EXPERIENCES
        : LOCAL_EXPERIENCES.filter((item) => item.category === category),
    [category],
  )

  const scrollCarousel = (direction: 'left' | 'right') => {
    const node = carouselRef.current
    if (!node) return
    const card = node.querySelector<HTMLElement>('[data-local-card]')
    const amount = (card?.offsetWidth ?? 280) + 20
    node.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' })
  }

  const featured = FEATURED_LOCAL_EXPERIENCE

  const cardExperiences = filtered.map((experience) => ({
    id: experience.id,
    slug: experience.id,
    name: experience.title,
    short_description: experience.description,
    full_description: experience.description,
    category: experience.category,
    subcategory: experience.category,
    district: experience.location,
    location: experience.location,
    village: experience.location,
    state: 'Jharkhand',
    latitude: experience.lat,
    longitude: experience.lng,
    duration: experience.duration,
    duration_minutes: 0,
    price: experience.price,
    currency: 'INR',
    price_type: 'Per Person',
    max_group_size: 10,
    min_group_size: 1,
    age_min: 0,
    difficulty: 'Easy',
    best_time_to_visit: 'Year-round',
    availability: 'Available',
    booking_required: false,
    instant_booking: false,
    host_name: experience.host?.name ?? '',
    host_type: experience.host?.role ?? '',
    host_description: '',
    languages: 'Hindi, English',
    what_you_will_do: experience.description,
    what_is_included: '',
    what_to_bring: '',
    meeting_point: experience.location,
    image_url: experience.image,
    image_source: 'Config',
    image_status: 'AVAILABLE',
    is_featured: false,
    is_recommended: experience.communityVerified,
    rating: experience.rating,
    review_count: 0,
    sustainability_score: 0,
    community_benefit: '',
    safety_level: 'Low',
    contact_available: false,
    is_published: true,
    created_at: '',
    updated_at: '',
  }))

  return (
    <section
      aria-labelledby="local-experiences-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#f7f1ea] to-transparent"
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute right-6 top-16 h-16 w-16 text-[#9a5a3a]/15"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="10" stroke="currentColor" />
        <path d="M32 8V18M32 46V56M8 32H18M46 32H56" stroke="currentColor" strokeLinecap="round" />
        <circle cx="32" cy="32" r="3" fill="currentColor" />
      </svg>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9a5a3a]">
            🏘️ Local • Authentic • Community-Led
          </p>
          <h2
            id="local-experiences-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-forest-900 sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
          >
            Experience Jharkhand Like a Local
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-earth-600/85 sm:text-lg">
            Meet local people, learn traditional skills, taste regional food, explore
            villages, and discover experiences you won't find in a typical tourist guide.
          </p>
        </div>

        {/* Featured experience */}
        <article className="local-card mt-10 overflow-hidden rounded-[24px] border border-[#e6d8c8] bg-[#faf7f2] shadow-[0_10px_36px_rgba(43,26,18,0.07)] sm:mt-12 lg:grid lg:grid-cols-12">
          <div className="relative min-h-[240px] overflow-hidden lg:col-span-6 lg:min-h-[360px]">
            <img
              src={featured.image}
              alt={featured.imageAlt}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <span className="absolute left-4 top-4 rounded-full bg-white/93 px-2.5 py-1 text-[11px] font-semibold text-forest-800 shadow-sm">
              ✓ Community Verified
            </span>
          </div>
          <div className="flex flex-col justify-center p-5 sm:p-7 lg:col-span-6 lg:p-9">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9a5a3a]">
              Community stay
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-forest-900 sm:text-3xl">
              {featured.title}
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-earth-600/85 sm:text-base">
              {featured.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-sm text-earth-700">
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[#e6d8c8]">
                📍 {featured.location}
              </span>
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[#e6d8c8]">
                ⏱️ {featured.duration}
              </span>
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[#e6d8c8]">
                ⭐ {featured.rating}
              </span>
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[#e6d8c8]">
                👥 {featured.groupSize}
              </span>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onViewExperience?.(featured)}
                className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-forest-700"
              >
                View Experience →
              </button>
              <button
                type="button"
                onClick={() => setFeaturedSaved((value) => !value)}
                className="inline-flex items-center gap-2 rounded-full border border-[#e6d8c8] bg-white px-4 py-2.5 text-sm font-medium text-earth-700 hover:bg-[#f7f1ea]"
              >
                {featuredSaved ? '♥ Saved' : '♡ Save'}
              </button>
              <button
                type="button"
                onClick={() => onViewMap?.(featured)}
                className="text-sm font-medium text-forest-700 hover:text-forest-900"
              >
                📍 View on Map
              </button>
            </div>
          </div>
        </article>

        {/* Categories */}
        <div className="mt-10 flex gap-2 overflow-x-auto pb-1 sm:mt-12">
          {EXPERIENCE_CATEGORIES.map((item) => {
            const active = category === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                className={[
                  'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200',
                  active
                    ? 'bg-forest-800 text-white shadow-sm'
                    : 'bg-[#f7f1ea] text-earth-700 hover:bg-[#efe4d6]',
                ].join(' ')}
              >
                {item.emoji ? `${item.emoji} ${item.label}` : item.label}
              </button>
            )
          })}
        </div>

        {/* Carousel */}
        <div className="relative mt-6">
          <button
            type="button"
            aria-label="Previous experiences"
            onClick={() => scrollCarousel('left')}
            className="absolute -left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e6d8c8] bg-white shadow-sm lg:flex"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next experiences"
            onClick={() => scrollCarousel('right')}
            className="absolute -right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e6d8c8] bg-white shadow-sm lg:flex"
          >
            →
          </button>
          <div
            ref={carouselRef}
            className="local-carousel -mx-4 flex gap-5 overflow-x-auto px-4 pb-2 sm:-mx-0 sm:px-0"
          >
            {cardExperiences.map((experience) => (
              <LocalExperienceCard
                key={experience.id}
                experience={experience}
                onView={() => onViewExperience?.(filtered.find((item) => item.id === experience.id)!)}
                onViewMap={() => onViewMap?.(filtered.find((item) => item.id === experience.id)!)}
                onHostClick={() => onHostClick?.(filtered.find((item) => item.id === experience.id)!)}
              />
            ))}
            {filtered.length === 0 && (
              <p className="py-10 text-sm text-earth-600/80">
                No experiences in this category yet. Try another filter.
              </p>
            )}
          </div>
        </div>

        {/* Trust panel */}
        <div className="mt-12 rounded-[24px] border border-[#e6d8c8] bg-[#faf7f2] p-5 sm:p-7">
          <h3 className="text-lg font-semibold text-forest-900">Travel With Confidence</h3>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-forest-900">✓ Community Verified</p>
              <p className="mt-1 text-sm text-earth-600/80">Authentic local experiences.</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-forest-900">🛡️ Safety Checked</p>
              <p className="mt-1 text-sm text-earth-600/80">
                Basic experience safety information.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-forest-900">💬 Real Reviews</p>
              <p className="mt-1 text-sm text-earth-600/80">
                Reviews from previous travelers.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={onBecomeHost}
            className="text-sm font-medium text-earth-600/80 hover:text-forest-800"
          >
            Become a Local Host
          </button>
          <button
            type="button"
            onClick={onExploreAll}
            className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(26,61,43,0.2)] transition-all hover:-translate-y-0.5 hover:bg-forest-700"
          >
            Explore All Local Experiences
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}
