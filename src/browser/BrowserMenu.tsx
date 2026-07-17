import { Bookmark, CircleHelp, History, IdCard, Settings, UserSearch, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useElsewhere } from '../state/ElsewhereContext'

const items = [
  { label: 'Search your parallel self', url: 'elsewhere.local/parallel-self', icon: UserSearch },
  { label: 'Reality Passport', url: 'elsewhere.local/passport', icon: IdCard },
  { label: 'History', url: 'elsewhere.local/history', icon: History },
  { label: 'Bookmarks', url: 'elsewhere.local/bookmarks', icon: Bookmark },
  { label: 'Settings', url: 'elsewhere.local/settings', icon: Settings },
  { label: 'About Elsewhere', url: 'elsewhere.local/about', icon: CircleHelp },
]

export function BrowserMenu() {
  const { browser, navigate, toggleMenu } = useElsewhere()
  const menuRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!browser.menuOpen) return
    menuRef.current?.querySelector<HTMLButtonElement>('button')?.focus()
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') toggleMenu(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [browser.menuOpen, toggleMenu])
  if (!browser.menuOpen) return null
  return (
    <div className="browser-menu-backdrop" onMouseDown={() => toggleMenu(false)}>
      <div className="browser-menu" role="menu" aria-label="Elsewhere browser menu" ref={menuRef} onMouseDown={(event) => event.stopPropagation()}>
        <div className="browser-menu-title"><span>Elsewhere</span><button onClick={() => toggleMenu(false)} aria-label="Close menu"><X size={18} /></button></div>
        {items.map(({ label, url, icon: Icon }) => <button key={url} role="menuitem" onClick={() => navigate(url)}><Icon size={18} /><span>{label}</span></button>)}
        <p>Interactive Fiction · Local progress only</p>
      </div>
    </div>
  )
}
