import { getEcoScoreLabel } from './destinationsConfig'

export interface EcoScoreBadgeProps {
  score: number
  className?: string
  showProgress?: boolean
}

const SCORE_STYLES = {
  Excellent: {
    bar: 'bg-forest-600',
    badge: 'bg-forest-900/6 text-forest-800 ring-forest-600/20',
    dot: 'bg-forest-600',
  },
  Good: {
    bar: 'bg-gold-500',
    badge: 'bg-gold-500/10 text-earth-800 ring-gold-500/25',
    dot: 'bg-gold-500',
  },
  Improving: {
    bar: 'bg-earth-600/70',
    badge: 'bg-earth-600/8 text-earth-700 ring-earth-600/20',
    dot: 'bg-earth-600',
  },
} as const

export function EcoScoreBadge({
  score,
  className = '',
  showProgress = true,
}: EcoScoreBadgeProps) {
  const label = getEcoScoreLabel(score)
  const styles = SCORE_STYLES[label]

  return (
    <div className={`inline-flex flex-col gap-1.5 ${className}`}>
      <span
        className={[
          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset',
          styles.badge,
        ].join(' ')}
      >
        <span aria-hidden="true">🌿</span>
        <span>{score}</span>
        <span className="font-medium opacity-80">{label}</span>
      </span>

      {showProgress && (
        <div
          className="h-1 w-full overflow-hidden rounded-full bg-beige-200"
          role="progressbar"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Eco score ${score} out of 100 — ${label}`}
        >
          <div
            className={['h-full rounded-full transition-all duration-500', styles.bar].join(' ')}
            style={{ width: `${score}%` }}
          />
        </div>
      )}
    </div>
  )
}
