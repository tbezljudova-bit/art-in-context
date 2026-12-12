import { useEffect } from 'react'
import type { Artwork } from '../types/artwork'

interface InspectLightboxProps {
  artwork: Artwork
  open: boolean
  onClose: () => void
}

export function InspectLightbox({ artwork, open, onClose }: InspectLightboxProps) {
  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Inspect ${artwork.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 rounded-sm border border-rule-strong px-3 py-1.5 text-[13px] text-ivory-soft hover:text-ivory"
      >
        Close · Esc
      </button>
      <img
        src={artwork.imageSrc}
        alt={`${artwork.title} detail view`}
        className="max-h-full max-w-full object-contain"
        onClick={(event) => event.stopPropagation()}
        draggable={false}
      />
    </div>
  )
}
