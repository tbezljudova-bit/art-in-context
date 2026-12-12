export type ThemeId = 'artist' | 'politics' | 'world'

/** @deprecated use ThemeId — kept as alias for dataset field name */
export type RingId = ThemeId

export type LinkType = 'Direct link' | 'Studio context' | 'Historical backdrop'

export type TimeReach = 'creation' | '1' | '2' | '5'

export type ChapterId = 'studio' | ThemeId

export interface SourceLink {
  label: string
  url: string
}

/** Zoom target on the painting (percent coords + scale) */
export interface FocusRegion {
  /** Horizontal center, 0–100 */
  x: number
  /** Vertical center, 0–100 */
  y: number
  /** CSS scale factor, typically 1.4–2.4 */
  scale: number
}

export interface ContextEvent {
  id: string
  title: string
  /** Crisp 2–4 word label for lists and pins */
  shortLabel: string
  dateLabel: string
  /** Approximate year (decimal allowed for mid-year), used for time-window filtering */
  year: number
  ring: ThemeId
  linkType: LinkType
  whyItMatters: string
  context: string
  caveat?: string
  sources: SourceLink[]
  /** Optional legacy ring angle (unused in dark-room layout) */
  angle?: number
  /** Spotlight zoom target on the canvas */
  focus: FocusRegion
  featured?: boolean
}

export interface StudioProcess {
  durationLabel: string
  durationNote: string
  summary: string
  details: string[]
  focus: FocusRegion
}

export interface Artwork {
  id: string
  title: string
  artist: string
  artistLifespan: string
  creationLabel: string
  /** Midpoint year for filtering */
  creationYear: number
  creationYearStart: number
  creationYearEnd: number
  medium: string
  dimensions: string
  /** width / height for layout */
  aspectRatio: number
  museum: string
  location: string
  imageSrc: string
  imageCredit: string
  studioProcess: StudioProcess
  events: ContextEvent[]
}
