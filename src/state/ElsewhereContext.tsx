import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getPageByUrl } from '../content'
import { matchSecretQuery } from '../search/searchEngine'
import type { BrowserState, BrowserTab, ParallelIdentity, VisitorProgress } from '../types'
import { clearProgress, loadProgress, saveProgress } from './storage'

const NEW_TAB_URL = 'elsewhere://new-tab'

function titleForUrl(url: string) {
  if (url === NEW_TAB_URL) return 'New Tab'
  if (url === 'elsewhere.local/history') return 'History'
  if (url === 'elsewhere.local/settings') return 'Settings'
  if (url === 'elsewhere.local/passport') return 'Reality Passport'
  if (url === 'elsewhere.local/parallel-self') return 'Parallel Self'
  if (url === 'elsewhere.local/impossible') return 'Earth Prime'
  if (url.startsWith('index.else/search')) return `Search: ${new URLSearchParams(url.split('?')[1]).get('q') ?? ''}`
  return getPageByUrl(url)?.title ?? 'Page unavailable'
}

const newTab = (url = NEW_TAB_URL, impossible = false): BrowserTab => ({
  id: `tab-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  title: titleForUrl(url), history: [url], historyIndex: 0, loading: false, impossible,
})

function getInitialUrl() {
  const requested = new URLSearchParams(window.location.search).get('u')
  return requested || NEW_TAB_URL
}

interface ElsewhereContextValue {
  browser: BrowserState
  progress: VisitorProgress
  activeTab: BrowserTab
  currentUrl: string
  navigate: (url: string, options?: { newTab?: boolean }) => void
  search: (query: string) => void
  addTab: (url?: string) => void
  closeTab: (id: string) => void
  switchTab: (id: string) => void
  goBack: () => void
  goForward: () => void
  refresh: () => void
  toggleMenu: (force?: boolean) => void
  toggleMobileTabs: (force?: boolean) => void
  toggleBookmark: () => void
  addDiscovery: (id: string) => void
  saveParallelIdentity: (identity: ParallelIdentity) => void
  setSetting: (key: 'motion' | 'sound', value: boolean) => void
  resetExperience: () => void
}

const ElsewhereContext = createContext<ElsewhereContextValue | null>(null)

export function ElsewhereProvider({ children }: { children: ReactNode }) {
  const [browser, setBrowser] = useState<BrowserState>(() => {
    const initialTab = newTab(getInitialUrl())
    return { tabs: [initialTab], activeTabId: initialTab.id, menuOpen: false, mobileTabsOpen: false }
  })
  const [progress, setProgress] = useState<VisitorProgress>(() => loadProgress())

  const activeTab = browser.tabs.find((tab) => tab.id === browser.activeTabId) ?? browser.tabs[0]
  const currentUrl = activeTab.history[activeTab.historyIndex]

  useEffect(() => saveProgress(progress), [progress])

  useEffect(() => {
    const shareUrl = new URL(window.location.href)
    shareUrl.searchParams.set('u', currentUrl)
    window.history.replaceState({}, '', shareUrl)
  }, [currentUrl])

  const addDiscovery = useCallback((id: string) => {
    setProgress((current) => current.discoveries.includes(id) ? current : { ...current, discoveries: [...current.discoveries, id] })
  }, [])

  const recordVisit = useCallback((url: string) => {
    const page = getPageByUrl(url)
    if (!page) return
    setProgress((current) => {
      const discoveries = [...current.discoveries]
      page.unlocksDiscoveries?.forEach((item) => { if (!discoveries.includes(item)) discoveries.push(item) })
      return {
        ...current,
        discoveries,
        visitedPages: current.visitedPages.includes(page.id) ? current.visitedPages : [...current.visitedPages, page.id],
        history: [{ url, title: page.title, visitedAt: new Date().toISOString() }, ...current.history.filter((item) => item.url !== url)].slice(0, 120),
      }
    })
  }, [])

  const navigate = useCallback((url: string, options?: { newTab?: boolean }) => {
    const cleanUrl = url.replace(/^https?:\/\//, '').replace(/\/$/, '')
    if (options?.newTab) {
      const tab = newTab(cleanUrl)
      setBrowser((current) => ({ ...current, tabs: [...current.tabs, tab], activeTabId: tab.id, menuOpen: false, mobileTabsOpen: false }))
    } else {
      setBrowser((current) => ({
        ...current,
        menuOpen: false,
        mobileTabsOpen: false,
        tabs: current.tabs.map((tab) => tab.id === current.activeTabId ? {
          ...tab,
          title: titleForUrl(cleanUrl),
          history: [...tab.history.slice(0, tab.historyIndex + 1), cleanUrl],
          historyIndex: tab.historyIndex + 1,
          loading: true,
        } : tab),
      }))
      window.setTimeout(() => setBrowser((current) => ({ ...current, tabs: current.tabs.map((tab) => tab.id === current.activeTabId ? { ...tab, loading: false } : tab) })), 320)
    }
    recordVisit(cleanUrl)
    if (cleanUrl === 'elsewhere.local/impossible') addDiscovery('impossible-tab')
  }, [addDiscovery, recordVisit])

  const search = useCallback((query: string) => {
    const value = query.trim()
    if (!value) return
    const secret = matchSecretQuery(value)
    setProgress((current) => ({
      ...current,
      searches: [value, ...current.searches.filter((item) => item.toLowerCase() !== value.toLowerCase())].slice(0, 60),
      discoveries: secret && !current.discoveries.includes(secret.discovery) ? [...current.discoveries, secret.discovery] : current.discoveries,
    }))
    navigate(`index.else/search?q=${encodeURIComponent(value)}`)
  }, [navigate])

  const addTab = useCallback((url = NEW_TAB_URL) => {
    const tab = newTab(url)
    setBrowser((current) => ({ ...current, tabs: [...current.tabs, tab], activeTabId: tab.id, menuOpen: false, mobileTabsOpen: false }))
  }, [])

  const closeTab = useCallback((id: string) => {
    setBrowser((current) => {
      if (current.tabs.length === 1) {
        const tab = newTab()
        return { ...current, tabs: [tab], activeTabId: tab.id, mobileTabsOpen: false }
      }
      const index = current.tabs.findIndex((tab) => tab.id === id)
      const tabs = current.tabs.filter((tab) => tab.id !== id)
      const activeTabId = current.activeTabId === id ? tabs[Math.max(0, index - 1)].id : current.activeTabId
      return { ...current, tabs, activeTabId }
    })
  }, [])

  const switchTab = useCallback((id: string) => setBrowser((current) => ({ ...current, activeTabId: id, mobileTabsOpen: false })), [])

  const moveHistory = useCallback((direction: -1 | 1) => {
    setBrowser((current) => ({ ...current, tabs: current.tabs.map((tab) => {
      if (tab.id !== current.activeTabId) return tab
      const nextIndex = Math.max(0, Math.min(tab.history.length - 1, tab.historyIndex + direction))
      return { ...tab, historyIndex: nextIndex, title: titleForUrl(tab.history[nextIndex]) }
    }) }))
  }, [])

  const refresh = useCallback(() => {
    setBrowser((current) => ({ ...current, tabs: current.tabs.map((tab) => tab.id === current.activeTabId ? { ...tab, loading: true } : tab) }))
    window.setTimeout(() => setBrowser((current) => ({ ...current, tabs: current.tabs.map((tab) => tab.id === current.activeTabId ? { ...tab, loading: false } : tab) })), 520)
  }, [])

  useEffect(() => {
    if (progress.discoveries.length < 6 || progress.rareAnomalies.includes('impossible-tab-created')) return
    const timer = window.setTimeout(() => {
      const tab = newTab('elsewhere.local/impossible', true)
      setBrowser((current) => ({ ...current, tabs: [...current.tabs, tab] }))
      setProgress((current) => ({ ...current, rareAnomalies: [...current.rareAnomalies, 'impossible-tab-created'] }))
    }, 1300)
    return () => window.clearTimeout(timer)
  }, [progress.discoveries.length, progress.rareAnomalies])

  const value = useMemo<ElsewhereContextValue>(() => ({
    browser, progress, activeTab, currentUrl, navigate, search, addTab, closeTab, switchTab,
    goBack: () => moveHistory(-1), goForward: () => moveHistory(1), refresh,
    toggleMenu: (force) => setBrowser((current) => ({ ...current, menuOpen: force ?? !current.menuOpen })),
    toggleMobileTabs: (force) => setBrowser((current) => ({ ...current, mobileTabsOpen: force ?? !current.mobileTabsOpen })),
    toggleBookmark: () => setProgress((current) => ({ ...current, bookmarks: current.bookmarks.includes(currentUrl) ? current.bookmarks.filter((item) => item !== currentUrl) : [...current.bookmarks, currentUrl] })),
    addDiscovery,
    saveParallelIdentity: (identity) => setProgress((current) => ({ ...current, parallelIdentity: identity, discoveries: current.discoveries.includes('parallel-record') ? current.discoveries : [...current.discoveries, 'parallel-record'] })),
    setSetting: (key, settingValue) => setProgress((current) => ({ ...current, settings: { ...current.settings, [key]: settingValue } })),
    resetExperience: () => { clearProgress(); const next = loadProgress(); setProgress(next); const tab = newTab(); setBrowser({ tabs: [tab], activeTabId: tab.id, menuOpen: false, mobileTabsOpen: false }) },
  }), [activeTab, addDiscovery, addTab, browser, closeTab, currentUrl, moveHistory, navigate, progress, refresh, search, switchTab])

  return <ElsewhereContext.Provider value={value}>{children}</ElsewhereContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useElsewhere() {
  const context = useContext(ElsewhereContext)
  if (!context) throw new Error('useElsewhere must be used within ElsewhereProvider')
  return context
}
