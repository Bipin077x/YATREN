import type { ExperienceCategory } from './experienceConfig'

export interface ExperienceCardProps {
  category: ExperienceCategory
  onExplore?: (category: ExperienceCategory) => void
  className?: string
}

const LAYOUT_CLASSES = {
  feature:
    'min-h-[320px] sm:min-h-[380px] md:col-span-2 lg:col-span-7 lg:row-span-2 lg:min-h-0',
  medium:
    'min-h-[260px] sm:min-h-[280px] md:col-span-1 lg:col-span-5 lg:min-h-[270px]',
  compact:
    'min-h-[220px] sm:min-h-[240px] md:col-span-2 lg:col-span-5 lg:col-start-8 lg:row-start-3 lg:min-h-[200px]',
} as const

export function ExperienceCard({
  category,
  onExplore,
  className = '',
}: ExperienceCardProps) {
  const isFeature = category.layout === 'feature'

  return (
    <button
      type="button"
      onClick={() => onExplore?.(category)}
      className={[
        'experience-card group relative flex w-full overflow-hidden rounded-[24px] text-left',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-600 focus-visible:ring-offset-2',
        LAYOUT_CLASSES[category.layout],
        className,
      ].join(' ')}
    >
      {/* Background image */}
      <img
        src={category.image}
        alt={category.imageAlt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-105"
      />

      {/* Gradient overlay */}
      <div
        className={[
          'absolute inset-0 transition-all duration-300',
          'bg-gradient-to-t from-forest-950/85 via-forest-950/35 to-forest-950/10',
          'group-hover:from-forest-950/90 group-hover:via-forest-950/45',
        ].join(' ')}
      />

      {/* Content */}
      <div
        className={[
          'relative mt-auto flex w-full flex-col p-5 sm:p-6',
          isFeature ? 'lg:p-8' : '',
        ].join(' ')}
      >
        <span
          className={[
            'experience-category-label inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-400/90 transition-all duration-300 group-hover:text-gold-400',
          ].join(' ')}
        >
          <span aria-hidden="true">{category.emoji}</span>
          <span>{category.label}</span>
        </span>

        <h3
          className={[
            'mt-2 font-bold tracking-tight text-white',
            isFeature
              ? 'text-2xl sm:text-3xl lg:text-4xl'
              : 'text-xl sm:text-2xl',
          ].join(' ')}
        >
          {category.title}
        </h3>

        <p
          className={[
            'mt-2 leading-relaxed text-white/75 transition-colors duration-300 group-hover:text-white/85',
            isFeature ? 'max-w-md text-sm sm:text-base' : 'max-w-sm text-sm',
          ].join(' ')}
        >
          {category.description}
        </p>

        <span
          className={[
            'experience-cta mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition-all duration-300 group-hover:gap-3 group-hover:text-white',
            isFeature ? 'sm:text-base' : '',
          ].join(' ')}
        >
          <span>{category.cta}</span>
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </button>
  )
}
