import { useState } from 'react'
import type { Artwork } from '../types/artwork'

interface StudioProcessCardProps {
  artwork: Artwork
}

export function StudioProcessCard({ artwork }: StudioProcessCardProps) {
  const [open, setOpen] = useState(false)
  const { studioProcess } = artwork

  return (
    <div className="border border-rule bg-paper/80 px-4 py-3 backdrop-blur-[2px]">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-muted">
            Creation duration & process
          </p>
          <p className="mt-1 font-serif text-[15px] text-ink">{studioProcess.durationLabel}</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="text-[12.5px] text-ink-soft underline-offset-2 transition hover:text-ink hover:underline"
          aria-expanded={open}
        >
          {open ? 'Hide studio notes' : 'Studio process'}
        </button>
      </div>
      <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-ink-soft">
        {studioProcess.summary}
      </p>
      {open && (
        <div className="mt-3 border-t border-rule pt-3">
          <p className="text-[12.5px] italic leading-relaxed text-ink-muted">
            {studioProcess.durationNote}
          </p>
          <ul className="mt-2 space-y-1.5">
            {studioProcess.details.map((detail) => (
              <li key={detail} className="flex gap-2 text-[13px] leading-relaxed text-ink-soft">
                <span className="mt-[0.55em] h-px w-3 shrink-0 bg-rule-strong" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
