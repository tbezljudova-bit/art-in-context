import { motion, AnimatePresence } from 'framer-motion'
import type { ContextEvent } from '../types/artwork'
import { formatDistance } from '../hooks/useFilteredEvents'
import { RING_META } from './RingFilters'

interface DetailPanelProps {
  event: ContextEvent | null
  creationYear: number
  creationLabel: string
}

export function DetailPanel({ event, creationYear, creationLabel }: DetailPanelProps) {
  return (
    <aside className="flex h-full min-h-0 flex-col border-l border-rule bg-panel/90">
      <div className="border-b border-rule px-5 py-4">
        <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-muted">
          Event detail
        </p>
        <p className="mt-1 text-[12.5px] text-ink-soft">
          Inline with the painting · creation {creationLabel}
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
        <AnimatePresence mode="wait">
          {event ? (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="space-y-5"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-[11px] font-medium uppercase tracking-[0.12em] ${RING_META[event.ring].colorClass}`}
                  >
                    {RING_META[event.ring].label}
                  </span>
                  <span className="text-ink-muted">·</span>
                  <span className="text-[12px] text-ink-muted">{event.dateLabel}</span>
                </div>
                <h2 className="mt-2 font-serif text-[22px] leading-snug text-balance text-ink">
                  {event.title}
                </h2>
              </div>

              <section className="border border-rule bg-paper px-4 py-3.5">
                <p className="text-[10.5px] font-medium uppercase tracking-[0.15em] text-ring-artist">
                  Why it matters to the painting
                </p>
                <p className="mt-2 font-serif text-[15px] leading-relaxed text-ink">
                  {event.whyItMatters}
                </p>
              </section>

              <section>
                <p className="text-[10.5px] font-medium uppercase tracking-[0.15em] text-ink-muted">
                  Historical context
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{event.context}</p>
              </section>

              <dl className="grid grid-cols-1 gap-3 border-y border-rule py-4 text-[13px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">Date</dt>
                  <dd className="text-right text-ink">{event.dateLabel}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">Distance from creation</dt>
                  <dd className="text-right text-ink">
                    {formatDistance(event.year, creationYear)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">Link type</dt>
                  <dd className="text-right text-ink">{event.linkType}</dd>
                </div>
              </dl>

              {event.caveat && (
                <p className="border-l border-rule-strong pl-3 text-[12.5px] leading-relaxed text-ink-muted">
                  <span className="font-medium text-ink-soft">Caveat · </span>
                  {event.caveat}
                </p>
              )}

              <section>
                <p className="text-[10.5px] font-medium uppercase tracking-[0.15em] text-ink-muted">
                  Sources
                </p>
                <ul className="mt-2 space-y-2">
                  {event.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[13.5px] text-ink underline decoration-rule-strong underline-offset-3 transition hover:decoration-ink"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </motion.div>
          ) : (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[14px] text-ink-muted"
            >
              Select an event on the rings to read why it matters to this painting.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </aside>
  )
}
