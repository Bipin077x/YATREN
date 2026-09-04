import { useEffect, useRef, useState } from 'react'
import {
  HERO_SEARCH_SUGGESTIONS,
  SUGGESTION_TYPE_LABELS,
  type SearchSuggestion,
} from './heroConfig'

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

function LocationPinIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6C3.5 9.5 8 14.5 8 14.5C8 14.5 12.5 9.5 12.5 6C12.5 3.5 10.5 1.5 8 1.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="6" r="1.75" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  )
}

export interface HeroSearchProps {
  className?: string
  onSearch?: (query: string) => void
  onSelectSuggestion?: (suggestion: SearchSuggestion) => void
}

export function HeroSearch({
  className = '',
  onSearch,
  onSelectSuggestion,
}: HeroSearchProps) {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [highlightIndex, setHighlightIndex] = useState(-1)
  const containerRef = useRef<HTMLDivElement>(null)

  const filteredSuggestions = query.trim()
    ? HERO_SEARCH_SUGGESTIONS.filter(
        (item) =>
          item.name.toLowerCase().includes(query.toLowerCase()) ||
          item.region.toLowerCase().includes(query.toLowerCase()),
      )
    : HERO_SEARCH_SUGGESTIONS

  const showDropdown = isFocused && filteredSuggestions.length > 0

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsFocused(false)
        setHighlightIndex(-1)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    onSearch?.(query)
    setIsFocused(false)
  }

  const selectSuggestion = (suggestion: SearchSuggestion) => {
    setQuery(suggestion.name)
    onSelectSuggestion?.(suggestion)
    setIsFocused(false)
    setHighlightIndex(-1)
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!showDropdown) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setHighlightIndex((index) =>
        index < filteredSuggestions.length - 1 ? index + 1 : 0,
      )
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setHighlightIndex((index) =>
        index > 0 ? index - 1 : filteredSuggestions.length - 1,
      )
    } else if (event.key === 'Enter' && highlightIndex >= 0) {
      event.preventDefault()
      selectSuggestion(filteredSuggestions[highlightIndex])
    } else if (event.key === 'Escape') {
      setIsFocused(false)
      setHighlightIndex(-1)
    }
  }

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <form
        onSubmit={handleSubmit}
        className={[
          'flex items-center gap-2 rounded-[var(--radius-navbar)] border bg-white/95 p-2 shadow-[0_8px_40px_rgba(10,31,20,0.18)] backdrop-blur-sm transition-all duration-300 sm:gap-3 sm:p-2.5',
          isFocused
            ? 'border-forest-500/40 ring-2 ring-forest-600/15'
            : 'border-white/60',
        ].join(' ')}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2.5 pl-2 sm:pl-3">
          <SearchIcon className="h-5 w-5 shrink-0 text-forest-700/60" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => setIsFocused(true)}
            onKeyDown={handleKeyDown}
            placeholder="🔍 Where do you want to explore?"
            aria-label="Search destinations"
            aria-expanded={showDropdown}
            aria-autocomplete="list"
            aria-controls="hero-search-suggestions"
            className="min-w-0 flex-1 bg-transparent text-sm text-forest-900 placeholder:text-earth-600/50 focus:outline-none sm:text-base"
          />
        </div>

        <button
          type="submit"
          className="shrink-0 rounded-xl bg-forest-800 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-700 hover:shadow-lg active:translate-y-0 sm:px-6 sm:py-3"
        >
          Search
        </button>
      </form>

      {showDropdown && (
        <ul
          id="hero-search-suggestions"
          role="listbox"
          aria-label="Destination suggestions"
          className="absolute left-0 right-0 top-[calc(100%+10px)] z-20 overflow-hidden rounded-[var(--radius-navbar)] border border-beige-200 bg-white py-2 shadow-[0_12px_48px_rgba(10,31,20,0.16)] animate-hero-dropdown"
        >
          <li className="px-4 pb-2 pt-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-earth-600/60">
              Popular in Jharkhand
            </span>
          </li>
          {filteredSuggestions.map((suggestion, index) => (
            <li key={suggestion.id} role="option" aria-selected={highlightIndex === index}>
              <button
                type="button"
                className={[
                  'flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors duration-150',
                  highlightIndex === index
                    ? 'bg-forest-900/5'
                    : 'hover:bg-beige-50',
                ].join(' ')}
                onMouseEnter={() => setHighlightIndex(index)}
                onClick={() => selectSuggestion(suggestion)}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-900/5 text-forest-700">
                  <LocationPinIcon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-forest-900">
                    {suggestion.name}
                  </span>
                  <span className="block truncate text-xs text-earth-600/70">
                    {suggestion.region} · {SUGGESTION_TYPE_LABELS[suggestion.type]}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
