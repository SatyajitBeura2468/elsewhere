import { archivePages } from './archives'
import { encyclopaediaPages } from './encyclopaedia'
import { locationPages } from './locations'
import { mediaPages } from './media'
import { miscellaneousPages } from './miscellaneous'
import { newsPages } from './news'
import { recordPages } from './records'
import type { ElsewherePage } from '../types'

export const allPages: ElsewherePage[] = [
  ...encyclopaediaPages,
  ...newsPages,
  ...locationPages,
  ...recordPages,
  ...archivePages,
  ...mediaPages,
  ...miscellaneousPages,
]

export const pageById = new Map(allPages.map((item) => [item.id, item]))
export const pageByUrl = new Map(allPages.map((item) => [`${item.domain}/${item.slug}`, item]))

export function getPageByUrl(url: string) {
  return pageByUrl.get(url.replace(/^https?:\/\//, '').replace(/\/$/, ''))
}

export function getRelated(page: ElsewherePage) {
  return page.relatedPageIds.map((id) => pageById.get(id)).filter((item): item is ElsewherePage => Boolean(item))
}

export const contentCounts = allPages.reduce<Record<string, number>>((counts, item) => {
  counts[item.service] = (counts[item.service] ?? 0) + 1
  return counts
}, {})
