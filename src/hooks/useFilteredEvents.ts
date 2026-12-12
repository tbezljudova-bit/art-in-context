import { useMemo } from 'react'
import type { Artwork, ContextEvent, ThemeId, TimeReach } from '../types/artwork'

function withinReach(eventYear: number, creationYear: number, reach: TimeReach): boolean {
  if (reach === 'creation') {
    return Math.abs(eventYear - creationYear) <= 0.6
  }
  return Math.abs(eventYear - creationYear) <= Number(reach)
}

export function useFilteredEvents(
  artwork: Artwork,
  reach: TimeReach,
  theme: ThemeId | 'all',
) {
  return useMemo(() => {
    return artwork.events.filter((event) => {
      const matchesReach = withinReach(event.year, artwork.creationYear, reach)
      const matchesTheme = theme === 'all' || event.ring === theme
      return matchesReach && matchesTheme
    })
  }, [artwork, reach, theme])
}

export function pickDefaultEvent(events: ContextEvent[]): ContextEvent | null {
  if (!events.length) return null
  return events.find((event) => event.featured) ?? events[0]
}

export function formatDistance(eventYear: number, creationYear: number): string {
  const delta = eventYear - creationYear
  const abs = Math.abs(delta)
  if (abs < 0.15) return 'Same moment as creation'
  if (abs < 1) {
    const months = Math.max(1, Math.round(abs * 12))
    return delta < 0
      ? `About ${months} month${months === 1 ? '' : 's'} before creation`
      : `About ${months} month${months === 1 ? '' : 's'} after creation`
  }
  const years = Math.round(abs * 10) / 10
  const label = Number.isInteger(years) ? `${years}` : years.toFixed(1)
  return delta < 0
    ? `About ${label} year${years === 1 ? '' : 's'} before creation`
    : `About ${label} year${years === 1 ? '' : 's'} after creation`
}
