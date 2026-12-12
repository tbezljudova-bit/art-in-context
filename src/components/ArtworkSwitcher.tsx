import type { Artwork } from '../types/artwork'

interface ArtworkSwitcherProps {
  artworks: Artwork[]
  currentId: string
  onSelect: (id: string) => void
}

export function ArtworkSwitcher({ artworks, currentId, onSelect }: ArtworkSwitcherProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
        Artworks
      </span>
      {artworks.map((artwork) => {
        const active = artwork.id === currentId
        return (
          <button
            key={artwork.id}
            type="button"
            onClick={() => onSelect(artwork.id)}
            aria-pressed={active}
            className={[
              'rounded-sm border px-2.5 py-1.5 text-left transition-colors duration-200',
              active
                ? 'border-ink/25 bg-paper text-ink shadow-[0_1px_0_rgba(42,38,34,0.04)]'
                : 'border-transparent bg-transparent text-ink-soft hover:border-rule hover:bg-paper/70',
            ].join(' ')}
          >
            <span className="block font-serif text-[12.5px] leading-tight">{artwork.title}</span>
            <span className="mt-0.5 block text-[10.5px] text-ink-muted">{artwork.artist}</span>
          </button>
        )
      })}
    </div>
  )
}
