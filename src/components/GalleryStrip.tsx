import { useEffect, useRef, useState } from 'react'
import type { Artwork } from '../types/artwork'

interface GalleryStripProps {
  artworks: Artwork[]
  currentId: string
  onSelect: (id: string) => void
}

export function GalleryStrip({ artworks, currentId, onSelect }: GalleryStripProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    const active = el.querySelector<HTMLElement>('[data-active="true"]')
    active?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [currentId])

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    const id = window.setInterval(() => {
      if (paused) return
      const max = el.scrollWidth - el.clientWidth
      if (max <= 0) return
      const next = el.scrollLeft + 1.2
      el.scrollLeft = next >= max - 1 ? 0 : next
    }, 30)
    return () => window.clearInterval(id)
  }, [paused])

  function nudge(dir: -1 | 1) {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: dir * Math.min(320, el.clientWidth * 0.7), behavior: 'smooth' })
  }

  return (
    <div
      className="relative z-10 border-y border-rule bg-panel/80"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto flex max-w-[1440px] items-center gap-2 px-3 py-3 md:px-6">
        <button
          type="button"
          aria-label="Previous artworks"
          onClick={() => nudge(-1)}
          className="hidden shrink-0 rounded-sm border border-rule-strong px-2 py-3 text-ivory-soft transition hover:border-amber/40 hover:text-ivory md:block"
        >
          ‹
        </button>
        <div
          ref={scrollerRef}
          className="flex flex-1 gap-3 overflow-x-auto scroll-smooth px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {artworks.map((artwork) => {
            const active = artwork.id === currentId
            return (
              <button
                key={artwork.id}
                type="button"
                data-active={active}
                onClick={() => onSelect(artwork.id)}
                className={[
                  'group w-[132px] shrink-0 text-left transition',
                  active ? 'opacity-100' : 'opacity-70 hover:opacity-100',
                ].join(' ')}
              >
                <div
                  className={[
                    'overflow-hidden border bg-[#0c0b0b] p-1 transition',
                    active ? 'border-amber/60 spotlight-glow' : 'border-rule-strong',
                  ].join(' ')}
                  style={{ aspectRatio: artwork.aspectRatio }}
                >
                  <img
                    src={artwork.imageSrc}
                    alt=""
                    className="h-full w-full object-contain"
                    draggable={false}
                  />
                </div>
                <p className="mt-1.5 truncate font-serif text-[12px] text-ivory">{artwork.title}</p>
                <p className="truncate text-[10.5px] text-ivory-muted">
                  {artwork.artist} · {artwork.creationLabel}
                </p>
              </button>
            )
          })}
        </div>
        <button
          type="button"
          aria-label="Next artworks"
          onClick={() => nudge(1)}
          className="hidden shrink-0 rounded-sm border border-rule-strong px-2 py-3 text-ivory-soft transition hover:border-amber/40 hover:text-ivory md:block"
        >
          ›
        </button>
      </div>
    </div>
  )
}
