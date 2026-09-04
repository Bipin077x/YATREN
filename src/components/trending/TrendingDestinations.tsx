import { useCallback, useEffect, useRef, useState } from 'react'
import { getValidImageUrl } from '../../lib/imageUtils'
import { DestinationCard } from './DestinationCard'
import { TRENDING_DESTINATIONS, type TrendingDestination } from './destinationsConfig'

export interface TrendingDestinationsProps {
  onViewAll?: () => void
  onExplore?: (destination: TrendingDestination) => void
  onFavoriteToggle?: (destination: TrendingDestination, isFavorited: boolean) => void
}

function ChevronLeft({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M12.5 15L7.5 10L12.5 5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronRight({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M7.5 15L12.5 10L7.5 5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function TrendingDestinations({
  onViewAll,
  onExplore,
  onFavoriteToggle,
}: TrendingDestinationsProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [destinations, setDestinations] = useState<TrendingDestination[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  useEffect(() => {
    async function fetchTrending() {
      try {
        setIsLoading(true)
        setErrorMsg(null)
        const { supabase } = await import('../../lib/supabase');
        const { data, error } = await supabase.from('Yatren').select('*').limit(10);
        if (error) throw error;
        
        if (data && data.length > 0) {
          // Map Yatren data to TrendingDestination format
          const mapped = data.map((item: any) => ({
            id: item.id,
            name: item.name || 'Unknown',
            location: item.location || item.district || 'Jharkhand',
            district: item.district || 'Jharkhand',
            rating: item.rating ? parseFloat(item.rating) : 4.5,
            ecoScore: item.eco ? parseInt(item.eco) : 80,
            image: getValidImageUrl(item),
            imageAlt: item.name || 'Destination'
          }));
          setDestinations(mapped);
        } else {
          setDestinations([]);
        }
      } catch (err: any) {
        console.error('Error fetching from Supabase', err);
        setErrorMsg(err.message || 'Failed to load trending destinations.');
      } finally {
        setIsLoading(false);
      }
    }
    fetchTrending();
  }, []);

  const updateScrollState = useCallback(() => {
    const container = scrollRef.current
    if (!container) return

    const { scrollLeft, scrollWidth, clientWidth } = container
    setCanScrollLeft(scrollLeft > 4)
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4)
  }, [])

  useEffect(() => {
    const container = scrollRef.current
    if (!container) return

    updateScrollState()
    container.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)

    return () => {
      container.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [updateScrollState])

  const scrollByAmount = (direction: 'left' | 'right') => {
    const container = scrollRef.current
    if (!container) return

    const card = container.querySelector<HTMLElement>('[data-carousel-card]')
    const gap = 20
    const cardWidth = card?.offsetWidth ?? container.clientWidth * 0.75
    const amount = direction === 'left' ? -(cardWidth + gap) : cardWidth + gap

    container.scrollBy({ left: amount, behavior: 'smooth' })
  }

  return (
    <section
      aria-labelledby="trending-destinations-heading"
      className="bg-beige-50 py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="trending-destinations-heading"
              className="text-2xl font-bold tracking-tight text-forest-900 sm:text-3xl"
            >
              Trending Destinations
            </h2>
            <p className="mt-2 max-w-lg text-base text-earth-600/80">
              Discover the places travelers are exploring right now.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="group inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-medium text-forest-700/70 transition-colors duration-200 hover:text-forest-800 sm:self-auto"
          >
            <span>View All</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </button>
        </div>

        {/* Carousel */}
        <div className="relative mt-8 sm:mt-10">
          {/* Left arrow */}
          <button
            type="button"
            aria-label="Scroll destinations left"
            disabled={!canScrollLeft}
            onClick={() => scrollByAmount('left')}
            className={[
              'absolute -left-3 top-[38%] z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-beige-200 bg-white text-forest-800 shadow-[0_4px_16px_rgba(26,61,43,0.1)] transition-all duration-200 hover:border-beige-200 hover:shadow-[0_6px_24px_rgba(26,61,43,0.14)] disabled:pointer-events-none disabled:opacity-0 lg:flex xl:-left-5',
            ].join(' ')}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Right arrow */}
          <button
            type="button"
            aria-label="Scroll destinations right"
            disabled={!canScrollRight}
            onClick={() => scrollByAmount('right')}
            className={[
              'absolute -right-3 top-[38%] z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-beige-200 bg-white text-forest-800 shadow-[0_4px_16px_rgba(26,61,43,0.1)] transition-all duration-200 hover:border-beige-200 hover:shadow-[0_6px_24px_rgba(26,61,43,0.14)] disabled:pointer-events-none disabled:opacity-0 lg:flex xl:-right-5',
            ].join(' ')}
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Scroll track */}
          <div
            ref={scrollRef}
            className="trending-carousel -mx-4 flex gap-5 overflow-x-auto scroll-smooth px-4 pb-2 pt-1 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {isLoading && (
              <div className="w-full text-center py-12 flex flex-col items-center justify-center space-y-4">
                <div className="w-8 h-8 border-4 border-forest-200 border-t-forest-600 rounded-full animate-spin"></div>
                <p className="text-earth-600 font-medium">Fetching trending destinations...</p>
              </div>
            )}
            
            {errorMsg && !isLoading && (
              <div className="w-full text-center py-12 px-4 bg-red-50 rounded-2xl border border-red-200">
                <div className="text-red-500 text-3xl mb-2">⚠️</div>
                <h3 className="text-red-800 font-bold mb-1">Failed to Load Data</h3>
                <p className="text-red-600 text-sm max-w-md mx-auto">{errorMsg}</p>
              </div>
            )}

            {!isLoading && !errorMsg && destinations.map((destination) => (
              <div
                key={destination.id}
                data-carousel-card
                className="w-[78vw] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2.2)] md:w-[calc((100%-2.5rem)/2.8)] lg:w-[calc((100%-3.75rem)/3.2)] xl:w-[calc((100%-5rem)/4)]"
              >
                <DestinationCard
                  destination={destination}
                  onExplore={onExplore}
                  onFavoriteToggle={onFavoriteToggle}
                />
              </div>
            ))}
            {!isLoading && !errorMsg && destinations.length === 0 && (
              <div className="text-earth-500 text-sm py-4 w-full text-center">No trending destinations available at the moment.</div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
