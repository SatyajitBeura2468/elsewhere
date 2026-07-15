import { describe, expect, it } from 'vitest'
import { allPages, contentCounts } from '../content'
import { searchPages, secretQueries } from '../search/searchEngine'

describe('Elsewhere content index', () => {
  it('ships the required first-release depth', () => {
    expect(allPages).toHaveLength(80)
    expect(contentCounts.encyclopaedia).toBeGreaterThanOrEqual(15)
    expect(contentCounts.news).toBeGreaterThanOrEqual(12)
    expect(contentCounts.atlas).toBeGreaterThanOrEqual(10)
    expect(contentCounts.archive).toBeGreaterThanOrEqual(8)
    expect(contentCounts.media).toBeGreaterThanOrEqual(6)
    expect(secretQueries).toHaveLength(12)
  })

  it('finds the core Apollo path and tolerates typos', () => {
    expect(searchPages('Apollo 11').results[0].id).toBe('apollo-11')
    expect(searchPages('Bhawanipattna').results.some((page) => page.id === 'bhawanipatna-annex')).toBe(true)
  })

  it('keeps restricted pages out of public search until unlocked', () => {
    expect(searchPages('external network logs').results.some((page) => page.id === 'external-network-logs')).toBe(false)
    expect(searchPages('external network logs', ['lab-found']).results.some((page) => page.id === 'external-network-logs')).toBe(true)
  })
})
