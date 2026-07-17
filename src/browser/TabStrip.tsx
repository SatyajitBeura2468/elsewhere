import { FileText, Globe2, LoaderCircle, Plus, X } from 'lucide-react'
import { useElsewhere } from '../state/ElsewhereContext'

export function TabStrip() {
  const { browser, addTab, closeTab, switchTab, toggleMobileTabs } = useElsewhere()
  return (
    <div className="tab-strip" role="tablist" aria-label="Open pages">
      <button className="mobile-tab-count" onClick={() => toggleMobileTabs()} aria-label={`Show ${browser.tabs.length} open tabs`}>
        <span>{browser.tabs.length}</span>
      </button>
      <div className="brand-mini" aria-label="Elsewhere">Elsewhere</div>
      <div className="tab-scroll">
        {browser.tabs.map((tab) => {
          const active = tab.id === browser.activeTabId
          return (
            <div key={tab.id} className={`browser-tab${active ? ' active' : ''}${tab.impossible ? ' impossible' : ''}`} role="presentation">
              <button className="tab-main" role="tab" aria-selected={active} tabIndex={active ? 0 : -1} onClick={() => switchTab(tab.id)}>
                {tab.loading ? <LoaderCircle className="tab-loader" size={16} /> : tab.title.includes('Archive') ? <FileText size={15} /> : <Globe2 size={15} />}
                <span>{tab.title}</span>
              </button>
              <button className="tab-close" onClick={() => closeTab(tab.id)} aria-label={`Close ${tab.title}`}><X size={15} /></button>
            </div>
          )
        })}
      </div>
      <button className="new-tab-button" onClick={() => addTab()} aria-label="New tab"><Plus size={20} /></button>
      <div className="window-breathing-room" aria-hidden="true" />
    </div>
  )
}
