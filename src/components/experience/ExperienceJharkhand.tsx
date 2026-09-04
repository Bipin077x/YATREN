import { ExperienceCard } from './ExperienceCard'
import { ExperienceDecor, TribalHeaderPattern } from './ExperienceDecor'
import {
  EXPERIENCE_CATEGORIES,
  type ExperienceCategory,
} from './experienceConfig'

export interface ExperienceJharkhandProps {
  onExploreCategory?: (category: ExperienceCategory) => void
  onExploreAll?: () => void
}

export function ExperienceJharkhand({
  onExploreCategory,
  onExploreAll,
}: ExperienceJharkhandProps) {
  const waterfalls = EXPERIENCE_CATEGORIES.find((c) => c.id === 'waterfalls')!
  const forests = EXPERIENCE_CATEGORIES.find((c) => c.id === 'forests-wildlife')!
  const tribal = EXPERIENCE_CATEGORIES.find((c) => c.id === 'tribal-culture')!
  const local = EXPERIENCE_CATEGORIES.find((c) => c.id === 'local-communities')!

  return (
    <section
      aria-labelledby="experience-jharkhand-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <ExperienceDecor />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <h2
            id="experience-jharkhand-heading"
            className="text-3xl font-bold tracking-tight text-forest-900 sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
          >
            Experience Jharkhand
          </h2>
          <p className="mt-4 text-base leading-relaxed text-earth-600/85 sm:text-lg">
            Go beyond sightseeing. Discover the people, traditions, nature, and
            stories that make Jharkhand unique.
          </p>
          <TribalHeaderPattern />
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:grid-rows-[minmax(270px,1fr)_minmax(270px,1fr)_minmax(200px,auto)] lg:gap-5">
          <ExperienceCard
            category={waterfalls}
            onExplore={onExploreCategory}
          />
          <ExperienceCard
            category={forests}
            onExplore={onExploreCategory}
          />
          <ExperienceCard
            category={tribal}
            onExplore={onExploreCategory}
          />
          <ExperienceCard
            category={local}
            onExplore={onExploreCategory}
          />
        </div>

        {/* Section CTA */}
        <div className="mt-8 flex justify-end sm:mt-10">
          <button
            type="button"
            onClick={onExploreAll}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-forest-700 transition-all duration-300 hover:gap-3 hover:text-forest-900 sm:text-base"
          >
            <span>Explore All Experiences</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
