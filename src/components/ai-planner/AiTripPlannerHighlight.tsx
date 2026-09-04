import { useState } from 'react'
import { ItineraryPreview } from './ItineraryPreview'
import { PlannerBackdrop } from './PlannerBackdrop'
import {
  BUDGET_STEPS,
  DURATION_OPTIONS,
  INTEREST_OPTIONS,
  TRAVEL_STYLES,
  type DurationId,
  type InterestId,
  type TravelStyleId,
} from './plannerConfig'

export interface AiTripPlannerHighlightProps {
  onStartPlanning?: () => void
  onSeeHowItWorks?: () => void
  onGenerate?: (plan: {
    duration: DurationId
    interests: InterestId[]
    budgetIndex: number
    travelStyle: TravelStyleId
  }) => void
}

export function AiTripPlannerHighlight({
  onStartPlanning,
  onSeeHowItWorks,
  onGenerate,
}: AiTripPlannerHighlightProps) {
  const [duration, setDuration] = useState<DurationId>('3')
  const [interests, setInterests] = useState<InterestId[]>([
    'waterfalls',
    'nature',
    'culture',
  ])
  const [budgetIndex, setBudgetIndex] = useState(1)
  const [travelStyle, setTravelStyle] = useState<TravelStyleId>('friends')
  const [generating, setGenerating] = useState(false)
  const [generated, setGenerated] = useState(true)

  const toggleInterest = (id: InterestId) => {
    setInterests((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )
  }

  const handleGenerate = () => {
    setGenerating(true)
    setGenerated(false)
    onGenerate?.({ duration, interests, budgetIndex, travelStyle })
    window.setTimeout(() => {
      setGenerating(false)
      setGenerated(true)
    }, 1100)
  }

  return (
    <section
      aria-labelledby="ai-planner-heading"
      className="relative overflow-hidden bg-gradient-to-b from-beige-50 via-white to-beige-50 py-16 sm:py-20 lg:py-24"
    >
      <PlannerBackdrop />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest-700">
            🤖 AI-Powered Travel Planning
          </p>
          <h2
            id="ai-planner-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-forest-900 sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
          >
            Your Perfect Jharkhand Trip, Planned by AI
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-earth-600/85 sm:text-lg">
            Build a personalized itinerary based on your interests, budget,
            duration, travel style, and preferred destinations.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-8">
          {/* Planner inputs */}
          <div className="rounded-[24px] border border-beige-200 bg-white/85 p-5 shadow-[0_16px_48px_rgba(26,61,43,0.08)] backdrop-blur-md sm:p-6 lg:p-7">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-semibold text-forest-900">Plan Your Journey</h3>
              <span className="rounded-full bg-forest-900/5 px-2.5 py-1 text-[11px] font-medium text-forest-800">
                GIS-ready
              </span>
            </div>

            <div className="mt-6">
              <p className="text-sm font-medium text-forest-900">How many days?</p>
              <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
                {DURATION_OPTIONS.map((option) => {
                  const active = duration === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setDuration(option.id)}
                      className={[
                        'shrink-0 rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200',
                        active
                          ? 'bg-forest-800 text-white shadow-sm'
                          : 'bg-beige-50 text-earth-700 ring-1 ring-beige-200 hover:bg-beige-100',
                      ].join(' ')}
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-medium text-forest-900">
                What do you want to experience?
              </p>
              <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
                {INTEREST_OPTIONS.map((option) => {
                  const active = interests.includes(option.id)
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleInterest(option.id)}
                      className={[
                        'inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200',
                        active
                          ? 'bg-forest-800 text-white shadow-sm'
                          : 'bg-beige-50 text-earth-700 ring-1 ring-beige-200 hover:bg-beige-100',
                      ].join(' ')}
                    >
                      <span aria-hidden="true">{option.emoji}</span>
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-forest-900">What's your budget?</p>
                <span className="text-sm font-semibold text-forest-800">
                  {BUDGET_STEPS[budgetIndex].label}
                </span>
              </div>
              <label className="mt-3 block">
                <span className="sr-only">Budget range</span>
                <input
                  type="range"
                  min={0}
                  max={BUDGET_STEPS.length - 1}
                  step={1}
                  value={budgetIndex}
                  onChange={(event) => setBudgetIndex(Number(event.target.value))}
                  className="ai-budget-slider w-full"
                />
              </label>
              <div className="mt-1 flex justify-between text-[11px] text-earth-600/60">
                <span>₹2,000</span>
                <span>₹30,000+</span>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-medium text-forest-900">Travel style</p>
              <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
                {TRAVEL_STYLES.map((option) => {
                  const active = travelStyle === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setTravelStyle(option.id)}
                      className={[
                        'inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200',
                        active
                          ? 'bg-forest-800 text-white shadow-sm'
                          : 'bg-beige-50 text-earth-700 ring-1 ring-beige-200 hover:bg-beige-100',
                      ].join(' ')}
                    >
                      <span aria-hidden="true">{option.emoji}</span>
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              disabled={generating}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-forest-800 px-5 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(26,61,43,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-700 disabled:cursor-wait disabled:hover:translate-y-0"
            >
              {generating ? (
                <>
                  <span className="ai-pulse-dot h-2.5 w-2.5 rounded-full bg-gold-400" />
                  Generating itinerary…
                </>
              ) : (
                <>
                  <span aria-hidden="true">✨</span>
                  Generate My Itinerary
                </>
              )}
            </button>
          </div>

          <ItineraryPreview visible={generated} generating={generating} />
        </div>

        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={onSeeHowItWorks}
            className="text-sm font-medium text-earth-600/80 transition-colors hover:text-forest-800"
          >
            See How AI Planning Works
          </button>
          <button
            type="button"
            onClick={onStartPlanning}
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-5 py-3 text-sm font-semibold text-forest-950 shadow-[0_8px_24px_rgba(196,163,90,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-400"
          >
            <span aria-hidden="true">🤖</span>
            Start Planning My Trip
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}
