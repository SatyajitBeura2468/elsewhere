import { ArrowLeft, ArrowRight, Bookmark, MoreVertical, RefreshCw, Search, ShieldCheck } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useElsewhere } from '../state/ElsewhereContext'

export function Toolbar() {
  const { activeTab, currentUrl, goBack, goForward, refresh, navigate, search, progress, toggleBookmark, toggleMenu } = useElsewhere()
  const [value, setValue] = useState(() => currentUrl === 'elsewhere://new-tab' ? '' : currentUrl)
  const inputRef = useRef<HTMLInputElement>(null)
  const canBack = activeTab.historyIndex > 0
  const canForward = activeTab.historyIndex < activeTab.history.length - 1
  const bookmarked = progress.bookmarks.includes(currentUrl)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'l') { event.preventDefault(); inputRef.current?.focus(); inputRef.current?.select() }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const commit = () => {
    const entry = value.trim()
    if (!entry) return
    if (/^[a-z0-9.-]+\.[a-z]+\//i.test(entry) || entry.startsWith('elsewhere.')) navigate(entry)
    else search(entry)
  }
  const submit = (event: FormEvent) => { event.preventDefault(); commit() }

  return (
    <div className="toolbar">
      <div className="nav-controls">
        <button onClick={goBack} disabled={!canBack} aria-label="Back"><ArrowLeft /></button>
        <button className="forward-button" onClick={goForward} disabled={!canForward} aria-label="Forward"><ArrowRight /></button>
        <button onClick={refresh} aria-label="Refresh"><RefreshCw className={activeTab.loading ? 'spin' : ''} /></button>
      </div>
      <form className="address-form" onSubmit={submit} role="search">
        <span className="address-status" aria-hidden="true">{currentUrl.startsWith('archive.') ? <ShieldCheck size={17} /> : <Search size={18} />}</span>
        <input ref={inputRef} value={value} onChange={(event) => setValue(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); commit() } }} placeholder="Search or enter address" aria-label="Address and search" autoCapitalize="off" autoCorrect="off" />
      </form>
      <button className={`bookmark-button${bookmarked ? ' selected' : ''}`} onClick={toggleBookmark} aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark this page'}><Bookmark fill={bookmarked ? 'currentColor' : 'none'} /></button>
      <button className="menu-button" onClick={() => toggleMenu()} aria-label="Browser menu" aria-haspopup="menu"><MoreVertical /></button>
      {activeTab.loading && <div className="loading-line" aria-label="Page loading" />}
    </div>
  )
}
