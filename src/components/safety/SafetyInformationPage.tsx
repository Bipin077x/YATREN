import { useState } from 'react'
import { CinematicLayout } from '../layout/CinematicLayout'
import { EMERGENCY_CONTACTS, SAFETY_CATEGORIES, DISTRICT_SAFETY } from '../../data/safetyData'

export interface SafetyInformationPageProps {
  onNavigate: (href: string) => void
}

function RatingBadge({ rating }: { rating: 'Safe' | 'Moderate' | 'Guide Required' }) {
  const styles = {
    'Safe': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'Moderate': 'bg-amber-100 text-amber-800 border-amber-200',
    'Guide Required': 'bg-orange-100 text-orange-800 border-orange-200',
  }
  const icons = { 'Safe': '✅', 'Moderate': '⚠️', 'Guide Required': '🟡' }

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[rating]}`}>
      {icons[rating]} {rating}
    </span>
  )
}

export function SafetyInformationPage({ onNavigate }: SafetyInformationPageProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)

  const toggleCategory = (id: string) => {
    setExpandedCategory(prev => prev === id ? null : id)
  }

  return (
    <CinematicLayout onNavigate={onNavigate}>
      <main className="min-h-screen bg-[#f4f7f5] text-stone-900">

        {/* Hero */}
        <section className="relative bg-gradient-to-br from-[#0a1f14] via-[#143d28] to-[#1a5235] pt-32 pb-20 px-6 md:px-12 overflow-hidden">
          <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 0.5px, transparent 0)', backgroundSize: '28px 28px' }}></div>
          <div className="absolute top-20 right-16 w-72 h-72 bg-red-500/8 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-10 w-56 h-56 bg-emerald-400/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#c4a35a] text-sm font-semibold tracking-wider mb-6 backdrop-blur-sm">
              🛡️ TRAVEL SAFETY
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-extrabold text-white mb-6 tracking-tight leading-tight">
              Safety Information
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed font-light">
              Practical safety guidance for traveling in Jharkhand — from terrain awareness 
              and wildlife encounters to emergency contacts and district-level safety ratings.
            </p>
          </div>
        </section>

        {/* Emergency Quick-Access Bar */}
        <section className="relative -mt-8 z-10 px-6 md:px-12 mb-12">
          <div className="max-w-5xl mx-auto bg-white rounded-2xl border border-red-200/60 shadow-md overflow-hidden">
            <div className="bg-red-50 border-b border-red-200/60 px-5 py-3 flex items-center gap-2">
              <span className="text-lg">🚨</span>
              <h2 className="text-sm font-bold text-red-800 uppercase tracking-wider">Emergency Contacts</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 divide-x divide-stone-100">
              {EMERGENCY_CONTACTS.map((contact) => (
                <div key={contact.label} className="p-4 text-center hover:bg-red-50/50 transition-colors">
                  <span className="text-2xl block mb-1">{contact.icon}</span>
                  <div className="text-lg font-extrabold text-[#1a3d2b]">{contact.number}</div>
                  <div className="text-xs text-stone-500 font-medium">{contact.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Safety Categories Accordion */}
        <section className="px-6 md:px-12 mb-16">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1a3d2b] mb-6">Safety Guidelines</h2>
            <div className="space-y-3">
              {SAFETY_CATEGORIES.map((cat) => {
                const isExpanded = expandedCategory === cat.id
                return (
                  <div
                    key={cat.id}
                    className={[
                      'bg-white rounded-2xl border transition-all duration-300',
                      isExpanded ? 'border-[#1a3d2b]/20 shadow-md' : 'border-stone-200/60 shadow-sm hover:shadow-md',
                    ].join(' ')}
                  >
                    <button
                      onClick={() => toggleCategory(cat.id)}
                      className="w-full flex items-center gap-4 p-5 text-left"
                    >
                      <span className="text-3xl shrink-0">{cat.icon}</span>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-[#1a3d2b]">{cat.title}</h3>
                        <p className="text-sm text-stone-500">{cat.subtitle}</p>
                      </div>
                      <div className={[
                        'w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 transition-transform duration-300 shrink-0',
                        isExpanded ? 'rotate-180' : '',
                      ].join(' ')}>
                        <svg viewBox="0 0 12 12" fill="none" className="w-4 h-4">
                          <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-5 pb-5 pt-0">
                        <div className="border-t border-stone-100 pt-4">
                          <ul className="space-y-3">
                            {cat.tips.map((tip, i) => (
                              <li key={i} className="flex items-start gap-3 text-sm text-stone-600 leading-relaxed">
                                <span className="w-6 h-6 rounded-full bg-[#f4f7f5] border border-stone-200 flex items-center justify-center text-xs font-bold text-[#1a3d2b] shrink-0 mt-0.5">
                                  {i + 1}
                                </span>
                                {tip.text}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* District Safety Grid */}
        <section className="px-6 md:px-12 mb-16">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1a3d2b] mb-2">District Safety Ratings</h2>
            <p className="text-stone-500 mb-6">A simplified safety assessment for key tourist districts in Jharkhand.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {DISTRICT_SAFETY.map((d) => (
                <div
                  key={d.district}
                  className="bg-white rounded-xl border border-stone-200/60 p-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-[#1a3d2b]">{d.district}</h3>
                    <RatingBadge rating={d.rating} />
                  </div>
                  <p className="text-xs text-stone-500 leading-relaxed">{d.note}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-stone-500">
              <span className="flex items-center gap-1.5">✅ <strong>Safe</strong> — well-connected, established tourism</span>
              <span className="flex items-center gap-1.5">⚠️ <strong>Moderate</strong> — generally safe, some caution advised</span>
              <span className="flex items-center gap-1.5">🟡 <strong>Guide Required</strong> — remote area, local guide essential</span>
            </div>
          </div>
        </section>

        {/* SOS CTA */}
        <section className="bg-gradient-to-r from-red-900 to-red-800 py-16 px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-5xl mb-4">🚨</div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              In an Emergency?
            </h2>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              If you or someone near you is in danger, use YATREN's SOS feature to instantly 
              alert emergency services and share your live location.
            </p>
            <button
              onClick={() => onNavigate('/sos')}
              className="px-10 py-4 bg-white hover:bg-red-50 text-red-800 font-extrabold rounded-2xl transition-all shadow-[0_4px_14px_rgba(255,255,255,0.2)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.3)] hover:-translate-y-0.5 text-lg"
            >
              🚨 Activate SOS Now
            </button>
          </div>
        </section>

      </main>
    </CinematicLayout>
  )
}
