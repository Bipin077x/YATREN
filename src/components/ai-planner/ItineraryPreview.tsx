import { SAMPLE_ITINERARY, SMART_BADGES } from './plannerConfig'

export interface ItineraryPreviewProps {
  visible: boolean
  generating: boolean
}

export function ItineraryPreview({ visible, generating }: ItineraryPreviewProps) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[24px] border border-beige-200/80 bg-white/90 p-5 shadow-[0_16px_48px_rgba(26,61,43,0.08)] backdrop-blur-md sm:p-6 lg:p-7">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-500">
            ✨ Your AI-Generated Journey
          </p>
          <p className="mt-1 text-sm text-earth-600/75">3-day nature & culture circuit</p>
        </div>
        <span
          className={[
            'shrink-0 rounded-full bg-forest-900/6 px-2.5 py-1 text-[11px] font-semibold text-forest-800 ring-1 ring-forest-700/10',
            visible ? 'animate-ai-fade' : 'opacity-0',
          ].join(' ')}
        >
          AI Confidence: 94%
        </span>
      </div>

      <div className="relative mt-6 flex-1">
        <svg
          className="absolute left-[15px] top-3 h-[calc(100%-24px)] w-2 overflow-visible"
          aria-hidden="true"
        >
          <line
            x1="4"
            y1="0"
            x2="4"
            y2="100%"
            className={visible ? 'ai-route-line' : 'opacity-0'}
            stroke="#c4a35a"
            strokeWidth="2"
            strokeDasharray="4 6"
          />
        </svg>

        <ol className="space-y-3">
          {SAMPLE_ITINERARY.map((day, index) => (
            <li
              key={day.day}
              className={[
                'ai-itinerary-card group relative rounded-2xl border border-beige-200 bg-beige-50/70 p-4 pl-11 transition-all duration-300 hover:-translate-y-0.5 hover:border-beige-200 hover:bg-white hover:shadow-[0_10px_28px_rgba(26,61,43,0.08)]',
                visible ? 'animate-ai-card' : 'opacity-0 translate-y-3',
              ].join(' ')}
              style={{ animationDelay: visible ? `${180 + index * 160}ms` : '0ms' }}
            >
              <span className="absolute left-3 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-forest-800 text-[11px] font-bold text-white">
                {day.day}
              </span>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-earth-600/60">
                Day {day.day}
              </p>
              <h4 className="mt-1 text-sm font-semibold leading-snug text-forest-900 sm:text-base">
                {day.title}
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {day.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[11px] font-medium text-earth-700 ring-1 ring-beige-200"
                  >
                    <span aria-hidden="true">{tag.emoji}</span>
                    {tag.label}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div
        className={[
          'mt-5 flex flex-wrap gap-2',
          visible ? 'animate-ai-fade' : 'opacity-0',
        ].join(' ')}
        style={{ animationDelay: visible ? '720ms' : '0ms' }}
      >
        {SMART_BADGES.map((badge) => (
          <span
            key={badge.id}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-medium text-forest-800 ring-1 ring-forest-700/10"
          >
            <span aria-hidden="true">{badge.emoji}</span>
            {badge.label}
          </span>
        ))}
      </div>

      <div
        className={[
          'mt-4 rounded-2xl border border-beige-200 bg-forest-900/[0.03] px-4 py-3',
          visible ? 'animate-ai-fade' : 'opacity-0',
        ].join(' ')}
        style={{ animationDelay: visible ? '860ms' : '0ms' }}
      >
        <div className="flex gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest-800 text-sm text-white">
            🤖
          </span>
          <p className="text-sm leading-relaxed text-earth-700">
            “I selected these destinations based on your interest in nature and
            culture while keeping your trip within budget.”
          </p>
        </div>
      </div>

      {generating && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-[2px]">
          <div className="flex items-center gap-3 rounded-full border border-beige-200 bg-white px-4 py-2 text-sm font-medium text-forest-800 shadow-sm">
            <span className="ai-pulse-dot h-2.5 w-2.5 rounded-full bg-forest-600" />
            Composing your itinerary…
          </div>
        </div>
      )}
    </div>
  )
}
