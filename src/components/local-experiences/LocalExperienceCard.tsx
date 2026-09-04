import { useState } from 'react'
import type { LocalExperience } from './experiencesConfig'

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

  return (
    <article
      data-local-card
      className="local-card group flex h-full w-[82vw] shrink-0 flex-col overflow-hidden rounded-[20px] border border-[#e6d8c8] bg-white shadow-[0_6px_24px_rgba(43,26,18,0.06)] sm:w-[280px] lg:w-[calc((100%-3.75rem)/3.15)] xl:w-[calc((100%-5rem)/4)]"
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
        <h3 className="text-base font-semibold text-forest-900">{experience.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-earth-600/80">
          {experience.description}
        </p>

        <p className="mt-3 text-xs text-earth-600/75">
          📍 {experience.location} <span className="text-[#d4c4b0]">|</span> ⏱{' '}
          {experience.duration} <span className="text-[#d4c4b0]">|</span> ⭐{' '}
          {experience.rating.toFixed(1)}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <p className="text-sm font-semibold text-forest-900">
            ₹{experience.price.toLocaleString('en-IN')}{' '}
            <span className="font-medium text-earth-600/70">/ person</span>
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
              📍 View on Map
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
                  {experience.mapLabel}
                </p>
              </div>
            )}
          </div>
        </div>

        {experience.host && (
          <button
            type="button"
            onClick={() => onHostClick?.(experience)}
            className="mt-3 flex items-center gap-2.5 rounded-xl border border-transparent p-1.5 text-left transition-colors hover:border-[#e6d8c8] hover:bg-[#f7f1ea]"
          >
            <img
              src={experience.host.photo}
              alt=""
              className="h-9 w-9 rounded-full object-cover ring-2 ring-gold-400/35"
            />
            <span className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.12em] text-earth-600/60">
                Hosted by
              </span>
              <span className="block truncate text-sm font-semibold text-forest-900">
                {experience.host.name}
              </span>
              <span className="block text-xs text-earth-600/75">
                {experience.host.role} · ⭐ {experience.host.rating} ·{' '}
                {experience.host.experiencesHosted} hosted
              </span>
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onView?.(experience)}
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#9a5a3a] transition-all duration-200 group-hover:gap-2.5"
        >
          View Experience
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  )
}
