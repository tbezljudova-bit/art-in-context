import { useEffect, useId, useRef, useState } from 'react'
import type { Artwork } from '../types/artwork'
import { searchArtworks } from '../data/artworks'

interface ArtworkSearchProps {
  currentId: string
  onSelect: (id: string) => void
}

export function ArtworkSearch({ currentId, onSelect }: ArtworkSearchProps) {
  const listId = useId()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)

  const results = searchArtworks(query)

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    return () => document.removeEventListener('mousedown', onPointer)
  }, [])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  function choose(artwork: Artwork) {
    onSelect(artwork.id)
    setQuery('')
    setOpen(false)
  }

  return (
    <div ref={rootRef} className="relative w-full max-w-md">
      <label className="sr-only" htmlFor={listId}>
        Search paintings
      </label>
      <input
        id={listId}
        type="search"
        value={query}
        placeholder="Search by painting or artist…"
        autoComplete="off"
        onChange={(event) => {
          setQuery(event.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(event) => {
          if (!open) return
          if (event.key === 'ArrowDown') {
            event.preventDefault()
            setActiveIndex((i) => Math.min(i + 1, Math.max(results.length - 1, 0)))
          } else if (event.key === 'ArrowUp') {
            event.preventDefault()
            setActiveIndex((i) => Math.max(i - 1, 0))
          } else if (event.key === 'Enter' && results[activeIndex]) {
            event.preventDefault()
            choose(results[activeIndex])
          } else if (event.key === 'Escape') {
            setOpen(false)
          }
        }}
        className="w-full rounded-sm border border-rule-strong bg-elevated px-3 py-2.5 text-[14px] text-ivory outline-none placeholder:text-ivory-muted focus:border-amber/50"
      />
      {open && (
        <ul
          role="listbox"
          className="absolute z-40 mt-1 max-h-72 w-full overflow-auto rounded-sm border border-rule-strong bg-panel py-1 shadow-2xl"
        >
          {results.length === 0 && (
            <li className="px-3 py-2 text-[13px] text-ivory-muted">No matches</li>
          )}
          {results.map((artwork, index) => (
            <li key={artwork.id}>
              <button
                type="button"
                role="option"
                aria-selected={artwork.id === currentId}
                className={[
                  'flex w-full flex-col px-3 py-2 text-left transition-colors',
                  index === activeIndex ? 'bg-elevated' : 'hover:bg-elevated/70',
                  artwork.id === currentId ? 'text-amber' : 'text-ivory',
                ].join(' ')}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => choose(artwork)}
              >
                <span className="font-serif text-[14px]">{artwork.title}</span>
                <span className="text-[12px] text-ivory-muted">
                  {artwork.artist} · {artwork.creationLabel}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
