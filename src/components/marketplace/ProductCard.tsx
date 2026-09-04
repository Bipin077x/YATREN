import { useState } from 'react'
import {
  PRODUCT_CATEGORIES,
  type MarketplaceProduct,
} from './marketplaceConfig'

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

function categoryMeta(id: MarketplaceProduct['category']) {
  const match = PRODUCT_CATEGORIES.find((item) => item.id === id)
  return match ? { label: match.label, emoji: match.emoji } : { label: id, emoji: undefined }
}

export interface ProductCardProps {
  product: MarketplaceProduct
  onView?: (product: MarketplaceProduct) => void
  onQuickView?: (product: MarketplaceProduct) => void
  onArtisanClick?: (product: MarketplaceProduct) => void
  onViewOnMap?: (product: MarketplaceProduct) => void
  onPlanVisit?: (product: MarketplaceProduct) => void
  onFavoriteToggle?: (product: MarketplaceProduct, saved: boolean) => void
}

export function ProductCard({
  product,
  onView,
  onQuickView,
  onArtisanClick,
  onViewOnMap,
  onPlanVisit,
  onFavoriteToggle,
}: ProductCardProps) {
  const [saved, setSaved] = useState(false)
  const [bounce, setBounce] = useState(false)
  const [mapOpen, setMapOpen] = useState(false)
  const [imgError, setImgError] = useState(false)

  const category = categoryMeta(product.category)

  return (
    <article
      data-marketplace-card
      className="marketplace-card group flex h-full w-[82vw] shrink-0 flex-col overflow-hidden rounded-[20px] border border-[#e6d8c8] bg-white shadow-[0_6px_24px_rgba(43,26,18,0.06)] sm:w-[280px] lg:w-[calc((100%-3.75rem)/3.15)] xl:w-[calc((100%-5rem)/4)]"
    >
      <div className="relative aspect-[16/11] overflow-hidden bg-[#f1e7d9]">
        {imgError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#f5efe4] to-[#e9dcc9] text-earth-600/70">
            <span className="text-3xl" aria-hidden="true">
              {category.emoji ?? '🛍️'}
            </span>
            <span className="px-4 text-center text-xs font-medium">{product.name}</span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        {/* Category badge */}
        <span className="absolute left-3 top-3 rounded-full bg-white/92 px-2.5 py-1 text-[10px] font-semibold text-earth-700 shadow-sm backdrop-blur-sm">
          {category.emoji ? `${category.emoji} ${category.label}` : category.label}
        </span>

        {/* Favorite */}
        <button
          type="button"
          aria-label={saved ? 'Remove from favorites' : 'Add to favorites'}
          aria-pressed={saved}
          onClick={(event) => {
            event.stopPropagation()
            const next = !saved
            setSaved(next)
            setBounce(true)
            window.setTimeout(() => setBounce(false), 400)
            onFavoriteToggle?.(product, next)
          }}
          className={[
            'absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-white/92 text-earth-600 shadow-sm transition-transform hover:scale-110 hover:text-sos-500',
            bounce ? 'animate-heart-bounce' : '',
            saved ? 'text-sos-500' : '',
          ].join(' ')}
        >
          <HeartIcon filled={saved} />
        </button>

        {/* Artisan Made — only for verified handmade items */}
        {product.artisanMade && (
          <span className="absolute bottom-3 left-3 rounded-full bg-forest-800/92 px-2.5 py-1 text-[10px] font-semibold text-beige-50 shadow-sm">
            ✓ Artisan Made
          </span>
        )}

        {/* Quick view — appears on hover */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center pb-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onQuickView?.(product)}
            className="pointer-events-auto rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-forest-900 shadow-[0_6px_18px_rgba(43,26,18,0.18)] transition-transform hover:-translate-y-0.5"
          >
            Quick view
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-forest-900">{product.name}</h3>
          <span className="mt-0.5 shrink-0 text-xs font-medium text-earth-600/80">
            ⭐ {product.rating.toFixed(1)}
          </span>
        </div>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-earth-600/80">
          {product.maker}
        </p>

        <p className="mt-3 text-lg font-bold tracking-tight text-forest-900">
          ₹{product.price.toLocaleString('en-IN')}
        </p>

        {/* Made by — connects product to the person and place behind it */}
        <div className="mt-3 border-t border-dashed border-[#ecdfce] pt-3">
          <button
            type="button"
            onClick={() => onArtisanClick?.(product)}
            className="flex w-full items-center gap-2.5 rounded-xl border border-transparent p-1.5 text-left transition-colors hover:border-[#e6d8c8] hover:bg-[#f7f1ea]"
          >
            <img
              src={product.artisan.photo}
              alt=""
              loading="lazy"
              className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-gold-400/35"
            />
            <span className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.12em] text-earth-600/60">
                Made by
              </span>
              <span className="block truncate text-sm font-semibold text-forest-900">
                {product.artisan.name}
              </span>
              <span className="block truncate text-xs text-earth-600/75">
                {product.artisan.craft} · 📍 {product.artisan.location}
              </span>
            </span>
          </button>

          {/* GIS linkage — locate the maker, or fold a visit into the Trip Planner */}
          <div className="relative mt-2">
            <button
              type="button"
              onClick={() => {
                setMapOpen((open) => !open)
                onViewOnMap?.(product)
              }}
              aria-expanded={mapOpen}
              className="text-xs font-medium text-forest-700 hover:text-forest-900"
            >
              📍 {product.mapLabel} — View on map
            </button>
            {mapOpen && (
              <div className="absolute bottom-7 left-0 z-10 w-[200px] overflow-hidden rounded-xl border border-beige-200 bg-white shadow-[0_8px_24px_rgba(26,61,43,0.14)]">
                <div className="relative h-20 bg-[#d7e4d4]">
                  <div
                    className="absolute inset-0 opacity-40"
                    style={{
                      backgroundImage:
                        'linear-gradient(#245c3a22 1px, transparent 1px), linear-gradient(90deg, #245c3a22 1px, transparent 1px)',
                      backgroundSize: '12px 12px',
                    }}
                  />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-lg">
                    📍
                  </span>
                </div>
                <div className="px-2.5 py-2">
                  <p className="text-[11px] font-semibold text-forest-900">
                    {product.artisan.community}
                  </p>
                  <p className="text-[11px] text-earth-600/75">{product.mapLabel}, Jharkhand</p>
                  <button
                    type="button"
                    onClick={() => onPlanVisit?.(product)}
                    className="mt-1.5 text-[11px] font-semibold text-[#9a5a3a] hover:text-[#824631]"
                  >
                    Add artisan visit to Trip Planner →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onView?.(product)}
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#9a5a3a] transition-all duration-200 group-hover:gap-2.5"
        >
          View Product
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  )
}
