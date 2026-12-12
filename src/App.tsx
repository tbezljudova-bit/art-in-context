import { useEffect, useMemo, useState } from 'react'
import { artworks, defaultArtworkId, getArtworkById } from './data/artworks'
import type { ChapterId, FocusRegion, ThemeId, TimeReach } from './types/artwork'
import { ArtworkSearch } from './components/ArtworkSearch'
import { GalleryStrip } from './components/GalleryStrip'
import { SpotlightCanvas } from './components/SpotlightCanvas'
import { InspectLightbox } from './components/InspectLightbox'
import { ChapterRail } from './components/ChapterRail'
import { StoryPanel } from './components/StoryPanel'
import { pickDefaultEvent, useFilteredEvents } from './hooks/useFilteredEvents'

const OVERVIEW: FocusRegion = { x: 50, y: 50, scale: 1 }

export default function App() {
  const [artworkId, setArtworkId] = useState(defaultArtworkId)
  const [chapter, setChapter] = useState<ChapterId>('studio')
  const [reach, setReach] = useState<TimeReach>('5')
  const [eventId, setEventId] = useState<string | null>(null)
  const [focus, setFocus] = useState<FocusRegion>(OVERVIEW)
  const [lightbox, setLightbox] = useState(false)
  const [showPins, setShowPins] = useState(true)

  const artwork = getArtworkById(artworkId) ?? artworks[0]
  const themeFilter: ThemeId | 'all' =
    chapter === 'studio' ? 'all' : (chapter as ThemeId)

  const filteredEvents = useFilteredEvents(
    artwork,
    reach,
    chapter === 'studio' ? 'all' : themeFilter,
  )

  const chapterEvents = useMemo(() => {
    if (chapter === 'studio') return []
    return filteredEvents.filter((event) => event.ring === chapter)
  }, [filteredEvents, chapter])

  useEffect(() => {
    setChapter('studio')
    setEventId(null)
    setFocus(OVERVIEW)
  }, [artwork.id])

  useEffect(() => {
    if (chapter === 'studio') {
      setEventId(null)
      return
    }
    const next = pickDefaultEvent(chapterEvents)
    setEventId(next?.id ?? null)
    setFocus(next?.focus ?? OVERVIEW)
    // artwork switches reset via the effect above (chapter → studio); avoid racing zoom
  }, [chapter, reach, chapterEvents])

  const activeEvent =
    chapterEvents.find((event) => event.id === eventId) ?? chapterEvents[0] ?? null

  const stepIndex = activeEvent
    ? chapterEvents.findIndex((event) => event.id === activeEvent.id)
    : -1

  function selectEvent(id: string) {
    const event = artwork.events.find((item) => item.id === id)
    if (!event) return
    setChapter(event.ring)
    setEventId(event.id)
    setFocus(event.focus)
  }

  function goStep(delta: number) {
    if (chapter === 'studio') {
      if (delta > 0) setChapter('artist')
      return
    }
    if (!chapterEvents.length) return
    const index = Math.max(0, stepIndex)
    const next = chapterEvents[index + delta]
    if (!next) return
    setEventId(next.id)
    setFocus(next.focus)
  }

  const pinPoints =
    showPins && chapter !== 'studio'
      ? chapterEvents.slice(0, 6).map((event) => ({
          id: event.id,
          focus: event.focus,
          active: event.id === activeEvent?.id,
        }))
      : []

  const stepLabel =
    chapter === 'studio'
      ? 'Chapter · The Making'
      : chapterEvents.length
        ? `Story ${Math.max(stepIndex + 1, 1)} of ${chapterEvents.length}`
        : 'No stories in filter'

  return (
    <div className="min-h-screen pb-10">
      <header className="relative z-30 border-b border-rule bg-void/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-5 md:flex-row md:items-end md:justify-between md:px-8">
          <div>
            <p className="font-serif text-[30px] tracking-tight text-ivory md:text-[34px]">
              Art in Context
            </p>
            <p className="mt-1 max-w-xl text-[14px] leading-relaxed text-ivory-soft">
              A dark-room gallery guide: spotlight the canvas, step through the making, and the
              world around each painting.
            </p>
          </div>
          <ArtworkSearch currentId={artwork.id} onSelect={setArtworkId} />
        </div>
      </header>

      <GalleryStrip artworks={artworks} currentId={artwork.id} onSelect={setArtworkId} />

      <main className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-5 py-6 md:px-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(320px,1fr)] lg:gap-8 lg:py-8">
        <section className="min-w-0">
          <SpotlightCanvas
            artwork={artwork}
            focus={focus}
            showPins={showPins}
            pinPoints={pinPoints}
            onPinClick={selectEvent}
            onOpenLightbox={() => setLightbox(true)}
            onReset={() => setFocus(OVERVIEW)}
          />
          <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-[12px] text-ivory-muted">
            <input
              type="checkbox"
              checked={showPins}
              onChange={(event) => setShowPins(event.target.checked)}
              className="accent-amber"
            />
            Show canvas pins
          </label>
        </section>

        <aside className="flex min-h-[640px] flex-col border border-rule bg-panel/90 p-4 md:p-5 lg:sticky lg:top-4 lg:max-h-[calc(100vh-1.5rem)]">
          <ChapterRail
            chapter={chapter}
            onChapter={(next) => {
              setChapter(next)
              if (next === 'studio') setFocus(artwork.studioProcess.focus)
            }}
            reach={reach}
            onReach={setReach}
            stepLabel={stepLabel}
            onPrev={() => goStep(-1)}
            onNext={() => goStep(1)}
            canPrev={chapter === 'studio' ? false : stepIndex > 0}
            canNext={
              chapter === 'studio'
                ? true
                : stepIndex >= 0 && stepIndex < chapterEvents.length - 1
            }
          />
          <div className="mt-4 flex min-h-0 flex-1 flex-col">
            <StoryPanel
              mode={chapter === 'studio' ? 'studio' : 'event'}
              artwork={artwork}
              event={activeEvent}
              eventList={chapterEvents}
              activeEventId={activeEvent?.id ?? null}
              onSelectEvent={selectEvent}
            />
          </div>
        </aside>
      </main>

      <InspectLightbox artwork={artwork} open={lightbox} onClose={() => setLightbox(false)} />
    </div>
  )
}
