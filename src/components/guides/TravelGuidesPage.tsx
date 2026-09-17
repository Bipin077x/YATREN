import { useState } from 'react'
import { CinematicLayout } from '../layout/CinematicLayout'
import { GUIDES_DATA, GUIDE_CATEGORIES, type GuideCategory, type TravelGuide } from '../../data/guidesData'

export interface TravelGuidesPageProps {
  onNavigate: (href: string) => void
}

function CategoryBadge({ category }: { category: GuideCategory }) {
  const colorMap: Record<GuideCategory, string> = {
    'Regional': 'bg-sky-100 text-sky-800 border-sky-200',
    'Seasonal': 'bg-orange-100 text-orange-800 border-orange-200',
    'Cultural': 'bg-purple-100 text-purple-800 border-purple-200',
    'Practical': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'Wildlife': 'bg-amber-100 text-amber-800 border-amber-200',
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colorMap[category]}`}>
      {category}
    </span>
  )
}

function GuideArticle({ guide, onClose }: { guide: TravelGuide; onClose: () => void }) {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 md:p-12 shadow-sm border border-stone-200/60 mb-12">
      <button
        onClick={onClose}
        className="flex items-center gap-2 text-sm font-semibold text-[#1a3d2b] hover:text-[#c4a35a] transition-colors mb-8"
      >
        ← Back to All Guides
      </button>

      <header className="mb-10 border-b border-stone-200 pb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-4xl">{guide.coverEmoji}</span>
          <CategoryBadge category={guide.category} />
          <span className="text-xs text-stone-400 font-medium">{guide.readTime}</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#1a3d2b] mb-4 tracking-tight">
          {guide.title}
        </h1>
        <p className="text-lg text-stone-500 leading-relaxed">{guide.summary}</p>
      </header>

      <div className="bg-[#f4f7f5] rounded-2xl p-5 mb-10 border border-stone-100">
        <h3 className="text-sm font-bold text-[#1a3d2b] uppercase tracking-wider mb-3">Key Highlights</h3>
        <ul className="space-y-2">
          {guide.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-stone-600">
              <span className="text-[#c4a35a] mt-0.5 shrink-0">✦</span>
              {h}
            </li>
          ))}
        </ul>
      </div>

      <article className="space-y-8">
        {guide.sections.map((section, i) => (
          <div key={i}>
            <h2 className="text-xl md:text-2xl font-bold text-[#1a3d2b] mb-3">{section.heading}</h2>
            <p className="text-stone-600 leading-relaxed text-[15px]">{section.content}</p>
          </div>
        ))}
      </article>

      <div className="mt-12 pt-8 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {guide.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 bg-stone-100 text-stone-500 rounded-full text-xs font-medium">
              #{tag}
            </span>
          ))}
        </div>
        <button
          onClick={onClose}
          className="px-6 py-2.5 bg-[#1a3d2b] hover:bg-[#143d28] text-white font-semibold rounded-xl transition-colors text-sm"
        >
          Browse More Guides
        </button>
      </div>
    </div>
  )
}

export function TravelGuidesPage({ onNavigate }: TravelGuidesPageProps) {
  const [activeFilter, setActiveFilter] = useState<GuideCategory | 'All'>('All')
  const [selectedGuide, setSelectedGuide] = useState<TravelGuide | null>(null)

  const featuredGuide = GUIDES_DATA.find(g => g.isFeatured)
  const filteredGuides = activeFilter === 'All'
    ? GUIDES_DATA.filter(g => !g.isFeatured || selectedGuide !== null)
    : GUIDES_DATA.filter(g => g.category === activeFilter)

  if (selectedGuide) {
    return (
      <CinematicLayout onNavigate={onNavigate}>
        <main className="min-h-screen bg-[#f4f7f5] pt-28 pb-24 px-6 md:px-12">
          <GuideArticle guide={selectedGuide} onClose={() => setSelectedGuide(null)} />
        </main>
      </CinematicLayout>
    )
  }

  return (
    <CinematicLayout onNavigate={onNavigate}>
      <main className="min-h-screen bg-[#f4f7f5] text-stone-900">

        {/* Hero */}
        <section className="relative bg-gradient-to-br from-[#0a1f14] via-[#143d28] to-[#1a5235] pt-32 pb-20 px-6 md:px-12 overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 0.5px, transparent 0)', backgroundSize: '32px 32px' }}></div>
          <div className="absolute top-16 left-10 w-80 h-80 bg-[#c4a35a]/10 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-0 right-20 w-64 h-64 bg-emerald-400/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#c4a35a] text-sm font-semibold tracking-wider mb-6 backdrop-blur-sm">
              📚 TRAVEL GUIDES
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-extrabold text-white mb-6 tracking-tight leading-tight">
              Your Guide to Jharkhand
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed font-light">
              Curated travel guides written by locals and experts — everything you need to plan 
              an unforgettable, responsible journey through Jharkhand.
            </p>
          </div>
        </section>

        {/* Featured Guide */}
        {featuredGuide && (
          <section className="relative -mt-10 z-10 px-6 md:px-12 mb-12">
            <div className="max-w-5xl mx-auto">
              <button
                onClick={() => setSelectedGuide(featuredGuide)}
                className="w-full text-left group"
              >
                <div className="bg-white rounded-2xl border border-stone-200/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row">
                  <div className="md:w-1/3 bg-gradient-to-br from-[#1a3d2b] to-[#0a1f14] p-8 flex items-center justify-center">
                    <span className="text-7xl group-hover:scale-110 transition-transform duration-300">{featuredGuide.coverEmoji}</span>
                  </div>
                  <div className="flex-1 p-6 md:p-8">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-2.5 py-0.5 bg-[#c4a35a]/15 text-[#c4a35a] border border-[#c4a35a]/20 rounded-full text-xs font-bold tracking-wider">★ FEATURED</span>
                      <CategoryBadge category={featuredGuide.category} />
                      <span className="text-xs text-stone-400">{featuredGuide.readTime}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1a3d2b] mb-3 group-hover:text-[#2a5d3b] transition-colors">
                      {featuredGuide.title}
                    </h2>
                    <p className="text-stone-500 leading-relaxed mb-4">{featuredGuide.summary}</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-4">
                      {featuredGuide.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-stone-600">
                          <span className="text-[#c4a35a] mt-0.5 shrink-0">✦</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center text-sm font-bold text-[#1a3d2b] group-hover:text-[#c4a35a] transition-colors">
                      Read Full Guide →
                    </span>
                  </div>
                </div>
              </button>
            </div>
          </section>
        )}

        {/* Filter Tabs */}
        <section className="px-6 md:px-12 mb-8">
          <div className="max-w-5xl mx-auto flex flex-wrap gap-2">
            <button
              onClick={() => setActiveFilter('All')}
              className={[
                'px-4 py-2 rounded-xl text-sm font-semibold transition-all border',
                activeFilter === 'All'
                  ? 'bg-[#1a3d2b] text-white border-[#1a3d2b] shadow-sm'
                  : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300 hover:bg-stone-50',
              ].join(' ')}
            >
              All Guides ({GUIDES_DATA.length})
            </button>
            {GUIDE_CATEGORIES.map((cat) => {
              const count = GUIDES_DATA.filter(g => g.category === cat).length
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={[
                    'px-4 py-2 rounded-xl text-sm font-semibold transition-all border',
                    activeFilter === cat
                      ? 'bg-[#1a3d2b] text-white border-[#1a3d2b] shadow-sm'
                      : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300 hover:bg-stone-50',
                  ].join(' ')}
                >
                  {cat} ({count})
                </button>
              )
            })}
          </div>
        </section>

        {/* Guide Cards Grid */}
        <section className="px-6 md:px-12 pb-16">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGuides.map((guide) => (
              <button
                key={guide.id}
                onClick={() => {
                  setSelectedGuide(guide)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="group bg-white rounded-2xl border border-stone-200/60 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-left overflow-hidden flex flex-col"
              >
                <div className="bg-gradient-to-br from-[#1a3d2b]/90 to-[#0a1f14] p-6 flex items-center justify-center">
                  <span className="text-5xl group-hover:scale-110 transition-transform duration-300">{guide.coverEmoji}</span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-2.5">
                    <CategoryBadge category={guide.category} />
                    <span className="text-xs text-stone-400">{guide.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#1a3d2b] mb-2 leading-snug group-hover:text-[#2a5d3b] transition-colors">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-stone-500 leading-relaxed mb-4 flex-1">
                    {guide.summary}
                  </p>
                  <ul className="space-y-1.5 mb-4">
                    {guide.highlights.slice(0, 2).map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-stone-500">
                        <span className="text-[#c4a35a] mt-0.5 shrink-0">✦</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <span className="text-sm font-bold text-[#1a3d2b] group-hover:text-[#c4a35a] transition-colors">
                    Read Guide →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-[#0a1f14] to-[#1a3d2b] py-16 px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              Ready to Explore Jharkhand?
            </h2>
            <p className="text-lg text-white/70 mb-8 leading-relaxed">
              Use our AI Trip Planner to build a personalized itinerary, or browse eco-stays 
              and local experiences to start planning your journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('/ai-planner')}
                className="px-8 py-4 bg-[#c4a35a] hover:bg-[#b8923f] text-[#0a1f14] font-bold rounded-2xl transition-all shadow-[0_4px_14px_rgba(196,163,90,0.3)] hover:shadow-[0_6px_20px_rgba(196,163,90,0.4)] hover:-translate-y-0.5"
              >
                🤖 AI Trip Planner
              </button>
              <button
                onClick={() => onNavigate('/eco-stays')}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-2xl transition-all backdrop-blur-md hover:-translate-y-0.5"
              >
                🏡 Find a Stay
              </button>
            </div>
          </div>
        </section>

      </main>
    </CinematicLayout>
  )
}
