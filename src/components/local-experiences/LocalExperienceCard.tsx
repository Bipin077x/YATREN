import { useState } from 'react'
import type { LocalExperience } from '../../data/localExperiencesData'

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill={filled ? 'currentColor' : 'none'}
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <path
        d="M10 17.5S3.5 12.5 3.5 7.5C3.5 5.3 5.2 3.5 7.5 3.5C8.7 3.5 9.8 4.1 10 5C10.2 4.1 11.3 3.5 12.5 3.5C14.8 3.5 16.5 5.3 16.5 7.5C16.5 12.5 10 17.5 10 17.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export interface LocalExperienceCardProps {
  experience: LocalExperience
  onView?: (experience: LocalExperience) => void
  onViewMap?: (experience: LocalExperience) => void
  onHostClick?: (experience: LocalExperience) => void
}

export function LocalExperienceCard({
  experience,
  onView,
  onViewMap,
  onHostClick,
}: LocalExperienceCardProps) {
  const [saved, setSaved] = useState(false)
  const [bounce, setBounce] = useState(false)
  const [mapOpen, setMapOpen] = useState(false)

  // Use a reliable Yatren fallback image if missing or broken
  const fallbackImage = 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=800&auto=format&fit=crop';
  const imageUrl = experience.image_url && experience.image_status !== 'MISSING' ? experience.image_url : fallbackImage;

  return (
    <article
      data-local-card
      className="local-card group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#e6d8c8] bg-white shadow-[0_6px_24px_rgba(43,26,18,0.06)]"
    >
      <div className="relative h-[220px] w-full overflow-hidden bg-stone-200 shrink-0">
        <img
          src={imageUrl}
          alt={experience.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = fallbackImage;
          }}
        />
        {experience.is_recommended && (
          <span className="absolute left-3 top-3 rounded-full bg-white/92 px-2 py-1 text-[10px] font-semibold text-forest-800 shadow-sm">
            ✓ Recommended
          </span>
        )}
        <button
          type="button"
          aria-label={saved ? 'Remove from saved' : 'Save experience'}
          aria-pressed={saved}
          onClick={(event) => {
            event.stopPropagation()
            setSaved((value) => !value)
            setBounce(true)
            window.setTimeout(() => setBounce(false), 400)
          }}
          className={[
            'absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-white/92 text-earth-600 shadow-sm transition-transform hover:scale-110 hover:text-sos-500',
            bounce ? 'animate-heart-bounce' : '',
            saved ? 'text-sos-500' : '',
          ].join(' ')}
        >
          <HeartIcon filled={saved} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="text-[10px] font-bold uppercase tracking-wider text-green-700 mb-1">{experience.category}</div>
        <h3 className="text-base font-semibold text-forest-900 line-clamp-2">{experience.name}</h3>
        <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-earth-600/80">
          {experience.short_description}
        </p>

        <p className="mt-3 text-xs text-earth-600/75 flex items-center min-w-0">
          <span className="mr-1 shrink-0">📍</span>
          <span className="truncate" title={experience.location}>{experience.location}</span> 
          <span className="text-[#d4c4b0] mx-1.5 shrink-0">|</span> <span className="shrink-0">⏱ {experience.duration}</span> 
          <span className="text-[#d4c4b0] mx-1.5 shrink-0">|</span> <span className="shrink-0">⭐ {experience.review_count > 0 ? experience.rating.toFixed(1) : 'New'}</span>
        </p>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm font-semibold text-forest-900">
            ₹{experience.price.toLocaleString('en-IN')}{' '}
            <span className="font-medium text-earth-600/70">/ {(experience.price_type || '').toLowerCase() === 'per person' ? 'person' : 'group'}</span>
          </p>
          <div className="relative">
            <button
              type="button"
              className="text-xs font-medium text-forest-700 hover:text-forest-900"
              onClick={() => {
                setMapOpen((open) => !open)
                onViewMap?.(experience)
              }}
            >
              📍 Map
            </button>
            {mapOpen && (
              <div className="absolute bottom-7 right-0 z-10 w-[168px] overflow-hidden rounded-xl border border-beige-200 bg-white shadow-[0_8px_24px_rgba(26,61,43,0.12)]">
                <div className="relative h-20 bg-[#d7e4d4]">
                  <div className="absolute inset-0 opacity-40" style={{
                    backgroundImage:
                      'linear-gradient(#245c3a22 1px, transparent 1px), linear-gradient(90deg, #245c3a22 1px, transparent 1px)',
                    backgroundSize: '12px 12px',
                  }} />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-lg">
                    📍
                  </span>
                </div>
                <p className="px-2.5 py-2 text-[11px] font-medium text-forest-900">
                  {experience.location}
                </p>
              </div>
            )}
          </div>
        </div>

        {experience.host_name && (
          <button
            type="button"
            onClick={() => onHostClick?.(experience)}
            className="mt-3 flex items-center gap-2.5 rounded-xl border border-transparent p-1.5 text-left transition-colors hover:border-[#e6d8c8] hover:bg-[#f7f1ea]"
          >
            <div className="h-9 w-9 rounded-full bg-stone-200 flex items-center justify-center text-stone-500 font-bold uppercase ring-2 ring-gold-400/35">
              {experience.host_name.charAt(0)}
            </div>
            <span className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.12em] text-earth-600/60">
                Hosted by
              </span>
              <span className="block truncate text-sm font-semibold text-forest-900">
                {experience.host_name}
              </span>
              <span className="block text-[10px] text-earth-600/75 truncate">
                {experience.host_type}
              </span>
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onView?.(experience)}
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#9a5a3a] transition-all duration-200 group-hover:gap-2.5"
        >
          Explore Experience
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  )
}
