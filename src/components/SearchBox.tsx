import { ArrowRight, Search } from 'lucide-react'
import { useMemo, useState, type FormEvent, type KeyboardEvent } from 'react'
import { getSuggestions } from '../search/searchEngine'
import { useElsewhere } from '../state/ElsewhereContext'

export function SearchBox({ large = false, initialValue = '', autoFocus = false }: { large?: boolean; initialValue?: string; autoFocus?: boolean }) {
  const { search, progress, navigate } = useElsewhere()
  const [value, setValue] = useState(initialValue)
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const suggestions = useMemo(() => getSuggestions(value, progress.discoveries), [progress.discoveries, value])
  const submitValue = (query: string) => {
    if (query === 'Who are you here?') navigate('elsewhere.local/parallel-self')
    else if (query === 'Today’s news') navigate('daily.meridian/today')
    else if (query === 'Search your hometown') search('Bhawanipatna')
    else search(query)
    setOpen(false)
  }
  const submit = (event: FormEvent) => { event.preventDefault(); if (value.trim()) submitValue(value) }
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      submitValue(activeIndex >= 0 ? suggestions[activeIndex] : value)
      return
    }
    if (!open) return
    if (event.key === 'ArrowDown') { event.preventDefault(); setActiveIndex((index) => Math.min(suggestions.length - 1, index + 1)) }
    if (event.key === 'ArrowUp') { event.preventDefault(); setActiveIndex((index) => Math.max(-1, index - 1)) }
    if (event.key === 'Escape') setOpen(false)
  }
  return (
    <div className={`search-box-wrap${large ? ' large' : ''}`}>
      <form className="search-box" role="search" onSubmit={submit}>
        <Search aria-hidden="true" />
        <input value={value} onChange={(event) => { setValue(event.target.value); setOpen(true); setActiveIndex(-1) }} onFocus={() => setOpen(true)} onKeyDown={onKeyDown} placeholder="Search the other internet" aria-label="Search the other internet" aria-expanded={open} aria-controls="search-suggestions" autoFocus={autoFocus} />
        <button type="submit" aria-label="Search"><ArrowRight /></button>
      </form>
      {open && value.trim() && suggestions.length > 0 && <div className="search-suggestions" id="search-suggestions" role="listbox">
        {suggestions.map((suggestion, index) => <button key={suggestion} role="option" aria-selected={index === activeIndex} className={index === activeIndex ? 'active' : ''} onMouseDown={(event) => event.preventDefault()} onClick={() => submitValue(suggestion)}><Search size={15} /><span>{suggestion}</span></button>)}
      </div>}
    </div>
  )
}
