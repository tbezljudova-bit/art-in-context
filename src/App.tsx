import { useEffect, useMemo, useState } from 'react'
import { artworks, defaultArtworkId, getArtworkById } from './data/artworks'
import type { RingId, TimeReach } from './types/artwork'
import { ArtworkSwitcher } from './components/ArtworkSwitcher'
import { TimeReachSelector } from './components/TimeReachSelector'
import { RingFilters } from './components/RingFilters'
import { StudioProcessCard } from './components/StudioProcessCard'
import { ContextStage } from './components/ContextStage'
import { DetailPanel } from './components/DetailPanel'
import { pickDefaultEvent, useFilteredEvents } from './hooks/useFilteredEvents'

const ALL_RINGS: RingId[] = ['artist', 'politics', 'world']

export default function App() {
  const [artworkId, setArtworkId] = useState(defaultArtworkId)
  const [reach, setReach] = useState<TimeReach>('5')
  const [activeRings, setActiveRings] = useState<RingId[]>(ALL_RINGS)
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)

  const artwork = getArtworkById(artworkId) ?? artworks[0]
  const eventViews = useFilteredEvents(artwork, reach, activeRings)

  const selectableEvents = useMemo(
    () => eventViews.filter((view) => view.emphasized).map((view) => view.event),
    [eventViews],
  )

  useEffect(() => {
    const next = pickDefaultEvent(artwork, selectableEvents)
    setSelectedEventId(next?.id ?? null)
  }, [artwork.id, reach, activeRings.join('|')])

  const selectedEvent =
    artwork.events.find((event) => event.id === selectedEventId) ??
    selectableEvents[0] ??
    null

  function toggleRing(ring: RingId) {
    setActiveRings((current) => {
      if (current.includes(ring)) {
        if (current.length === 1) return current
        return current.filter((item) => item !== ring)
      }
      return [...current, ring]
    })
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-rule bg-paper/55 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-serif text-[28px] tracking-tight text-ink md:text-[32px]">
                Art in Context
              </p>
              <p className="mt-1 max-w-2xl text-[14.5px] leading-relaxed text-ink-soft">
                Famous paintings, surrounded by what was happening in the artist’s life, in
                politics, and in the wider world when each work was made.
              </p>
            </div>
            <p className="max-w-xs text-right text-[12px] leading-relaxed text-ink-muted">
              {artwork.museum}
              <br />
              {artwork.location}
            </p>
          </div>
          <ArtworkSwitcher
            artworks={artworks}
            currentId={artwork.id}
            onSelect={(id) => setArtworkId(id)}
          />
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-4 md:px-8">
        <div className="flex flex-col gap-3 border border-rule bg-paper/50 px-4 py-3 md:flex-row md:items-center md:justify-between">
          <TimeReachSelector value={reach} onChange={setReach} />
          <RingFilters activeRings={activeRings} onToggle={toggleRing} />
        </div>
      </div>

      <main className="mx-auto grid max-w-[1440px] grid-cols-1 gap-0 px-5 pb-10 md:px-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(340px,0.95fr)]">
        <section className="min-w-0 border border-rule bg-paper/40 p-4 md:p-5 lg:border-r-0">
          <StudioProcessCard artwork={artwork} />
          <div className="mt-4">
            <ContextStage
              artwork={artwork}
              events={eventViews}
              selectedId={selectedEvent?.id ?? null}
              onSelect={(event) => setSelectedEventId(event.id)}
            />
          </div>
          <p className="mt-4 text-center text-[11px] text-ink-muted">{artwork.imageCredit}</p>
        </section>

        <div className="min-h-[560px] border border-rule lg:sticky lg:top-3 lg:h-[calc(100vh-1rem)] lg:max-h-[900px]">
          <DetailPanel
            event={selectedEvent}
            creationYear={artwork.creationYear}
            creationLabel={artwork.creationLabel}
          />
        </div>
      </main>
    </div>
  )
}
