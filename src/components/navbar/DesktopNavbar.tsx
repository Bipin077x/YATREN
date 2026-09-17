import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BrandLogo } from './BrandLogo'
import {
  LANGUAGES,
  NAV_ITEMS,
  type LanguageCode,
  type NavItemId,
} from './navConfig'
import { useScrollNavbar } from '../../hooks/useScrollNavbar'

export interface DesktopNavbarProps {
  activeItem?: NavItemId
  userName?: string
  userAvatarUrl?: string
  notificationCount?: number
  language?: LanguageCode
  isAuthenticated?: boolean
  userRoles?: string[]
  onNavigate?: (href: string) => void
  onSOS?: () => void
}

function ChevronDown({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 4.5L6 7.5L9 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SearchIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M13.5 13.5L17 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function GlobeIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M2.5 10H17.5M10 2.5C12 5 12.8 7.4 12.8 10C12.8 12.6 12 15 10 17.5M10 2.5C8 5 7.2 7.4 7.2 10C7.2 12.6 8 15 10 17.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function BellIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 3.5C7.5 3.5 5.8 5.4 5.8 8V11.2L4 14H16L14.2 11.2V8C14.2 5.4 12.5 3.5 10 3.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 14C8.7 15.1 9.3 16 10 16C10.7 16 11.3 15.1 11.5 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function DesktopNavbar({
  activeItem = 'home',
  userName = 'Priya Sharma',
  userAvatarUrl,
  notificationCount = 3,
  language = 'en',
  isAuthenticated = false,
  userRoles = [],
  onNavigate,
  onSOS,
}: DesktopNavbarProps) {
  const { t, i18n } = useTranslation()
  const isScrolled = useScrollNavbar()
  const [languageOpen, setLanguageOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const languageRef = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  const currentLanguageCode = i18n.language || language || 'en'
  const selectedLanguage =
    LANGUAGES.find((item) => item.code === currentLanguageCode) ?? LANGUAGES[0]

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        languageRef.current &&
        !languageRef.current.contains(event.target as Node)
      ) {
        setLanguageOpen(false)
      }
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false)
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node)
      ) {
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleNavClick = (href: string, event: React.MouseEvent) => {
    event.preventDefault()
    onNavigate?.(href)
  }

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out',
        isScrolled
          ? 'bg-beige-50/98 shadow-[0_4px_24px_rgba(26,61,43,0.08)] backdrop-blur-md border-b border-beige-200/80'
          : 'bg-white/55 backdrop-blur-xl border-b border-white/30 shadow-[0_2px_16px_rgba(26,61,43,0.04)]',
      ].join(' ')}
    >
      <nav
        className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-3 px-4 xl:gap-4 xl:px-6 2xl:px-8"
        aria-label="Main navigation"
      >
        {/* Mobile Hamburger (visible < lg) */}
        <div className="flex lg:hidden shrink-0 items-center mr-2" ref={mobileMenuRef}>
          <button
            type="button"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen)
              setProfileOpen(false)
              setLanguageOpen(false)
            }}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-earth-700 transition-colors hover:bg-forest-900/5 hover:text-forest-800"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
              {mobileMenuOpen ? (
                <>
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </>
              ) : (
                <>
                  <path d="M4 12h16" />
                  <path d="M4 6h16" />
                  <path d="M4 18h16" />
                </>
              )}
            </svg>
          </button>
          
          {mobileMenuOpen && (
            <div className="absolute top-[calc(100%+8px)] left-4 right-4 bg-white rounded-2xl border border-beige-200 shadow-xl overflow-hidden py-2 z-50 max-h-[80vh] overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const isActive = item.id === activeItem
                return (
                  <button
                    key={item.id}
                    className={[
                      'w-full flex items-center gap-3 px-6 py-3 text-left transition-colors',
                      isActive ? 'bg-forest-50/50 text-forest-800 font-bold' : 'text-earth-700 hover:bg-beige-50'
                    ].join(' ')}
                    onClick={(e) => {
                      setMobileMenuOpen(false)
                      handleNavClick(item.href, e as any)
                    }}
                  >
                    <span className="text-xl">{item.emoji}</span>
                    <span className="text-base">{t(`nav.${item.id}`, item.label)}</span>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Brand */}
        <a
          href="/"
          className="group flex shrink-0 items-center gap-2.5 rounded-[var(--radius-navbar)] py-1 pr-2 transition-opacity hover:opacity-90"
          onClick={(event) => handleNavClick('/', event)}
        >
          <div className="relative flex items-center h-10 sm:h-12">
            <img src="/yatren-logo.svg" alt="YATREN logo" className="h-full w-auto object-contain" />
          </div>
        </a>

        {/* Main Navigation (Hidden on mobile) */}
        <ul className="mx-auto hidden lg:flex min-w-0 flex-1 items-center justify-center gap-0.5 lg:gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activeItem
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={item.href}
                  title={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => handleNavClick(item.href, event)}
                  className={[
                    'group relative flex items-center gap-1 rounded-xl px-1.5 py-2 text-[12px] font-medium transition-all duration-200 lg:px-2 lg:text-[13px] xl:gap-1.5 xl:px-2.5 xl:text-sm',
                    isActive
                      ? 'text-forest-800'
                      : 'text-earth-700/75 hover:text-forest-700',
                  ].join(' ')}
                >
                  <span
                    className="text-[13px] leading-none transition-transform duration-200 group-hover:scale-110 lg:text-sm xl:text-base"
                    aria-hidden="true"
                  >
                    {item.emoji}
                  </span>
                  <span className="whitespace-nowrap">
                    <span className="hidden xl:inline">{t(`nav.${item.id}`, item.label)}</span>
                    <span className="xl:hidden">{t(`nav.${item.id}-short`, item.shortLabel)}</span>
                  </span>
                  {isActive && (
                    <span
                      className="absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-forest-700/80"
                      aria-hidden="true"
                    />
                  )}
                  {!isActive && (
                    <span
                      className="absolute inset-x-2 -bottom-0.5 h-[2px] scale-x-0 rounded-full bg-forest-600/40 transition-transform duration-200 group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Utility Controls + SOS */}
        <div className="flex shrink-0 items-center gap-1 lg:gap-1.5">
          {/* Search */}
          <button
            type="button"
            aria-label="Search"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-earth-700/70 transition-all duration-200 hover:bg-forest-900/5 hover:text-forest-800"
          >
            <SearchIcon className="h-[18px] w-[18px]" />
          </button>

          {/* Language */}
          <div ref={languageRef} className="relative">
            <button
              type="button"
              aria-label="Select language"
              aria-expanded={languageOpen}
              aria-haspopup="listbox"
              onClick={() => {
                setLanguageOpen((open) => !open)
                setProfileOpen(false)
              }}
              className={[
                'flex h-9 items-center gap-1 rounded-xl px-2 text-earth-700/70 transition-all duration-200 hover:bg-forest-900/5 hover:text-forest-800',
                languageOpen ? 'bg-forest-900/5 text-forest-800' : '',
              ].join(' ')}
            >
              <GlobeIcon className="h-[18px] w-[18px]" />
              <span className="hidden text-xs font-semibold uppercase tracking-wide min-[1200px]:inline">
                {selectedLanguage.code}
              </span>
              <ChevronDown
                className={[
                  'h-3 w-3 transition-transform duration-200',
                  languageOpen ? 'rotate-180' : '',
                ].join(' ')}
              />
            </button>

            {languageOpen && (
              <div
                role="listbox"
                aria-label="Languages"
                className="absolute right-0 top-[calc(100%+8px)] min-w-[168px] overflow-hidden rounded-[var(--radius-navbar)] border border-beige-200 bg-white py-1.5 shadow-[0_8px_32px_rgba(26,61,43,0.12)]"
              >
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    role="option"
                    aria-selected={lang.code === language}
                    className={[
                      'flex w-full items-center justify-between gap-3 px-3.5 py-2 text-left text-sm transition-colors duration-150',
                      lang.code === currentLanguageCode
                        ? 'bg-forest-900/5 font-medium text-forest-800'
                        : 'text-earth-700 hover:bg-beige-100',
                    ].join(' ')}
                    onClick={() => {
                      i18n.changeLanguage(lang.code)
                      setLanguageOpen(false)
                    }}
                  >
                    <span>{lang.label}</span>
                    <span className="text-xs text-earth-600/70">{lang.native}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Notifications */}
          <button
            type="button"
            aria-label={`Notifications${notificationCount > 0 ? `, ${notificationCount} unread` : ''}`}
            className="relative flex h-9 w-9 items-center justify-center rounded-xl text-earth-700/70 transition-all duration-200 hover:bg-forest-900/5 hover:text-forest-800"
          >
            <BellIcon className="h-[18px] w-[18px]" />
            {notificationCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-sos-500 px-0.5 text-[9px] font-bold leading-none text-white ring-2 ring-white">
                {notificationCount > 9 ? '9+' : notificationCount}
              </span>
            )}
          </button>

          {/* Profile or Login/Register */}
          {isAuthenticated ? (
            <div ref={profileRef} className="relative">
              <button
                type="button"
                aria-label="Account menu"
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                onClick={() => {
                  setProfileOpen((open) => !open)
                  setLanguageOpen(false)
                }}
                className={[
                  'flex h-9 max-w-[140px] items-center gap-2 rounded-xl pl-1 pr-2 transition-all duration-200 hover:bg-forest-900/5',
                  profileOpen ? 'bg-forest-900/5' : '',
                ].join(' ')}
              >
                <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full ring-2 ring-gold-400/40">
                  {userAvatarUrl ? (
                    <img
                      src={userAvatarUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-forest-700 to-forest-900 text-[11px] font-semibold text-white">
                      {userName
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)}
                    </div>
                  )}
                </div>
                <span className="hidden truncate text-xs font-medium text-forest-900 min-[1280px]:inline">
                  {userName.split(' ')[0]}
                </span>
                <ChevronDown
                  className={[
                    'hidden h-3 w-3 shrink-0 text-earth-600 min-[1280px]:block',
                    profileOpen ? 'rotate-180' : '',
                  ].join(' ')}
                />
              </button>

              {profileOpen && (
                <div
                  role="menu"
                  aria-label="Account"
                  className="absolute right-0 top-[calc(100%+8px)] min-w-[220px] overflow-hidden rounded-[var(--radius-navbar)] border border-beige-200 bg-white py-1.5 shadow-[0_8px_32px_rgba(26,61,43,0.12)]"
                >
                  {/* Traveler Section — always visible */}
                  {[
                    { label: 'My Profile', href: '/profile' },
                    { label: 'My Trips', href: '/my-trips' },
                    { label: 'Saved Places', href: '/saved' },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      role="menuitem"
                      className="flex w-full px-3.5 py-2 text-left text-sm text-earth-700 transition-colors duration-150 hover:bg-beige-100 hover:text-forest-800"
                      onClick={() => {
                        setProfileOpen(false)
                        if (onNavigate) onNavigate(item.href)
                      }}
                    >
                      {item.label}
                    </button>
                  ))}

                  {/* Divider */}
                  <div className="my-1.5 h-px bg-beige-200" />

                  {/* Provider Upsell — shown if user does NOT have HOST role */}
                  {!userRoles.includes('HOST') && !userRoles.includes('ADMIN') && (
                    <>
                      <button
                        type="button"
                        role="menuitem"
                        className="flex w-full px-3.5 py-2 text-left text-sm text-forest-700 font-medium transition-colors duration-150 hover:bg-beige-100"
                        onClick={() => {
                          setProfileOpen(false)
                          if (onNavigate) onNavigate('/apply/property')
                        }}
                      >
                        🏡 List Your Property
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        className="flex w-full px-3.5 py-2 text-left text-sm text-forest-700 font-medium transition-colors duration-150 hover:bg-beige-100"
                        onClick={() => {
                          setProfileOpen(false)
                          if (onNavigate) onNavigate('/apply/experience')
                        }}
                      >
                        🧭 Become a Local Host
                      </button>
                      <div className="my-1.5 h-px bg-beige-200" />
                    </>
                  )}

                  {/* Host Section — shown if HOST role */}
                  {userRoles.includes('HOST') && (
                    <>
                      <button
                        type="button"
                        role="menuitem"
                        className="flex w-full px-3.5 py-2 text-left text-sm font-medium text-forest-800 transition-colors duration-150 hover:bg-beige-100"
                        onClick={() => {
                          setProfileOpen(false)
                          if (onNavigate) onNavigate('/host-dashboard')
                        }}
                      >
                        📊 Host Dashboard
                      </button>
                      <div className="my-1.5 h-px bg-beige-200" />
                    </>
                  )}

                  {/* Admin Section — shown if ADMIN role */}
                  {userRoles.includes('ADMIN') && (
                    <>
                      <button
                        type="button"
                        role="menuitem"
                        className="flex w-full px-3.5 py-2 text-left text-sm font-medium text-forest-800 transition-colors duration-150 hover:bg-beige-100"
                        onClick={() => {
                          setProfileOpen(false)
                          if (onNavigate) onNavigate('/admin')
                        }}
                      >
                        🛡️ Admin Dashboard
                      </button>
                      <div className="my-1.5 h-px bg-beige-200" />
                    </>
                  )}

                  {/* Settings & Sign Out — always visible */}
                  <button
                    type="button"
                    role="menuitem"
                    className="flex w-full px-3.5 py-2 text-left text-sm text-earth-700 transition-colors duration-150 hover:bg-beige-100 hover:text-forest-800"
                    onClick={() => {
                      setProfileOpen(false)
                      if (onNavigate) onNavigate('/profile?tab=settings')
                    }}
                  >
                    Settings
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    className="flex w-full px-3.5 py-2 text-left text-sm text-red-600 transition-colors duration-150 hover:bg-red-50"
                    onClick={async () => {
                      setProfileOpen(false)
                      const { supabase } = await import('../../lib/supabase')
                      await supabase.auth.signOut()
                      if (onNavigate) onNavigate('/home')
                    }}
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 pl-2">
              <button
                type="button"
                onClick={() => onNavigate?.('/auth')}
                className="hidden xl:inline-block px-3 py-1.5 text-sm font-semibold text-earth-700 hover:text-forest-800 transition-colors"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => onNavigate?.('/auth')}
                className="px-4 py-1.5 text-sm font-bold text-white bg-forest-700 hover:bg-forest-800 rounded-xl transition-all shadow-sm"
              >
                Register
              </button>
            </div>
          )}

          {/* Divider */}
          <div
            className="mx-0.5 hidden h-6 w-px bg-beige-200 min-[1100px]:block"
            aria-hidden="true"
          />

          {/* SOS */}
          <button
            type="button"
            title="Emergency Assistance"
            aria-label="Emergency Assistance — SOS"
            onClick={onSOS}
            className="sos-pulse ml-0.5 flex shrink-0 items-center gap-1.5 rounded-full bg-sos-500 px-3 py-2 text-xs font-bold tracking-wide text-white transition-all duration-200 hover:bg-sos-600 min-[1100px]:px-4 min-[1100px]:text-sm"
          >
            <span aria-hidden="true">🚨</span>
            <span>SOS</span>
          </button>
        </div>
      </nav>
    </header>
  )
}
