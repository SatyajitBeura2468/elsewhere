export type ServiceType =
  | 'encyclopaedia'
  | 'news'
  | 'atlas'
  | 'archive'
  | 'media'
  | 'records'
  | 'science'
  | 'commercial'
  | 'system'

export interface ContentSection {
  heading: string
  paragraphs: string[]
  quote?: string
  items?: string[]
}

export interface ElsewherePage {
  id: string
  slug: string
  domain: string
  service: ServiceType
  title: string
  summary: string
  keywords: string[]
  aliases?: string[]
  publishedAt?: string
  updatedAt?: string
  author?: string
  location?: string
  institution?: string
  imageKind?: 'moon' | 'earth' | 'signal' | 'city' | 'archive' | 'orbital' | 'transit'
  content: ContentSection[]
  relatedPageIds: string[]
  citedRecordIds?: string[]
  requiredDiscoveries?: string[]
  unlocksDiscoveries?: string[]
  integrityEffect?: number
  classification?: string
  coordinates?: [number, number]
  duration?: string
}

export interface ParallelIdentity {
  nickname: string
  city: string
  interest: string
  occupation: string
  institution: string
  location: string
  specialty: string
  status: string
  biography: string
  identifier: string
  timeline: string
}

export interface VisitorSettings {
  motion: boolean
  sound: boolean
}

export interface VisitorProgress {
  version: 1
  observerNumber: string
  firstVisitDate: string
  discoveries: string[]
  searches: string[]
  visitedPages: string[]
  history: { url: string; title: string; visitedAt: string }[]
  bookmarks: string[]
  rareAnomalies: string[]
  parallelIdentity?: ParallelIdentity
  settings: VisitorSettings
}

export interface BrowserTab {
  id: string
  title: string
  history: string[]
  historyIndex: number
  loading: boolean
  impossible?: boolean
}

export interface BrowserState {
  tabs: BrowserTab[]
  activeTabId: string
  menuOpen: boolean
  mobileTabsOpen: boolean
}

export type IntegrityStage =
  | 'Stable'
  | 'Minor discrepancy'
  | 'Cross-index activity'
  | 'Observer recognition'
  | 'Timeline overlap'
  | 'External contact'
