import { useMemo } from 'react'
import type { Artwork, ContextEvent, RingId, TimeReach } from '../types/artwork'

function withinReach(eventYear: number, creationYear: number, reach: TimeReach): boolean {
  if (reach === 'creation') {
    return Math.abs(eventYear - creationYear) <= 0.6
  }
  const window = Number(reach)
  return Math.abs(eventYear - creationYear) <= window
}

export function useFilteredEvents(
  artwork: Artwork,
  reach: TimeReach,
  activeRings: RingId[],
) {
  return useMemo(() => {
    return artwork.events.map((event) => {
      const matchesReach = withinReach(event.year, artwork.creationYear, reach)
      const matchesRing = activeRings.includes(event.ring)
      const emphasized = matchesReach && matchesRing
      const faded = !emphasized
      return { event, emphasized, faded, matchesReach, matchesRing }
    })
  }, [artwork, reach, activeRings])
}

export function pickDefaultEvent(
  artwork: Artwork,
  candidates: ContextEvent[],
): ContextEvent {
  const featured = candidates.find((event) => event.featured)
  if (featured) return featured
  return candidates[0] ?? artwork.events[0]
}

export function formatDistance(eventYear: number, creationYear: number): string {
  const delta = eventYear - creationYear
  const abs = Math.abs(delta)
  if (abs < 0.15) return 'Same moment as creation'
  const years = abs < 1 ? Math.round(abs * 12) / 12 : Math.round(abs * 10) / 10
  if (abs < 1) {
    const months = Math.max(1, Math.round(abs * 12))
    return delta < 0
      ? `About ${months} month${months === 1 ? '' : 's'} before creation`
      : `About ${months} month${months === 1 ? '' : 's'} after creation`
  }
  const label = Number.isInteger(years) ? `${years}` : years.toFixed(1)
  return delta < 0
    ? `About ${label} year${years === 1 ? '' : 's'} before creation`
    : `About ${label} year${years === 1 ? '' : 's'} after creation`
}
