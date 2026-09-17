import { useState } from 'react'
import { CinematicLayout } from '../layout/CinematicLayout'
import { PARTNERS_DATA, PARTNER_TYPES, IMPACT_STATS, type PartnerType } from '../../data/partnersData'

export interface CommunityPartnersPageProps {
  onNavigate: (href: string) => void
}

function PartnerTypeBadge({ type }: { type: PartnerType }) {
  const colorMap: Record<PartnerType, string> = {
    'NGO': 'bg-blue-100 text-blue-800 border-blue-200',
    'Government': 'bg-amber-100 text-amber-800 border-amber-200',
    'Cooperative': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'Eco-Tourism': 'bg-teal-100 text-teal-800 border-teal-200',
    'Cultural Body': 'bg-purple-100 text-purple-800 border-purple-200',
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colorMap[type]}`}>
      {type}
    </span>
  )
}

export function CommunityPartnersPage({ onNavigate }: CommunityPartnersPageProps) {
  const [activeFilter, setActiveFilter] = useState<PartnerType | 'All'>('All')

  const filteredPartners = activeFilter === 'All'
    ? PARTNERS_DATA
    : PARTNERS_DATA.filter(p => p.type === activeFilter)

  return (
    <CinematicLayout onNavigate={onNavigate}>
      <main className="min-h-screen bg-[#f4f7f5] text-stone-900">

        {/* Hero */}
        <section className="relative bg-gradient-to-br from-[#0a1f14] via-[#143d28] to-[#1a5235] pt-32 pb-20 px-6 md:px-12 overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PGRlZnM+PHBhdHRlcm4gaWQ9ImciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3QgZmlsbD0idXJsKCNnKSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIvPjwvc3ZnPg==')] opacity-40"></div>
          <div className="absolute top-20 right-10 w-72 h-72 bg-[#c4a35a]/10 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-10 w-56 h-56 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#c4a35a] text-sm font-semibold tracking-wider mb-6 backdrop-blur-sm">
              🤝 OUR NETWORK
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-extrabold text-white mb-6 tracking-tight leading-tight">
              Community Partners
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed font-light">
              YATREN is built on partnerships with the communities, organizations, and institutions 
              that make responsible tourism in Jharkhand possible.
            </p>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="relative -mt-8 z-10 px-6 md:px-12 mb-12">
          <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl border border-stone-200/60 p-4 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-2xl md:text-3xl font-extrabold text-[#1a3d2b] mb-1">{stat.value}</div>
                <div className="text-xs md:text-sm text-stone-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Filter Bar */}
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
              All Partners ({PARTNERS_DATA.length})
            </button>
            {PARTNER_TYPES.map((type) => {
              const count = PARTNERS_DATA.filter(p => p.type === type).length
              return (
                <button
                  key={type}
                  onClick={() => setActiveFilter(type)}
                  className={[
                    'px-4 py-2 rounded-xl text-sm font-semibold transition-all border',
                    activeFilter === type
                      ? 'bg-[#1a3d2b] text-white border-[#1a3d2b] shadow-sm'
                      : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300 hover:bg-stone-50',
                  ].join(' ')}
                >
                  {type} ({count})
                </button>
              )
            })}
          </div>
        </section>

        {/* Partner Cards */}
        <section className="px-6 md:px-12 pb-16">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredPartners.map((partner) => (
              <article
                key={partner.id}
                className="group bg-white rounded-2xl border border-stone-200/60 p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-[#f4f7f5] border border-stone-200/60 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
                    {partner.logo}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-[#1a3d2b] leading-snug mb-1.5 group-hover:text-[#2a5d3b] transition-colors">
                      {partner.name}
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <PartnerTypeBadge type={partner.type} />
                      <span className="text-xs text-stone-400">📍 {partner.location}</span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-stone-600 leading-relaxed mb-3">
                  {partner.description}
                </p>

                <div className="bg-[#f4f7f5] rounded-xl p-3 mb-4 border border-stone-100">
                  <div className="text-xs font-semibold text-[#1a3d2b] uppercase tracking-wider mb-1">How We Partner</div>
                  <p className="text-sm text-stone-600 leading-relaxed">{partner.mission}</p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-stone-400 font-medium">Partner since {partner.partnerSince}</span>
                  {partner.website && (
                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#1a3d2b] hover:text-[#c4a35a] transition-colors flex items-center gap-1"
                    >
                      Visit Website →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-[#0a1f14] to-[#1a3d2b] py-16 px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              Want to Partner with YATREN?
            </h2>
            <p className="text-lg text-white/70 mb-8 leading-relaxed">
              If your organization is working in eco-tourism, tribal welfare, handicraft development, 
              or cultural preservation in Jharkhand, we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('/help')}
                className="px-8 py-4 bg-[#c4a35a] hover:bg-[#b8923f] text-[#0a1f14] font-bold rounded-2xl transition-all shadow-[0_4px_14px_rgba(196,163,90,0.3)] hover:shadow-[0_6px_20px_rgba(196,163,90,0.4)] hover:-translate-y-0.5"
              >
                Get in Touch
              </button>
              <button
                onClick={() => onNavigate('/host-onboarding')}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-2xl transition-all backdrop-blur-md hover:-translate-y-0.5"
              >
                Become a Host
              </button>
            </div>
          </div>
        </section>

      </main>
    </CinematicLayout>
  )
}
