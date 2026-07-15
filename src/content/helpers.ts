import type { ContentSection, ElsewherePage, ServiceType } from '../types'

export interface PageInput {
  id: string
  title: string
  summary: string
  service: ServiceType
  domain: string
  slug?: string
  keywords?: string[]
  aliases?: string[]
  content?: ContentSection[]
  related?: string[]
  author?: string
  publishedAt?: string
  updatedAt?: string
  location?: string
  institution?: string
  imageKind?: ElsewherePage['imageKind']
  classification?: string
  coordinates?: [number, number]
  duration?: string
  required?: string[]
  unlocks?: string[]
  integrity?: number
}

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export function page(input: PageInput): ElsewherePage {
  return {
    id: input.id,
    slug: input.slug ?? slugify(input.title),
    domain: input.domain,
    service: input.service,
    title: input.title,
    summary: input.summary,
    keywords: input.keywords ?? [],
    aliases: input.aliases,
    publishedAt: input.publishedAt,
    updatedAt: input.updatedAt ?? '12 July 2026',
    author: input.author,
    location: input.location,
    institution: input.institution,
    imageKind: input.imageKind,
    content: input.content ?? [
      { heading: 'Overview', paragraphs: [input.summary] },
      { heading: 'Context', paragraphs: [`This entry is maintained by ${input.institution ?? 'the Elsewhere public index'}. Records are reviewed when source material changes.`] },
    ],
    relatedPageIds: input.related ?? [],
    requiredDiscoveries: input.required,
    unlocksDiscoveries: input.unlocks,
    integrityEffect: input.integrity,
    classification: input.classification,
    coordinates: input.coordinates,
    duration: input.duration,
  }
}

export const section = (heading: string, ...paragraphs: string[]): ContentSection => ({ heading, paragraphs })
