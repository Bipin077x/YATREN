import { useEffect, useRef, useState } from 'react'
import {
  FEATURED_TRIP,
  TRIP_TIMELINE,
  SAVED_PLACES,
  QUICK_ACTIONS,
  TRAVEL_ESSENTIALS,
  type SavedPlace,
  type TripStatus,
} from './myTripsConfig'

// ─── Props ────────────────────────────────────────────────────────────────────

export interface MyTripsHighlightProps {
  onContinuePlanning?: () => void
  onViewAllSaved?: () => void
  onToggleSaved?: (place: SavedPlace, saved: boolean) => void
  onQuickAction?: (actionId: string) => void
  onOptimizeTrip?: () => void
  onKeepPlan?: () => void
  onViewEssential?: (id: string) => void
}

// ─── Status Badge ─────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<TripStatus, { label: string; colors: string }> = {
  planning: { label: 'Planning', colors: 'bg-amber-100 text-amber-800 border-amber-200' },
  upcoming: { label: 'Upcoming', colors: 'bg-blue-100 text-blue-800 border-blue-200' },
  ongoing: { label: 'Ongoing', colors: 'bg-green-100 text-green-800 border-green-200' },
  completed: { label: 'Completed', colors: 'bg-gray-100 text-gray-600 border-gray-200' },
}

// ─── Route SVG ────────────────────────────────────────────────────────────────

function RouteLineSvg({ animated }: { animated: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 32"
      className="mt-3 w-full"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="trips-route-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#245c3a" />
          <stop offset="50%" stopColor="#3d7a55" />
          <stop offset="100%" stopColor="#c4a35a" />
        </linearGradient>
      </defs>
      {/* Dashed path connecting stops */}
      <path
        d="M 16 16 C 80 4, 110 28, 160 16 C 210 4, 240 28, 304 16"
        fill="none"
        stroke="url(#trips-route-grad)"
        strokeWidth="2.5"
        strokeDasharray="5 3"
        strokeLinecap="round"
        className={animated ? 'trips-route-draw' : ''}
      />
      {/* Destination dots */}
      {[16, 106, 214, 304].map((cx, i) => (
        <circle
          key={i}
          cx={cx}
          cy={16}
          r={i === 0 || i === 3 ? 6 : 4}
          fill={i === 3 ? '#c4a35a' : '#245c3a'}
          stroke="white"
          strokeWidth="2"
          className={animated ? `trips-pin-in trips-pin-delay-${i}` : ''}
        />
      ))}
    </svg>
  )
}

// ─── Section-level route decoration ──────────────────────────────────────────

function HeaderRouteDecor() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 28"
      className="mx-auto mt-4 max-w-md w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="header-route-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#245c3a" stopOpacity="0" />
          <stop offset="20%" stopColor="#245c3a" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#c4a35a" stopOpacity="0.9" />
          <stop offset="80%" stopColor="#3d7a55" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#3d7a55" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M 0 14 C 100 4, 150 24, 300 14 C 450 4, 500 24, 600 14"
        fill="none"
        stroke="url(#header-route-grad)"
        strokeWidth="2"
        strokeDasharray="6 4"
        strokeLinecap="round"
      />
      {[60, 180, 300, 420, 540].map((cx, i) => (
        <circle
          key={i}
          cx={cx}
          cy={14}
          r={i === 2 ? 5 : 3}
          fill={i === 2 ? '#c4a35a' : '#245c3a'}
          stroke="white"
          strokeWidth="1.5"
          opacity={0.75}
        />
      ))}
    </svg>
  )
}

// ─── Background Decor ─────────────────────────────────────────────────────────

function MyTripsDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Top left map-pin cluster */}
      <svg className="absolute -left-8 top-12 opacity-[0.06] w-64 h-64" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="90" stroke="#245c3a" strokeWidth="1.5" fill="none" strokeDasharray="8 6" />
        <circle cx="100" cy="100" r="60" stroke="#245c3a" strokeWidth="1" fill="none" strokeDasharray="5 5" />
        <circle cx="100" cy="100" r="30" stroke="#c4a35a" strokeWidth="1" fill="none" />
        <path d="M 100 30 L 100 170 M 30 100 L 170 100" stroke="#245c3a" strokeWidth="0.8" opacity="0.5" />
      </svg>
      {/* Bottom right route network */}
      <svg className="absolute -right-16 bottom-8 opacity-[0.05] w-80 h-80" viewBox="0 0 300 300">
        <path d="M 40 260 C 100 200, 150 220, 200 160 C 250 100, 230 60, 280 30" stroke="#245c3a" strokeWidth="2" fill="none" strokeDasharray="10 6" />
        <path d="M 60 280 C 80 220, 180 200, 240 120" stroke="#c4a35a" strokeWidth="1.5" fill="none" strokeDasharray="6 4" />
        {[40, 200, 280].map((cx, i) => (
          <circle key={i} cx={cx} cy={[260, 160, 30][i]} r={6} fill={i === 2 ? '#c4a35a' : '#245c3a'} opacity="0.7" />
        ))}
      </svg>
      {/* Faint top gradient */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#e8f0eb] to-transparent" />
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function MyTripsHighlight({
  onContinuePlanning,
  onViewAllSaved,
  onToggleSaved,
  onQuickAction,
  onOptimizeTrip,
  onKeepPlan,
  onViewEssential,
}: MyTripsHighlightProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)
  const [savedStates, setSavedStates] = useState<Record<string, boolean>>(
    Object.fromEntries(SAVED_PLACES.map((p) => [p.id, p.saved]))
  )
  const [showAi, setShowAi] = useState(false)
  const [activeDay, setActiveDay] = useState(0)
  const [aiDismissed, setAiDismissed] = useState(false)

  // Intersection Observer — trigger animations when in view
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Animate progress bar after becoming visible
  useEffect(() => {
    if (!visible) return
    const timeout = setTimeout(() => {
      let val = 0
      const step = () => {
        val += 2
        setProgress(Math.min(val, FEATURED_TRIP.progress))
        if (val < FEATURED_TRIP.progress) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }, 600)
    return () => clearTimeout(timeout)
  }, [visible])

  // Show AI card with delay
  useEffect(() => {
    if (!visible) return
    const t = setTimeout(() => setShowAi(true), 1800)
    return () => clearTimeout(t)
  }, [visible])

  const toggleSaved = (id: string) => {
    const next = !savedStates[id]
    setSavedStates((prev) => ({ ...prev, [id]: next }))
    const place = SAVED_PLACES.find((p) => p.id === id)
    if (place) onToggleSaved?.(place, next)
  }

  const statusCfg = STATUS_CONFIG[FEATURED_TRIP.status]

  return (
    <section
      id="my-trips-highlight"
      ref={sectionRef}
      aria-labelledby="my-trips-heading"
      className="relative overflow-hidden bg-[#f4f7f5] py-20 sm:py-24 lg:py-28"
    >
      <MyTripsDecor />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ── */}
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#245c3a]/10 border border-[#245c3a]/20 px-4 py-1.5 text-sm font-semibold tracking-widest text-[#245c3a] uppercase">
            📍 Your Travel Journey
          </span>
          <h2
            id="my-trips-heading"
            className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1a3d2b] leading-tight"
          >
            Your Jharkhand Adventures,{' '}
            <span className="text-[#c4a35a]">All in One Place</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-[#5a4538]/80 leading-relaxed">
            Save destinations, manage itineraries, track bookings, and keep your favorite
            experiences ready for your next adventure.
          </p>
          <HeaderRouteDecor />
        </div>

        {/* ── Trip Status Tabs ── */}
        <div className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {(['planning', 'upcoming', 'ongoing', 'completed'] as TripStatus[]).map((s) => {
            const cfg = STATUS_CONFIG[s]
            const isActive = s === FEATURED_TRIP.status
            return (
              <span
                key={s}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 cursor-default
                  ${isActive
                    ? cfg.colors + ' shadow-sm scale-105'
                    : 'bg-white/70 text-[#5a4538]/60 border-[#5a4538]/10'
                  }`}
              >
                {isActive && <span className="inline-block w-1.5 h-1.5 rounded-full bg-current" />}
                {cfg.label}
              </span>
            )
          })}
        </div>

        {/* ── Main Grid: Left (Trip + Timeline) / Right (Saved + Actions) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 xl:gap-10">

          {/* ═══ LEFT COLUMN ═══════════════════════════════════════════════════ */}
          <div className="space-y-6">

            {/* ── Featured Trip Card ── */}
            <div
              className={`bg-white rounded-3xl shadow-[0_8px_40px_rgba(26,61,43,0.10)] border border-[#245c3a]/10 p-6 sm:p-8 trip-card transition-all duration-700 delay-150 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              {/* Card header */}
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl">{FEATURED_TRIP.emoji}</span>
                    <h3 className="text-xl font-bold text-[#1a3d2b]">{FEATURED_TRIP.name}</h3>
                  </div>
                  <span className="inline-block rounded-full bg-[#ebe4d6] text-[#5a4538] text-xs font-semibold px-3 py-0.5">
                    {FEATURED_TRIP.duration}
                  </span>
                </div>
                <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold ${statusCfg.colors}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  {statusCfg.label}
                </span>
              </div>

              {/* Route visual */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-semibold text-[#245c3a] flex-wrap gap-y-1">
                  {FEATURED_TRIP.route.map((stop, i) => (
                    <span key={i} className="flex items-center gap-1">
                      <span className="text-[#c4a35a]">📍</span>
                      {stop}
                    </span>
                  ))}
                </div>
                <RouteLineSvg animated={visible} />
              </div>

              {/* Trip info grid */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: '📅', label: FEATURED_TRIP.dates },
                  { icon: '👥', label: FEATURED_TRIP.travelers },
                  { icon: '💰', label: FEATURED_TRIP.budget },
                  { icon: '🌿', label: FEATURED_TRIP.eco },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-2xl bg-[#f4f7f5] border border-[#245c3a]/08 px-3 py-2.5"
                  >
                    <span className="text-base">{item.icon}</span>
                    <span className="text-xs font-medium text-[#1a3d2b] leading-tight">{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Progress bar */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#5a4538]">Trip Planning Progress</span>
                  <span className="text-sm font-bold text-[#245c3a]">{progress}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-[#ebe4d6] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#245c3a] via-[#3d7a55] to-[#c4a35a] transition-all duration-1000 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-1.5 text-xs text-[#5a4538]/60">
                  {100 - FEATURED_TRIP.progress}% remaining — add accommodation & local experiences to complete
                </p>
              </div>

              {/* CTA */}
              <div className="mt-6">
                <button
                  id="trips-continue-planning-btn"
                  onClick={onContinuePlanning}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#1a3d2b] hover:bg-[#245c3a] active:bg-[#0a1f14] text-white text-sm font-semibold px-6 py-3 transition-all duration-200 shadow-[0_4px_16px_rgba(26,61,43,0.25)] hover:shadow-[0_8px_24px_rgba(26,61,43,0.30)] hover:-translate-y-0.5"
                >
                  Continue Planning
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>

            {/* ── Trip Timeline ── */}
            <div
              className={`bg-white rounded-3xl shadow-[0_4px_24px_rgba(26,61,43,0.08)] border border-[#245c3a]/10 p-6 sm:p-8 transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <h3 className="text-base font-bold text-[#1a3d2b] mb-5">📋 Trip Itinerary</h3>

              {/* Timeline — horizontal on md+, vertical on mobile */}
              <div className="hidden md:flex items-stretch gap-0 relative">
                {TRIP_TIMELINE.map((day, i) => (
                  <div key={day.day} className="flex-1 flex flex-col items-center">
                    {/* Connector line */}
                    {i > 0 && (
                      <div className="absolute top-6 h-0.5 bg-gradient-to-r from-[#245c3a] to-[#c4a35a] trips-timeline-connector" style={{ left: `${(i / TRIP_TIMELINE.length) * 100 - 10}%`, width: '20%' }} />
                    )}
                    <button
                      onClick={() => setActiveDay(i)}
                      className={`group relative z-10 flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all duration-200 w-full mx-1
                        ${activeDay === i
                          ? 'bg-[#1a3d2b] border-[#1a3d2b] shadow-[0_8px_24px_rgba(26,61,43,0.20)]'
                          : 'bg-white border-[#ebe4d6] hover:border-[#245c3a]/30 hover:shadow-md'
                        }`}
                    >
                      <span className={`text-xs font-bold tracking-wider uppercase ${activeDay === i ? 'text-[#c4a35a]' : 'text-[#5a4538]/60'}`}>{day.label}</span>
                      <span className="text-2xl">{day.emoji}</span>
                      <span className={`text-sm font-bold ${activeDay === i ? 'text-white' : 'text-[#1a3d2b]'}`}>{day.place}</span>
                      <div className="flex items-center gap-1.5 flex-wrap justify-center mt-1">
                        {day.activities.map((act, ai) => (
                          <span
                            key={ai}
                            className={`text-xs rounded-full px-2 py-0.5 font-medium ${activeDay === i ? 'bg-white/10 text-white/80' : 'bg-[#f4f7f5] text-[#5a4538]'}`}
                          >
                            {act.icon} {act.label}
                          </span>
                        ))}
                      </div>
                    </button>
                  </div>
                ))}
              </div>

              {/* Mobile: vertical list */}
              <div className="md:hidden space-y-3">
                {TRIP_TIMELINE.map((day, i) => (
                  <div key={day.day}>
                    <button
                      onClick={() => setActiveDay(i)}
                      className={`w-full flex items-start gap-4 p-4 rounded-2xl border transition-all duration-200 text-left
                        ${activeDay === i
                          ? 'bg-[#1a3d2b] border-[#1a3d2b] shadow-md'
                          : 'bg-white border-[#ebe4d6] hover:border-[#245c3a]/30'
                        }`}
                    >
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg ${activeDay === i ? 'bg-white/10' : 'bg-[#f4f7f5]'}`}>
                        {day.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs font-bold uppercase tracking-wider ${activeDay === i ? 'text-[#c4a35a]' : 'text-[#5a4538]/60'}`}>{day.label}</p>
                        <p className={`text-sm font-bold ${activeDay === i ? 'text-white' : 'text-[#1a3d2b]'}`}>{day.place}</p>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {day.activities.map((act, ai) => (
                            <span key={ai} className={`text-xs rounded-full px-2 py-0.5 font-medium ${activeDay === i ? 'bg-white/10 text-white/80' : 'bg-[#f4f7f5] text-[#5a4538]'}`}>
                              {act.icon} {act.label}
                            </span>
                          ))}
                        </div>
                      </div>
                    </button>
                    {i < TRIP_TIMELINE.length - 1 && (
                      <div className="flex justify-center my-1">
                        <div className="w-px h-4 bg-gradient-to-b from-[#245c3a] to-[#c4a35a] opacity-40" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* ── Quick Actions ── */}
            <div
              className={`transition-all duration-700 delay-[400ms] ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <h3 className="text-base font-bold text-[#1a3d2b] mb-4">⚡ Quick Actions</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {QUICK_ACTIONS.map((action) => (
                  <button
                    key={action.id}
                    id={`trips-action-${action.id}`}
                    onClick={() => onQuickAction?.(action.id)}
                    className="group flex flex-col items-center gap-2 rounded-2xl bg-white border border-[#245c3a]/10 p-4 text-center hover:border-[#245c3a]/30 hover:shadow-[0_8px_24px_rgba(26,61,43,0.10)] hover:-translate-y-1 transition-all duration-200"
                  >
                    <span className="text-2xl group-hover:scale-110 transition-transform duration-200">{action.icon}</span>
                    <span className="text-xs font-bold text-[#1a3d2b] leading-tight">{action.label}</span>
                    <span className="text-[11px] text-[#5a4538]/60 leading-tight hidden sm:block">{action.description}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* ── AI Optimization Card ── */}
            {showAi && !aiDismissed && (
              <div
                className="relative bg-gradient-to-r from-[#1a3d2b] to-[#245c3a] rounded-3xl p-6 shadow-[0_12px_40px_rgba(26,61,43,0.22)] trips-ai-card-in"
              >
                {/* Sparkle background */}
                <div className="absolute inset-0 overflow-hidden rounded-3xl" aria-hidden="true">
                  <div className="absolute -right-4 -top-4 text-[80px] opacity-10">✨</div>
                  <div className="absolute -left-2 -bottom-4 text-[60px] opacity-10">🤖</div>
                </div>
                <div className="relative">
                  <div className="flex items-start gap-3 mb-4">
                    <span className="flex-shrink-0 text-xl">✨</span>
                    <div>
                      <p className="text-sm font-bold text-white">Your Trip Could Be Better</p>
                      <p className="text-xs text-white/70 mt-0.5">AI Trip Planner has a suggestion</p>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 mb-5">
                    <p className="text-sm text-white/90 leading-relaxed italic">
                      "Moving Dassam Falls to Day 2 reduces travel time by approximately{' '}
                      <span className="text-[#c4a35a] font-semibold not-italic">35 minutes</span> and allows more time at Netarhat sunset point."
                    </p>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <button
                      id="trips-optimize-btn"
                      onClick={onOptimizeTrip}
                      className="rounded-xl bg-[#c4a35a] hover:bg-[#b8923f] text-[#1a3d2b] text-sm font-bold px-5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                    >
                      ✨ Optimize Trip
                    </button>
                    <button
                      id="trips-keep-plan-btn"
                      onClick={() => { onKeepPlan?.(); setAiDismissed(true) }}
                      className="rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-semibold px-5 py-2.5 transition-all duration-200 border border-white/20"
                    >
                      Keep Current Plan
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ═══ RIGHT COLUMN ══════════════════════════════════════════════════ */}
          <div className="space-y-6">

            {/* ── Saved Places ── */}
            <div
              className={`bg-white rounded-3xl shadow-[0_4px_24px_rgba(26,61,43,0.08)] border border-[#245c3a]/10 p-6 transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-base font-bold text-[#1a3d2b]">❤️ Saved for Later</h3>
                <span className="text-xs font-semibold text-[#245c3a] bg-[#245c3a]/10 rounded-full px-2.5 py-0.5">
                  {Object.values(savedStates).filter(Boolean).length} saved
                </span>
              </div>
              <div className="space-y-3">
                {SAVED_PLACES.map((place) => {
                  const isSaved = savedStates[place.id] ?? true
                  return (
                    <div
                      key={place.id}
                      className="group flex items-center gap-3 rounded-2xl bg-[#f4f7f5] border border-transparent hover:border-[#245c3a]/20 hover:bg-white hover:shadow-sm px-4 py-3 transition-all duration-200"
                    >
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#245c3a]/10 flex items-center justify-center text-xl">
                        {place.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#1a3d2b] truncate">{place.name}</p>
                        <p className="text-xs text-[#5a4538]/60">📍 {place.district}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#c4a35a]">⭐ {place.rating}</span>
                        <button
                          id={`trips-save-${place.id}`}
                          aria-label={isSaved ? `Remove ${place.name} from saved` : `Save ${place.name}`}
                          onClick={() => toggleSaved(place.id)}
                          className={`transition-all duration-200 text-lg leading-none ${isSaved ? 'text-red-500' : 'text-[#5a4538]/30'} hover:scale-125 active:scale-95`}
                        >
                          {isSaved ? '❤️' : '🤍'}
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
              <button
                id="trips-view-all-saved"
                onClick={onViewAllSaved}
                className="mt-4 w-full text-center text-sm font-semibold text-[#245c3a] hover:text-[#1a3d2b] py-2 rounded-xl hover:bg-[#245c3a]/05 transition-colors duration-200 flex items-center justify-center gap-1"
              >
                View All Saved Places
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>

            {/* ── Travel Essentials ── */}
            <div
              className={`bg-white rounded-3xl shadow-[0_4px_24px_rgba(26,61,43,0.08)] border border-[#245c3a]/10 p-6 transition-all duration-700 delay-[350ms] ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <h3 className="text-base font-bold text-[#1a3d2b] mb-5">🎒 Your Travel Essentials</h3>
              <div className="space-y-2.5">
                {TRAVEL_ESSENTIALS.map((item) => {
                  const statusStyles = {
                    confirmed: { badge: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-500', label: 'Confirmed ✓' },
                    pending: { badge: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500', label: 'Pending' },
                    processing: { badge: 'bg-blue-100 text-blue-700', dot: 'bg-blue-500', label: 'Processing' },
                  }[item.status]

                  return (
                    <button
                      key={item.id}
                      id={`trips-essential-${item.id}`}
                      onClick={() => onViewEssential?.(item.id)}
                      className="w-full flex items-center gap-3 rounded-2xl border border-[#ebe4d6] hover:border-[#245c3a]/20 hover:shadow-sm bg-[#faf8f4] hover:bg-white px-4 py-3 transition-all duration-200 text-left"
                    >
                      <span className="text-xl flex-shrink-0">{item.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[#1a3d2b] truncate">{item.label}</p>
                        <p className="text-xs text-[#5a4538]/60 truncate">{item.sublabel}</p>
                      </div>
                      <span className={`flex-shrink-0 inline-flex items-center gap-1 text-xs font-semibold rounded-full px-2.5 py-0.5 ${statusStyles.badge}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusStyles.dot}`} />
                        {statusStyles.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* ── Platform Integration Hint ── */}
            <div
              className={`rounded-3xl border border-[#245c3a]/15 bg-gradient-to-br from-[#faf8f4] to-[#f4f7f5] p-5 transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <p className="text-xs font-bold text-[#5a4538]/60 uppercase tracking-wider mb-3">Platform Flow</p>
              <div className="flex flex-wrap gap-1.5 items-center">
                {['Explore', 'Save', 'AI Planner', 'GIS Route', 'Experience', 'Booking', 'Market', 'My Trips'].map((step, i, arr) => (
                  <span key={step} className="flex items-center gap-1.5">
                    <span className={`text-xs font-semibold rounded-full px-2.5 py-1 ${i === arr.length - 1 ? 'bg-[#1a3d2b] text-white' : 'bg-white border border-[#245c3a]/15 text-[#1a3d2b]'}`}>
                      {step}
                    </span>
                    {i < arr.length - 1 && (
                      <span className="text-[#c4a35a] text-xs">→</span>
                    )}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs text-[#5a4538]/50 leading-relaxed">
                Add destinations from anywhere on the platform — they'll appear instantly in My Trips.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
