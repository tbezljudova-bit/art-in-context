import type { ChapterId, ThemeId, TimeReach } from '../types/artwork'

const CHAPTERS: { id: ChapterId; label: string }[] = [
  { id: 'studio', label: 'Studio Process' },
  { id: 'artist', label: "Artist's Life" },
  { id: 'politics', label: 'Politics & Power' },
  { id: 'world', label: 'Culture & World' },
]

const REACH: { value: TimeReach; label: string }[] = [
  { value: 'creation', label: 'Creation year' },
  { value: '1', label: '±1 yr' },
  { value: '2', label: '±2 yrs' },
  { value: '5', label: '±5 yrs' },
]

interface ChapterRailProps {
  chapter: ChapterId
  onChapter: (chapter: ChapterId) => void
  reach: TimeReach
  onReach: (reach: TimeReach) => void
  stepLabel: string
  onPrev: () => void
  onNext: () => void
  canPrev: boolean
  canNext: boolean
}

export function ChapterRail({
  chapter,
  onChapter,
  reach,
  onReach,
  stepLabel,
  onPrev,
  onNext,
  canPrev,
  canNext,
}: ChapterRailProps) {
  return (
    <div className="space-y-3 border-b border-rule pb-4">
      <div className="flex flex-wrap gap-1.5">
        {CHAPTERS.map((item) => {
          const active = item.id === chapter
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChapter(item.id)}
              className={[
                'rounded-sm border px-2.5 py-1.5 text-[12px] transition',
                active
                  ? 'border-amber/45 bg-amber-soft text-amber'
                  : 'border-rule-strong text-ivory-muted hover:border-rule-strong hover:text-ivory-soft',
              ].join(' ')}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory-muted">
          Time
        </span>
        {REACH.map((item) => {
          const active = item.value === reach
          return (
            <button
              key={item.value}
              type="button"
              onClick={() => onReach(item.value)}
              className={[
                'rounded-sm border px-2 py-1 text-[11.5px] transition',
                active
                  ? 'border-ivory/25 bg-elevated text-ivory'
                  : 'border-transparent text-ivory-muted hover:text-ivory-soft',
              ].join(' ')}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-[12px] text-ivory-muted">{stepLabel}</p>
        <div className="flex gap-1.5">
          <button
            type="button"
            disabled={!canPrev}
            onClick={onPrev}
            className="rounded-sm border border-rule-strong px-2.5 py-1 text-[12px] text-ivory-soft disabled:opacity-30"
          >
            Prev
          </button>
          <button
            type="button"
            disabled={!canNext}
            onClick={onNext}
            className="rounded-sm border border-rule-strong px-2.5 py-1 text-[12px] text-ivory-soft disabled:opacity-30"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}

export function themeAccent(theme: ThemeId): string {
  if (theme === 'artist') return 'text-ring-artist'
  if (theme === 'politics') return 'text-ring-politics'
  return 'text-ring-world'
}
