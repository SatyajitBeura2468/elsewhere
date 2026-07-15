import Fuse from 'fuse.js'
import { allPages, pageById } from '../content'
import type { ElsewherePage } from '../types'

const fuse = new Fuse(allPages, {
  keys: [
    { name: 'title', weight: 0.44 },
    { name: 'aliases', weight: 0.2 },
    { name: 'keywords', weight: 0.2 },
    { name: 'summary', weight: 0.12 },
    { name: 'location', weight: 0.04 },
  ],
  threshold: 0.4,
  distance: 140,
  ignoreLocation: true,
  includeScore: true,
  minMatchCharLength: 2,
})

interface SecretQuery {
  terms: string[]
  discovery: string
  pageIds: string[]
  response?: string
}

export const secretQueries: SecretQuery[] = [
  { terms: ['apollo 11', 'apollo eleven'], discovery: 'apollo-query', pageIds: ['apollo-11', 'apollo-surface-log', 'marek-ilyin'] },
  { terms: ['first person on the moon', 'who was first on the moon'], discovery: 'first-person-query', pageIds: ['armstrong', 'marek-ilyin', 'zond-8r-record'] },
  { terms: ['21 july 1969'], discovery: 'date-query', pageIds: ['apollo-11', 'apollo-surface-log'] },
  { terms: ['silent broadcast', '1973 signal', 'signal event one'], discovery: 'signal-query', pageIds: ['signal-1973', 'observatory-report', 'raw-telemetry'] },
  { terms: ['lunar structure', 'structure under the moon'], discovery: 'structure-query', pageIds: ['tranquility-structure', 'lunar-radar-plate'] },
  { terms: ['far side of the moon', 'restricted lunar zone'], discovery: 'far-side-query', pageIds: ['far-side-zone', 'far-side-map', 'lunar-audit'] },
  { terms: ['earth prime'], discovery: 'earth-prime-query', pageIds: ['earth-prime-theory', 'external-index-paper', 'network-forum'], response: 'Earth Prime is not an accepted scientific designation.' },
  { terms: ['alternate earth', 'other universe', 'parallel universe'], discovery: 'alternate-earth-query', pageIds: ['earth-prime-theory', 'external-index-paper', 'sana-rahman'] },
  { terms: ['who is watching me', 'observer'], discovery: 'observer-query', pageIds: ['observer-register', 'observer-effect-paper'], response: 'Observer origin could not be resolved.' },
  { terms: ['can you see me'], discovery: 'visibility-query', pageIds: ['network-forum', 'observer-register'], response: 'This query originated outside the indexed network.' },
  { terms: ['is this real', 'what is elsewhere'], discovery: 'reality-query', pageIds: ['about-fiction', 'earth-prime-theory'] },
  { terms: ['missing astronaut'], discovery: 'missing-query', pageIds: ['marek-ilyin', 'zond-8r-record', 'elias-vale'] },
]

const normalize = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ')

export function matchSecretQuery(query: string) {
  const clean = normalize(query)
  return secretQueries.find((item) => item.terms.some((term) => clean.includes(term)))
}

export interface SearchResponse {
  results: ElsewherePage[]
  specialResponse?: string
  discovery?: string
  correctedQuery?: string
}

export function searchPages(query: string, discoveries: string[] = []): SearchResponse {
  const clean = query.trim()
  if (!clean) return { results: [] }
  const secret = matchSecretQuery(clean)
  const priority = secret?.pageIds.map((id) => pageById.get(id)).filter((item): item is ElsewherePage => Boolean(item)) ?? []
  const fused = fuse.search(clean, { limit: 24 }).map((result) => result.item)
  const direct = allPages.filter((item) => normalize(item.title).includes(normalize(clean)))
  const merged = [...priority, ...direct, ...fused].filter((item, index, items) => items.findIndex((candidate) => candidate.id === item.id) === index)
  const visible = merged.filter((item) => !item.requiredDiscoveries?.length || item.requiredDiscoveries.every((required) => discoveries.includes(required)))
  return { results: visible.slice(0, 18), specialResponse: secret?.response, discovery: secret?.discovery }
}

export function getSuggestions(query: string, discoveries: string[] = []) {
  if (!query.trim()) return ['What happened to the Moon?', 'Search your hometown', 'Who was first on the Moon?', 'Who are you here?', 'Today’s news']
  const result = searchPages(query, discoveries).results.slice(0, 5).map((item) => item.title)
  const secretTerms = secretQueries.flatMap((item) => item.terms).filter((term) => term.startsWith(normalize(query))).slice(0, 3)
  return [...result, ...secretTerms].filter((item, index, items) => items.indexOf(item) === index).slice(0, 6)
}

export function serviceLabel(service: ElsewherePage['service']) {
  const labels: Record<ElsewherePage['service'], string> = {
    encyclopaedia: 'Common Index', news: 'News', atlas: 'Atlas', archive: 'Lunar Archive', media: 'Media', records: 'Public Record', science: 'Scientific paper', commercial: 'Commercial', system: 'Elsewhere',
  }
  return labels[service]
}
