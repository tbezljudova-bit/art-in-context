import type { RingId } from '../types/artwork'

export const RING_META: Record<
  RingId,
  { label: string; short: string; colorClass: string; softClass: string }
> = {
  artist: {
    label: "Artist's Life & Process",
    short: 'Artist',
    colorClass: 'text-ring-artist',
    softClass: 'bg-ring-artist-soft',
  },
  politics: {
    label: 'Politics & Power',
    short: 'Politics',
    colorClass: 'text-ring-politics',
    softClass: 'bg-ring-politics-soft',
  },
  world: {
    label: 'Culture, Science & World',
    short: 'World',
    colorClass: 'text-ring-world',
    softClass: 'bg-ring-world-soft',
  },
}

const ORDER: RingId[] = ['artist', 'politics', 'world']

interface RingFiltersProps {
  activeRings: RingId[]
  onToggle: (ring: RingId) => void
}

export function RingFilters({ activeRings, onToggle }: RingFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="mr-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
        Rings
      </span>
      {ORDER.map((ring) => {
        const meta = RING_META[ring]
        const active = activeRings.includes(ring)
        return (
          <button
            key={ring}
            type="button"
            onClick={() => onToggle(ring)}
            aria-pressed={active}
            className={[
              'inline-flex items-center gap-2 rounded-sm border px-2.5 py-1 text-[12.5px] transition-all duration-200',
              active
                ? `border-rule-strong bg-paper ${meta.colorClass}`
                : 'border-transparent text-ink-muted opacity-55 hover:opacity-80',
            ].join(' ')}
          >
            <span
              className={[
                'h-1.5 w-1.5 rounded-full',
                ring === 'artist'
                  ? 'bg-ring-artist'
                  : ring === 'politics'
                    ? 'bg-ring-politics'
                    : 'bg-ring-world',
                active ? 'opacity-100' : 'opacity-40',
              ].join(' ')}
            />
            {meta.short}
          </button>
        )
      })}
    </div>
  )
}
