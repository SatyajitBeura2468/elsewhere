import { describe, expect, it } from 'vitest'
import { deterministicIdentity, integrityStage } from '../state/progression'
import { createProgress } from '../state/storage'

describe('narrative progression', () => {
  it('creates deterministic parallel identities', () => {
    const first = deterministicIdentity('Satyajit', 'Bhawanipatna', 'Astronomy', 'OB-123456')
    const second = deterministicIdentity('Satyajit', 'Bhawanipatna', 'Astronomy', 'OB-123456')
    expect(first).toEqual(second)
    expect(first.city).toBe('Bhawanipatna')
    expect(first.identifier).toMatch(/^B19-/)
  })

  it('advances integrity through restrained stages', () => {
    const progress = createProgress()
    expect(integrityStage(progress)).toBe('Stable')
    progress.discoveries = Array.from({ length: 6 }, (_, index) => `d-${index}`)
    expect(integrityStage(progress)).toBe('Observer recognition')
    progress.discoveries = Array.from({ length: 12 }, (_, index) => `d-${index}`)
    expect(integrityStage(progress)).toBe('External contact')
  })
})
