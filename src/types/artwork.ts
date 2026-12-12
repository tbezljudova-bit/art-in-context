export type RingId = 'artist' | 'politics' | 'world'

export type LinkType = 'Direct link' | 'Studio context' | 'Historical backdrop'

export type TimeReach = 'creation' | '1' | '2' | '5'

export interface SourceLink {
  label: string
  url: string
}

export interface ContextEvent {
  id: string
  title: string
  /** Crisp 2–4 word ring label shown on the stage (never truncated) */
  shortLabel: string
  dateLabel: string
  /** Approximate year (decimal allowed for mid-year), used for time-window filtering */
  year: number
  ring: RingId
  linkType: LinkType
  whyItMatters: string
  context: string
  caveat?: string
  sources: SourceLink[]
  /** Angle in degrees for ring placement (0 = top, clockwise) */
  angle: number
  featured?: boolean
}

export interface StudioProcess {
  durationLabel: string
  durationNote: string
  summary: string
  details: string[]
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
