import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  STATS,
  FOOTER_COLUMNS,
  SOCIAL_LINKS,
  EMERGENCY_CONTACTS,
  BOTTOM_LINKS,
  type SocialLink,
} from './footerConfig'

// ── Props ─────────────────────────────────────────────────────────────────────

export interface SiteFooterProps {
  onStartPlanning?: () => void
  onExploreMap?: () => void
  onSubscribe?: (email: string) => void
  onNavLink?: (href: string) => void
  onSocialClick?: (id: string) => void
  onEmergency?: (label: string) => void
}

// ── Animated Counter ──────────────────────────────────────────────────────────

function useCounter(target: number, active: boolean, duration = 1800) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) return
    let start: number | null = null
    const step = (ts: number) => {
      if (start === null) start = ts
      const p = Math.min((ts - start) / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * target))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [active, target, duration])
  return count
}

// ── Stat Item ─────────────────────────────────────────────────────────────────

function StatItem({ stat, active }: { stat: typeof STATS[0]; active: boolean }) {
  const count = useCounter(stat.value, active, stat.value >= 1000 ? 2200 : 1600)
  return (
    <div className="flex flex-col items-center gap-1 px-6 py-4">
      <span className="text-3xl mb-1">{stat.emoji}</span>
      <span className="text-3xl sm:text-4xl font-extrabold text-[#1a3d2b] tabular-nums">
        {count.toLocaleString('en-IN')}{stat.suffix}
      </span>
      <span className="text-sm font-medium text-[#5a4538]/70 text-center leading-tight">{stat.label}</span>
    </div>
  )
}

// ── CTA Floating Decor ────────────────────────────────────────────────────────

function CtaDecor() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="cta-route-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c4a35a" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#3d7a55" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      {/* Floating route lines */}
      <path
        d="M -40 400 C 200 300, 400 500, 700 350 C 900 240, 1100 420, 1400 300"
        fill="none"
        stroke="url(#cta-route-grad)"
        strokeWidth="2"
        strokeDasharray="10 6"
        strokeLinecap="round"
      />
      <path
        d="M -40 550 C 150 480, 350 600, 600 480 C 850 360, 1100 560, 1440 440"
        fill="none"
        stroke="#c4a35a"
        strokeWidth="1.5"
        strokeDasharray="6 8"
        strokeLinecap="round"
        opacity="0.35"
      />
      {/* Location pins */}
      {[
        { cx: 120, cy: 340, r: 9, fill: '#c4a35a' },
        { cx: 480, cy: 460, r: 7, fill: '#3d7a55' },
        { cx: 820, cy: 300, r: 10, fill: '#c4a35a' },
        { cx: 1100, cy: 420, r: 7, fill: '#3d7a55' },
        { cx: 1320, cy: 260, r: 8, fill: '#c4a35a' },
      ].map((pin, i) => (
        <g key={i}>
          <circle cx={pin.cx} cy={pin.cy} r={pin.r} fill={pin.fill} opacity="0.7" className={`cta-pin-float cta-pin-delay-${i}`} />
          <circle cx={pin.cx} cy={pin.cy} r={pin.r + 4} fill="none" stroke={pin.fill} strokeWidth="1.5" opacity="0.3" />
        </g>
      ))}
    </svg>
  )
}

// ── Social Icon SVG ───────────────────────────────────────────────────────────

function SocialIcon({ icon }: { icon: SocialLink['icon'] }) {
  const paths: Record<SocialLink['icon'], React.ReactNode> = {
    facebook: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
    instagram: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
    youtube: (
      <>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
      </>
    ),
    x: (
      <path d="M4 4l16 16M20 4 4 20" />
    ),
    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      {paths[icon]}
    </svg>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────

export function SiteFooter({
  onStartPlanning,
  onExploreMap,
  onSubscribe,
  onNavLink,
  onSocialClick,
  onEmergency,
}: SiteFooterProps) {
  const ctaRef = useRef<HTMLElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const [ctaVisible, setCtaVisible] = useState(false)
  const [statsVisible, setStatsVisible] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    const refs: [React.RefObject<Element | null>, React.Dispatch<React.SetStateAction<boolean>>][] = [
      [ctaRef, setCtaVisible],
      [statsRef, setStatsVisible],
    ]
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const found = refs.find(([r]) => r.current === e.target)
          if (found && e.isIntersecting) {
            found[1](true)
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    refs.forEach(([r]) => { if (r.current) obs.observe(r.current) })
    return () => obs.disconnect()
  }, [])

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    onSubscribe?.(email)
  }

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════════════
          FINAL CTA SECTION
      ══════════════════════════════════════════════════════════════════════════ */}
      <section
        id="cta-section"
        ref={ctaRef}
        aria-labelledby="cta-heading"
        className="relative overflow-hidden min-h-[520px] flex items-center"
      >
        {/* Background image */}
        {!imgError ? (
          <img
            src="/cta-landscape.jpg"
            alt="Jharkhand forest hills at sunset"
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a1f14] via-[#1a3d2b] to-[#245c3a]" />
        )}

        {/* Layered gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1f14]/85 via-[#1a3d2b]/60 to-[#0a1f14]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f14]/70 via-transparent to-[#0a1f14]/20" />

        {/* Decorative route lines & pins */}
        <CtaDecor />

        {/* Content */}
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-24 w-full">
          <div className="max-w-2xl">
            {/* Label */}
            <span
              className={`inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-sm font-semibold tracking-widest text-[#c4a35a] uppercase backdrop-blur-sm transition-all duration-700 ${ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              🌿 Jharkhand Awaits
            </span>

            {/* Main heading */}
            <h2
              id="cta-heading"
              className={`mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight transition-all duration-700 delay-100 ${ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              Ready to Explore{' '}
              <span className="text-[#c4a35a]">Jharkhand?</span>
            </h2>

            {/* Subtitle */}
            <p
              className={`mt-5 text-lg sm:text-xl text-white/80 leading-relaxed max-w-xl transition-all duration-700 delay-200 ${ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              Plan smarter, travel responsibly, and discover authentic experiences
              powered by AI, GIS, and local communities.
            </p>

            {/* CTA buttons */}
            <div
              className={`mt-10 flex flex-wrap gap-4 transition-all duration-700 delay-300 ${ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <button
                id="footer-cta-plan-btn"
                onClick={onStartPlanning}
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-[#c4a35a] hover:bg-[#b8923f] active:bg-[#9e7d35] text-[#0a1f14] font-bold text-base px-8 py-4 shadow-[0_8px_32px_rgba(196,163,90,0.35)] hover:shadow-[0_12px_40px_rgba(196,163,90,0.45)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span className="text-xl">🤖</span>
                Start Planning My Trip
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button
                id="footer-cta-map-btn"
                onClick={onExploreMap}
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/30 hover:border-white/50 text-white font-bold text-base px-8 py-4 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <span className="text-xl">🗺️</span>
                Explore Interactive Map
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          STATISTICS STRIP
      ══════════════════════════════════════════════════════════════════════════ */}
      <div
        ref={statsRef}
        className="bg-white border-y border-[#ebe4d6]"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-x divide-[#ebe4d6]">
            {STATS.map((stat) => (
              <StatItem key={stat.id} stat={stat} active={statsVisible} />
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          PREMIUM FOOTER
      ══════════════════════════════════════════════════════════════════════════ */}
      <footer
        id="site-footer"
        aria-label="Site footer"
        className="bg-[#0a1f14] text-white"
      >
        {/* Top section */}
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-12 xl:gap-20">

            {/* ── Brand column ── */}
            <div className="space-y-6">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <img src="/yatren-logo.svg" alt="YATREN logo" className="h-14 w-auto rounded-full bg-white/10 p-1" />
              </div>

              {/* Description */}
              <p className="text-sm text-white/60 leading-relaxed max-w-xs">
                Discover waterfalls, forests, heritage, culture, local experiences,
                and sustainable tourism across the heart of India's forest state.
              </p>

              {/* Social links */}
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.id}
                    id={`footer-social-${s.id}`}
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onSocialClick?.(s.id)}
                    className="w-9 h-9 rounded-xl bg-white/08 hover:bg-[#c4a35a]/20 border border-white/10 hover:border-[#c4a35a]/40 flex items-center justify-center text-white/60 hover:text-[#c4a35a] transition-all duration-200"
                  >
                    <SocialIcon icon={s.icon} />
                  </a>
                ))}
              </div>

              {/* Newsletter */}
              <div className="rounded-2xl bg-white/05 border border-white/10 p-5">
                <p className="text-sm font-bold text-white mb-0.5">Stay Updated</p>
                <p className="text-xs text-white/50 mb-4 leading-relaxed">
                  Travel inspiration, local events, cultural festivals &amp; eco-tourism updates.
                </p>
                {subscribed ? (
                  <div className="flex items-center gap-2 text-[#c4a35a] text-sm font-semibold">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Thanks! You're subscribed.
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex gap-2">
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="flex-1 min-w-0 rounded-xl bg-white/08 border border-white/15 focus:border-[#c4a35a]/60 focus:outline-none px-3 py-2 text-sm text-white placeholder-white/30 transition-colors duration-200"
                    />
                    <button
                      id="footer-newsletter-submit"
                      type="submit"
                      className="flex-shrink-0 rounded-xl bg-[#c4a35a] hover:bg-[#b8923f] text-[#0a1f14] text-sm font-bold px-4 py-2 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* ── Link columns + Emergency ── */}
            <div className="space-y-10">
              {/* Nav columns */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                {FOOTER_COLUMNS.map((col) => (
                  <div key={col.heading}>
                    <h3 className="text-xs font-bold tracking-widest uppercase text-[#c4a35a] mb-4">
                      {col.heading}
                    </h3>
                    <ul className="space-y-2.5">
                      {col.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            onClick={(e) => { e.preventDefault(); onNavLink?.(link.href) }}
                            className="text-sm text-white/55 hover:text-white transition-colors duration-200 leading-tight"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Emergency card */}
              <div className="rounded-2xl border border-red-900/40 bg-red-950/30 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl">🚨</span>
                  <span className="text-sm font-bold text-red-300">Emergency Assistance</span>
                  <span className="ml-auto text-xs text-red-400/60 border border-red-900/40 rounded-full px-2 py-0.5">24/7</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {EMERGENCY_CONTACTS.map((c) => (
                    <button
                      key={c.label}
                      id={`footer-emergency-${c.label.toLowerCase()}`}
                      onClick={() => onEmergency?.(c.label)}
                      className="group flex flex-col items-center gap-1.5 rounded-xl bg-red-950/40 hover:bg-red-900/50 border border-red-900/30 hover:border-red-700/50 py-3 px-2 transition-all duration-200"
                    >
                      <span className="text-2xl">{c.icon}</span>
                      <span className="text-xs font-semibold text-red-300 group-hover:text-red-200">{c.label}</span>
                      <span className="text-xs font-bold text-white/70">{c.number}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="border-t border-white/08">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white/40">
              &copy; 2026 YATREN. Crafted with care for Jharkhand.
            </p>
            <nav aria-label="Footer legal links" className="flex flex-wrap gap-x-4 gap-y-1 justify-center">
              {BOTTOM_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); onNavLink?.(l.href) }}
                  className="text-xs text-white/35 hover:text-white/70 transition-colors duration-200"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </>
  )
}
