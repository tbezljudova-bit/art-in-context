import { motion } from 'framer-motion'
import type { Artwork, FocusRegion } from '../types/artwork'

interface SpotlightCanvasProps {
  artwork: Artwork
  focus: FocusRegion
  showPins?: boolean
  pinPoints?: { id: string; focus: FocusRegion; active: boolean }[]
  onPinClick?: (id: string) => void
  onOpenLightbox: () => void
  onReset: () => void
}

export function SpotlightCanvas({
  artwork,
  focus,
  showPins = true,
  pinPoints = [],
  onPinClick,
  onOpenLightbox,
  onReset,
}: SpotlightCanvasProps) {
  const isZoomed = focus.scale > 1.15

  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(196,165,116,0.16),transparent_68%)] blur-2xl" />

      <div className="relative overflow-hidden border border-rule-strong bg-[#0a0909] spotlight-glow">
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: artwork.aspectRatio }}>
          <motion.div
            className="absolute inset-0 origin-center will-change-transform"
            animate={{
              scale: focus.scale,
              x: `${(50 - focus.x) * (focus.scale - 1) * 0.9}%`,
              y: `${(50 - focus.y) * (focus.scale - 1) * 0.9}%`,
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 22 }}
          >
            <img
              src={artwork.imageSrc}
              alt={`${artwork.title} by ${artwork.artist}`}
              className="h-full w-full object-contain"
              draggable={false}
            />
          </motion.div>

          {showPins &&
            pinPoints.map((pin) => (
              <button
                key={pin.id}
                type="button"
                aria-label={`Focus ${pin.id}`}
                onClick={() => onPinClick?.(pin.id)}
                className={[
                  'absolute z-10 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-void/80 transition',
                  pin.active
                    ? 'bg-amber scale-125 shadow-[0_0_12px_rgba(196,165,116,0.8)]'
                    : 'bg-ivory/50 hover:bg-amber/80',
                ].join(' ')}
                style={{ left: `${pin.focus.x}%`, top: `${pin.focus.y}%` }}
              />
            ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onOpenLightbox}
          className="rounded-sm border border-rule-strong bg-elevated px-3 py-1.5 text-[12.5px] text-ivory-soft transition hover:border-amber/40 hover:text-ivory"
        >
          Inspect · full screen
        </button>
        {isZoomed && (
          <button
            type="button"
            onClick={onReset}
            className="rounded-sm border border-amber/30 bg-amber-soft px-3 py-1.5 text-[12.5px] text-amber transition hover:border-amber/60"
          >
            Reset view · full painting
          </button>
        )}
      </div>

      <div className="mt-5 border-t border-rule pt-4">
        <p className="font-serif text-[22px] leading-snug text-ivory md:text-[26px]">
          {artwork.title}
        </p>
        <p className="mt-1 text-[14px] text-ivory-soft">
          {artwork.artist} ({artwork.artistLifespan})
        </p>
        <dl className="mt-3 grid grid-cols-1 gap-1.5 text-[12.5px] text-ivory-muted sm:grid-cols-2">
          <div>
            <dt className="inline text-ivory-muted">Date · </dt>
            <dd className="inline text-ivory-soft">{artwork.creationLabel}</dd>
          </div>
          <div>
            <dt className="inline text-ivory-muted">Medium · </dt>
            <dd className="inline text-ivory-soft">{artwork.medium}</dd>
          </div>
          <div>
            <dt className="inline text-ivory-muted">Dimensions · </dt>
            <dd className="inline text-ivory-soft">{artwork.dimensions}</dd>
          </div>
          <div>
            <dt className="inline text-ivory-muted">Museum · </dt>
            <dd className="inline text-ivory-soft">
              {artwork.museum}, {artwork.location}
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-[11px] text-ivory-muted">{artwork.imageCredit}</p>
      </div>
    </div>
  )
}
