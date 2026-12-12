import type { TimeReach } from '../types/artwork'

const OPTIONS: { value: TimeReach; label: string }[] = [
  { value: 'creation', label: 'Creation year' },
  { value: '1', label: '±1 year' },
  { value: '2', label: '±2 years' },
  { value: '5', label: '±5 years' },
]

interface TimeReachSelectorProps {
  value: TimeReach
  onChange: (value: TimeReach) => void
}

export function TimeReachSelector({ value, onChange }: TimeReachSelectorProps) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="mr-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
        Time reach
      </span>
      {OPTIONS.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={active}
            className={[
              'rounded-sm border px-2.5 py-1 text-[12.5px] transition-colors duration-200',
              active
                ? 'border-ink/20 bg-paper text-ink'
                : 'border-transparent text-ink-soft hover:border-rule hover:bg-paper/60',
            ].join(' ')}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
