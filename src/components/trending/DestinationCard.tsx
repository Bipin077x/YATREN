import { useState } from 'react'
import { EcoScoreBadge } from './EcoScoreBadge'
import type { TrendingDestination } from './destinationsConfig'

export interface DestinationCardProps {
  destination: TrendingDestination
  onExplore?: (destination: TrendingDestination) => void
  onFavoriteToggle?: (destination: TrendingDestination, isFavorited: boolean) => void
}

function StarIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 1.2L9.8 5.8L14.6 6.1L10.9 9.2L12.1 14L8 11.4L3.9 14L5.1 9.2L1.4 6.1L6.2 5.8L8 1.2Z" />
    </svg>
  )
}

function HeartIcon({ filled, className = '' }: { filled?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill={filled ? 'currentColor' : 'none'}
      className={className}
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

export function DestinationCard({
  destination,
  onExplore,
  onFavoriteToggle,
}: DestinationCardProps) {
  const [isFavorited, setIsFavorited] = useState(false)
  const [heartBounce, setHeartBounce] = useState(false)

  const handleFavorite = (event: React.MouseEvent) => {
    event.stopPropagation()
    event.preventDefault()
    const next = !isFavorited
    setIsFavorited(next)
    setHeartBounce(true)
    window.setTimeout(() => setHeartBounce(false), 400)
    onFavoriteToggle?.(destination, next)
  }

  return (
    <article className="group destination-card flex h-full flex-col overflow-hidden rounded-[20px] border border-beige-200/80 bg-white shadow-[0_4px_24px_rgba(26,61,43,0.06)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-beige-200 hover:shadow-[0_16px_48px_rgba(26,61,43,0.12)]">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={destination.image}
          alt={destination.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1546743153-f726cb3dbce7?q=80&w=800&auto=format&fit=crop' }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/25 via-transparent to-transparent opacity-60" />

        <button
          type="button"
          aria-label={isFavorited ? `Remove ${destination.name} from favorites` : `Save ${destination.name}`}
          aria-pressed={isFavorited}
          onClick={handleFavorite}
          className={[
            'absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/90 text-earth-600 shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-white hover:text-sos-500',
            heartBounce ? 'animate-heart-bounce' : '',
            isFavorited ? 'text-sos-500' : '',
          ].join(' ')}
        >
          <HeartIcon filled={isFavorited} className="h-[18px] w-[18px]" />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-lg font-semibold tracking-tight text-forest-900 transition-colors duration-200 group-hover:text-forest-700 sm:text-xl">
          {destination.name}
        </h3>

        <p className="mt-1.5 flex items-center gap-1 text-sm text-earth-600/80">
          <span aria-hidden="true">📍</span>
          <span>{destination.location}</span>
        </p>

        <div className="mt-4 flex items-end justify-between gap-3">
          <EcoScoreBadge score={destination.ecoScore} className="min-w-0 flex-1" />

          <div className="flex shrink-0 items-center gap-1 rounded-lg bg-beige-50 px-2 py-1 text-sm font-semibold text-forest-900">
            <StarIcon className="h-3.5 w-3.5 text-gold-500" />
            <span>{destination.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Footer action */}
        <button
          type="button"
          onClick={() => onExplore?.(destination)}
          className="destination-explore-link mt-4 flex items-center gap-1.5 self-start text-sm font-medium text-earth-600/60 transition-all duration-200 group-hover:text-forest-700 group-hover:gap-2.5"
        >
          <span>Explore Destination</span>
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
            →
          </span>
        </button>
      </div>
    </article>
  )
}
