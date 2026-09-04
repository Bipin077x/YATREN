import { useMemo, useRef, useState } from 'react'
import { ProductCard } from './ProductCard'
import { MarketplaceHeaderPattern, MarketplaceMotifs } from './MarketplaceDecor'
import {
  ARTISAN_STORY,
  FEATURED_MARKETPLACE,
  MARKETPLACE_PRODUCTS,
  PRODUCT_CATEGORIES,
  type MarketplaceProduct,
  type ProductCategory,
} from './marketplaceConfig'

export interface MarketplaceHighlightProps {
  onExploreMarketplace?: () => void
  onMeetArtisans?: () => void
  onSelectCategory?: (category: ProductCategory) => void
  onViewProduct?: (product: MarketplaceProduct) => void
  onQuickView?: (product: MarketplaceProduct) => void
  onArtisanClick?: (product: MarketplaceProduct) => void
  onViewOnMap?: (product: MarketplaceProduct) => void
  onPlanVisit?: (product: MarketplaceProduct) => void
  onFavoriteToggle?: (product: MarketplaceProduct, saved: boolean) => void
  onDiscoverStories?: () => void
  onExploreAll?: () => void
  onBecomeSeller?: () => void
}

export function MarketplaceHighlight({
  onExploreMarketplace,
  onMeetArtisans,
  onSelectCategory,
  onViewProduct,
  onQuickView,
  onArtisanClick,
  onViewOnMap,
  onPlanVisit,
  onFavoriteToggle,
  onDiscoverStories,
  onExploreAll,
  onBecomeSeller,
}: MarketplaceHighlightProps) {
  const [category, setCategory] = useState<ProductCategory>('all')
  const [bannerError, setBannerError] = useState(false)
  const [storyError, setStoryError] = useState(false)
  const carouselRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(
    () =>
      category === 'all'
        ? MARKETPLACE_PRODUCTS
        : MARKETPLACE_PRODUCTS.filter((item) => item.category === category),
    [category],
  )

  const selectCategory = (next: ProductCategory) => {
    setCategory(next)
    onSelectCategory?.(next)
  }

  const scrollCarousel = (direction: 'left' | 'right') => {
    const node = carouselRef.current
    if (!node) return
    const card = node.querySelector<HTMLElement>('[data-marketplace-card]')
    const amount = (card?.offsetWidth ?? 280) + 20
    node.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' })
  }

  return (
    <section
      aria-labelledby="marketplace-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#f7f1ea] to-transparent"
        aria-hidden="true"
      />
      <MarketplaceMotifs />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9a5a3a]">
            🛍️ Local Marketplace
          </p>
          <h2
            id="marketplace-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-forest-900 sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
          >
            Take a Piece of Jharkhand Home
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-earth-600/85 sm:text-lg">
            Discover authentic handicrafts, tribal art, handmade products, textiles, and
            locally crafted souvenirs while supporting local artisans.
          </p>
          <MarketplaceHeaderPattern />
        </div>

        {/* Featured editorial banner */}
        <article className="relative mt-10 overflow-hidden rounded-[24px] border border-[#e6d8c8] shadow-[0_10px_36px_rgba(43,26,18,0.10)] sm:mt-12">
          <div className="relative min-h-[360px] w-full sm:min-h-[420px] lg:min-h-[460px]">
            {bannerError ? (
              <div className="absolute inset-0 bg-gradient-to-br from-forest-800 to-earth-800" />
            ) : (
              <img
                src={FEATURED_MARKETPLACE.image}
                alt={FEATURED_MARKETPLACE.imageAlt}
                onError={() => setBannerError(true)}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <div
              className="absolute inset-0 bg-gradient-to-r from-forest-950/85 via-forest-950/55 to-forest-950/10"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-forest-950/70 to-transparent"
              aria-hidden="true"
            />

            <div className="relative flex h-full min-h-[360px] flex-col justify-end p-6 sm:min-h-[420px] sm:p-9 lg:min-h-[460px] lg:p-12">
              <div className="max-w-xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                  {FEATURED_MARKETPLACE.eyebrow}
                </p>
                <h3 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-beige-50 sm:text-4xl lg:text-[2.6rem]">
                  {FEATURED_MARKETPLACE.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-beige-100/90 sm:text-base">
                  {FEATURED_MARKETPLACE.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <button
                    type="button"
                    onClick={onExploreMarketplace}
                    className="group inline-flex items-center gap-2 rounded-full bg-beige-50 px-6 py-3 text-sm font-semibold text-forest-900 shadow-[0_10px_28px_rgba(10,31,20,0.35)] transition-all hover:-translate-y-0.5 hover:bg-white"
                  >
                    Explore Marketplace
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={onMeetArtisans}
                    className="text-sm font-semibold text-beige-50 underline-offset-4 transition-colors hover:text-gold-400 hover:underline"
                  >
                    Meet the Artisans
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Category navigation */}
        <div className="mt-10 flex gap-2 overflow-x-auto pb-1 sm:mt-12" role="tablist" aria-label="Product categories">
          {PRODUCT_CATEGORIES.map((item) => {
            const active = category === item.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectCategory(item.id)}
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

        {/* Product carousel */}
        <div className="relative mt-6">
          <button
            type="button"
            aria-label="Previous products"
            onClick={() => scrollCarousel('left')}
            className="absolute -left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e6d8c8] bg-white shadow-sm transition-colors hover:bg-[#f7f1ea] lg:flex"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next products"
            onClick={() => scrollCarousel('right')}
            className="absolute -right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e6d8c8] bg-white shadow-sm transition-colors hover:bg-[#f7f1ea] lg:flex"
          >
            →
          </button>
          <div
            ref={carouselRef}
            className="marketplace-carousel -mx-4 flex gap-5 overflow-x-auto px-4 pb-2 sm:-mx-0 sm:px-0"
          >
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onView={onViewProduct}
                onQuickView={onQuickView}
                onArtisanClick={onArtisanClick}
                onViewOnMap={onViewOnMap}
                onPlanVisit={onPlanVisit}
                onFavoriteToggle={onFavoriteToggle}
              />
            ))}
            {filtered.length === 0 && (
              <p className="py-10 text-sm text-earth-600/80">
                No products in this category yet. Try another filter.
              </p>
            )}
          </div>
        </div>

        {/* Story behind the product */}
        <article className="mt-12 overflow-hidden rounded-[24px] border border-[#e6d8c8] bg-[#faf7f2] sm:mt-14 lg:grid lg:grid-cols-12">
          <div className="relative min-h-[220px] overflow-hidden lg:col-span-5 lg:min-h-[300px]">
            {storyError ? (
              <div className="absolute inset-0 bg-gradient-to-br from-earth-700 to-forest-800" />
            ) : (
              <img
                src={ARTISAN_STORY.image}
                alt={ARTISAN_STORY.imageAlt}
                onError={() => setStoryError(true)}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            )}
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9a5a3a]">
              Artisan Stories
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-forest-900 sm:text-3xl">
              {ARTISAN_STORY.title}
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-earth-600/85 sm:text-base">
              {ARTISAN_STORY.description}
            </p>
            {/* The thread that ties the marketplace together */}
            <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.14em] text-earth-600/60">
              Product <span className="text-[#c4a35a]">·</span> Maker{' '}
              <span className="text-[#c4a35a]">·</span> Community{' '}
              <span className="text-[#c4a35a]">·</span> Place{' '}
              <span className="text-[#c4a35a]">·</span> Story
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={onDiscoverStories}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#9a5a3a] transition-all hover:text-[#824631]"
              >
                Discover Artisan Stories
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </div>
        </article>

        {/* Responsible shopping */}
        <div className="mt-12 rounded-[24px] border border-[#e6d8c8] bg-[#faf7f2] p-6 sm:p-8">
          <div className="flex flex-col gap-1.5 sm:max-w-2xl">
            <h3 className="text-lg font-semibold text-forest-900">
              Shop Local. Support Communities.
            </h3>
            <p className="text-sm leading-relaxed text-earth-600/85">
              Every purchase connects you directly with the maker. Buying from local artisans
              can help sustain traditional techniques and support community-based tourism across
              Jharkhand.
            </p>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-forest-900">🤝 Directly from makers</p>
              <p className="mt-1 text-sm text-earth-600/80">
                Products come from local artisans and community groups.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-forest-900">🧵 Keeps crafts alive</p>
              <p className="mt-1 text-sm text-earth-600/80">
                Continued demand helps preserve traditional skills and techniques.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-forest-900">🌱 Community-based tourism</p>
              <p className="mt-1 text-sm text-earth-600/80">
                Links travel with local livelihoods and cultural exchange.
              </p>
            </div>
          </div>
        </div>

        {/* Section CTAs */}
        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={onBecomeSeller}
            className="text-sm font-medium text-earth-600/80 transition-colors hover:text-forest-800"
          >
            Become a Seller
          </button>
          <button
            type="button"
            onClick={onExploreAll}
            className="group inline-flex items-center gap-2 rounded-full bg-forest-800 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(26,61,43,0.2)] transition-all hover:-translate-y-0.5 hover:bg-forest-700"
          >
            Explore All Products
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
