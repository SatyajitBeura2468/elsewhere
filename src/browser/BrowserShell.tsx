import { useEffect } from 'react'
import { useElsewhere } from '../state/ElsewhereContext'
import { PageRouter } from '../pages/PageRouter'
import { BrowserMenu } from './BrowserMenu'
import { MobileTabSwitcher } from './MobileTabSwitcher'
import { StatusBar } from './StatusBar'
import { TabStrip } from './TabStrip'
import { Toolbar } from './Toolbar'

export function BrowserShell() {
  const { addTab, closeTab, activeTab, currentUrl, goBack, goForward, refresh, progress } = useElsewhere()
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 't') { event.preventDefault(); addTab() }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'w') { event.preventDefault(); closeTab(activeTab.id) }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'r') { event.preventDefault(); refresh() }
      if (event.altKey && event.key === 'ArrowLeft') { event.preventDefault(); goBack() }
      if (event.altKey && event.key === 'ArrowRight') { event.preventDefault(); goForward() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeTab.id, addTab, closeTab, goBack, goForward, refresh])

  return (
    <div className={`browser-shell${progress.settings.motion ? '' : ' motion-disabled'}`}>
      <header className="browser-chrome"><TabStrip /><Toolbar key={currentUrl} /></header>
      <main className="browser-viewport" id="main-content"><PageRouter /></main>
      <StatusBar />
      <BrowserMenu />
      <MobileTabSwitcher />
    </div>
  )
}
