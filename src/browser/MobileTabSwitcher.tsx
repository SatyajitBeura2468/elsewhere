import { FileText, Globe2, X } from 'lucide-react'
import { useElsewhere } from '../state/ElsewhereContext'

export function MobileTabSwitcher() {
  const { browser, closeTab, switchTab, toggleMobileTabs } = useElsewhere()
  if (!browser.mobileTabsOpen) return null
  return (
    <div className="mobile-tabs-backdrop" onMouseDown={() => toggleMobileTabs(false)}>
      <section className="mobile-tabs-sheet" role="dialog" aria-modal="true" aria-label="Open tabs" onMouseDown={(event) => event.stopPropagation()}>
        <div className="sheet-handle" />
        <header><h2>Open tabs</h2><button onClick={() => toggleMobileTabs(false)} aria-label="Close tab switcher"><X /></button></header>
        <div role="tablist">
          {browser.tabs.map((tab) => <div className={`mobile-tab-row${tab.id === browser.activeTabId ? ' active' : ''}`} key={tab.id}>
            <button role="tab" aria-selected={tab.id === browser.activeTabId} onClick={() => switchTab(tab.id)}>{tab.title.includes('Archive') ? <FileText /> : <Globe2 />}<span>{tab.title}</span></button>
            <button onClick={() => closeTab(tab.id)} aria-label={`Close ${tab.title}`}><X /></button>
          </div>)}
        </div>
      </section>
    </div>
  )
}
