import { useMemo } from 'react'
import { motion } from 'framer-motion'
import type { Artwork, ContextEvent, RingId } from '../types/artwork'
import { RING_META } from './RingFilters'

interface EventView {
  event: ContextEvent
  emphasized: boolean
  faded: boolean
}

interface ContextStageProps {
  artwork: Artwork
  events: EventView[]
  selectedId: string | null
  onSelect: (event: ContextEvent) => void
}

/** Keep all ellipses inside the 0–100 viewBox with a small margin */
const RING_RADIUS: Record<RingId, { rx: number; ry: number }> = {
  artist: { rx: 33, ry: 35 },
  politics: { rx: 40, ry: 42 },
  world: { rx: 46, ry: 47.5 },
}

function polarToPercent(angleDeg: number, rx: number, ry: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return {
    left: 50 + rx * Math.cos(rad),
    top: 50 + ry * Math.sin(rad),
  }
}

function shortenLabel(title: string): string {
  if (title.length <= 24) return title
  return `${title.slice(0, 22).trim()}…`
}

export function ContextStage({ artwork, events, selectedId, onSelect }: ContextStageProps) {
  const selected = events.find((item) => item.event.id === selectedId)?.event

  const connector = useMemo(() => {
    if (!selected) return null
    const radius = RING_RADIUS[selected.ring]
    const point = polarToPercent(selected.angle, radius.rx, radius.ry)
    return {
      x1: 50,
      y1: 50,
      x2: point.left,
      y2: point.top,
      color:
        selected.ring === 'artist'
          ? 'var(--color-ring-artist)'
          : selected.ring === 'politics'
            ? 'var(--color-ring-politics)'
            : 'var(--color-ring-world)',
    }
  }, [selected])

  return (
    <div className="relative mx-auto w-full max-w-[760px]">
      <div className="relative mx-auto aspect-square w-full overflow-visible">
        <svg
          className="pointer-events-none absolute inset-[3%] h-[94%] w-[94%]"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        >
          {(Object.keys(RING_RADIUS) as RingId[]).map((ring) => {
            const { rx, ry } = RING_RADIUS[ring]
            const stroke =
              ring === 'artist'
                ? 'var(--color-ring-artist)'
                : ring === 'politics'
                  ? 'var(--color-ring-politics)'
                  : 'var(--color-ring-world)'
            return (
              <ellipse
                key={ring}
                cx="50"
                cy="50"
                rx={rx}
                ry={ry}
                fill="none"
                stroke={stroke}
                strokeWidth="0.22"
                opacity="0.4"
              />
            )
          })}
          {connector && (
            <motion.line
              key={selectedId ?? 'connector'}
              x1={connector.x1}
              y1={connector.y1}
              x2={connector.x2}
              y2={connector.y2}
              stroke={connector.color}
              strokeWidth="0.24"
              strokeDasharray="0.9 0.7"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              transition={{ duration: 0.25 }}
            />
          )}
        </svg>

        <div
          className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: artwork.aspectRatio < 0.95 ? '34%' : artwork.aspectRatio > 1.35 ? '50%' : '45%',
            maxWidth: artwork.aspectRatio < 0.95 ? 260 : 340,
          }}
        >
          <div
            className="overflow-hidden border border-rule-strong bg-frame p-[2%] shadow-[0_10px_36px_rgba(42,38,34,0.08)]"
            style={{ aspectRatio: artwork.aspectRatio }}
          >
            <img
              src={artwork.imageSrc}
              alt={`${artwork.title} by ${artwork.artist}`}
              className="h-full w-full object-contain"
              draggable={false}
            />
          </div>
        </div>

        {events.map(({ event, faded }) => {
          const radius = RING_RADIUS[event.ring]
          const pos = polarToPercent(event.angle, radius.rx, radius.ry)
          const selectedNode = event.id === selectedId
          const colorClass = RING_META[event.ring].colorClass
          const labelOnLeft = pos.left >= 52
          // Map SVG percent coords into the inset stage (3%–97%)
          const left = 3 + pos.left * 0.94
          const top = 3 + pos.top * 0.94

          return (
            <button
              key={event.id}
              type="button"
              onClick={() => onSelect(event)}
              aria-pressed={selectedNode}
              className={[
                'group absolute z-20 -translate-x-1/2 -translate-y-1/2 text-left transition-all duration-300',
                faded ? 'opacity-[0.2]' : 'opacity-100',
              ].join(' ')}
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <span
                className={[
                  'relative flex items-center gap-1.5',
                  labelOnLeft ? 'flex-row' : 'flex-row-reverse',
                ].join(' ')}
              >
                <span
                  className={[
                    'block h-2 w-2 shrink-0 rounded-full border border-paper transition-transform duration-200',
                    event.ring === 'artist'
                      ? 'bg-ring-artist'
                      : event.ring === 'politics'
                        ? 'bg-ring-politics'
                        : 'bg-ring-world',
                    selectedNode ? 'scale-125 ring-2 ring-paper' : 'group-hover:scale-110',
                  ].join(' ')}
                />
                <span
                  className={[
                    'max-w-[104px] rounded-sm border px-1.5 py-1 backdrop-blur-[1px] transition-colors duration-200',
                    selectedNode
                      ? 'border-rule-strong bg-paper shadow-sm'
                      : 'border-transparent bg-linen/90 group-hover:border-rule group-hover:bg-paper',
                    labelOnLeft ? 'text-left' : 'text-right',
                  ].join(' ')}
                >
                  <span
                    className={`block text-[9px] font-medium uppercase tracking-[0.08em] ${colorClass}`}
                  >
                    {RING_META[event.ring].short}
                  </span>
                  <span className="mt-0.5 block text-[10.5px] leading-snug text-ink">
                    {shortenLabel(event.title)}
                  </span>
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <figcaption className="mt-2 text-center">
        <p className="font-serif text-[15px] text-ink">{artwork.title}</p>
        <p className="mt-0.5 text-[12.5px] text-ink-soft">
          {artwork.artist} · {artwork.creationLabel}
        </p>
        <p className="mt-0.5 text-[11px] text-ink-muted">
          {artwork.medium} · {artwork.dimensions}
        </p>
      </figcaption>

      <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[10.5px] text-ink-muted">
        {(Object.keys(RING_META) as RingId[]).map((ring) => (
          <span key={ring} className="inline-flex items-center gap-1.5">
            <span
              className={[
                'h-1 w-1 rounded-full',
                ring === 'artist'
                  ? 'bg-ring-artist'
                  : ring === 'politics'
                    ? 'bg-ring-politics'
                    : 'bg-ring-world',
              ].join(' ')}
            />
            Ring {ring === 'artist' ? '1' : ring === 'politics' ? '2' : '3'} ·{' '}
            {RING_META[ring].short}
          </span>
        ))}
      </div>
    </div>
  )
}
