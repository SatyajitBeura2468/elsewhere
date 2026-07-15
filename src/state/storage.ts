import type { VisitorProgress } from '../types'

const STORAGE_KEY = 'elsewhere.progress.v1'

function hash(value: string) {
  let result = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index)
    result = Math.imul(result, 16777619)
  }
  return Math.abs(result >>> 0)
}

function createObserverNumber() {
  const seed = `${Date.now()}-${Math.random()}`
  return `OB-${String(hash(seed) % 1000000).padStart(6, '0')}`
}

export function createProgress(): VisitorProgress {
  return {
    version: 1,
    observerNumber: createObserverNumber(),
    firstVisitDate: new Date().toISOString(),
    discoveries: [],
    searches: [],
    visitedPages: [],
    history: [],
    bookmarks: [],
    rareAnomalies: [],
    settings: { motion: true, sound: false },
  }
}

export function loadProgress(): VisitorProgress {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return createProgress()
    const parsed = JSON.parse(stored) as VisitorProgress
    if (parsed.version !== 1) return createProgress()
    return { ...createProgress(), ...parsed, settings: Object.assign({ motion: true, sound: false }, parsed.settings) }
  } catch {
    return createProgress()
  }
}

export function saveProgress(progress: VisitorProgress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

export function clearProgress() {
  localStorage.removeItem(STORAGE_KEY)
}
