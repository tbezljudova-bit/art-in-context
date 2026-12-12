import { AnimatePresence, motion } from 'framer-motion'
import type { Artwork, ContextEvent } from '../types/artwork'
import { formatDistance } from '../hooks/useFilteredEvents'
import { themeAccent } from './ChapterRail'

interface StoryPanelProps {
  mode: 'studio' | 'event'
  artwork: Artwork
  event: ContextEvent | null
  eventList: ContextEvent[]
  activeEventId: string | null
  onSelectEvent: (id: string) => void
}

export function StoryPanel({
  mode,
  artwork,
  event,
  eventList,
  activeEventId,
  onSelectEvent,
}: StoryPanelProps) {
  if (mode === 'studio') {
    const { studioProcess } = artwork
    return (
      <motion.div
        key="studio"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="space-y-4"
      >
        <div>
          <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-amber">
            The Making
          </p>
          <h2 className="mt-2 font-serif text-[22px] text-ivory">Creation duration & process</h2>
        </div>
        <p className="font-serif text-[17px] leading-relaxed text-ivory">{studioProcess.durationLabel}</p>
        <p className="text-[14px] leading-relaxed text-ivory-soft">{studioProcess.summary}</p>
        <p className="border-l border-rule-strong pl-3 text-[12.5px] italic leading-relaxed text-ivory-muted">
          {studioProcess.durationNote}
        </p>
        <ul className="space-y-2">
          {studioProcess.details.map((detail) => (
            <li key={detail} className="flex gap-2 text-[13.5px] leading-relaxed text-ivory-soft">
              <span className="mt-[0.55em] h-px w-3 shrink-0 bg-rule-strong" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    )
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <ul className="flex max-h-40 flex-col gap-1 overflow-y-auto border border-rule bg-elevated/40 p-2">
        {eventList.length === 0 && (
          <li className="px-2 py-3 text-[13px] text-ivory-muted">
            No events in this time window / theme.
          </li>
        )}
        {eventList.map((item) => {
          const active = item.id === activeEventId
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelectEvent(item.id)}
                className={[
                  'w-full rounded-sm px-2.5 py-2 text-left transition',
                  active ? 'bg-panel text-ivory' : 'text-ivory-muted hover:bg-panel/70 hover:text-ivory-soft',
                ].join(' ')}
              >
                <span className={`block text-[10px] uppercase tracking-[0.12em] ${themeAccent(item.ring)}`}>
                  {item.shortLabel}
                </span>
                <span className="mt-0.5 block text-[13px] leading-snug">{item.title}</span>
              </button>
            </li>
          )
        })}
      </ul>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {event ? (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="space-y-4 pr-1"
            >
              <div>
                <p className={`text-[10.5px] font-medium uppercase tracking-[0.14em] ${themeAccent(event.ring)}`}>
                  {event.dateLabel}
                </p>
                <h2 className="mt-1 font-serif text-[21px] leading-snug text-ivory">{event.title}</h2>
              </div>

              <section className="border border-amber/25 bg-amber-soft/40 px-3.5 py-3">
                <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-amber">
                  Why it matters to the painting
                </p>
                <p className="mt-2 font-serif text-[15px] leading-relaxed text-ivory">
                  {event.whyItMatters}
                </p>
              </section>

              <section>
                <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-ivory-muted">
                  Historical context
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-ivory-soft">{event.context}</p>
              </section>

              <dl className="space-y-2 border-y border-rule py-3 text-[13px]">
                <div className="flex justify-between gap-3">
                  <dt className="text-ivory-muted">Distance from creation</dt>
                  <dd className="text-right text-ivory-soft">
                    {formatDistance(event.year, artwork.creationYear)}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ivory-muted">Link type</dt>
                  <dd className="text-right text-ivory-soft">{event.linkType}</dd>
                </div>
              </dl>

              {event.caveat && (
                <p className="border-l border-rule-strong pl-3 text-[12.5px] leading-relaxed text-ivory-muted">
                  <span className="text-ivory-soft">Caveat · </span>
                  {event.caveat}
                </p>
              )}

              <section>
                <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-ivory-muted">
                  Sources
                </p>
                <ul className="mt-2 space-y-1.5">
                  {event.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[13.5px] text-amber underline decoration-rule-strong underline-offset-3 hover:decoration-amber"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </motion.div>
          ) : (
            <p className="text-[14px] text-ivory-muted">Select a chapter event to begin.</p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
