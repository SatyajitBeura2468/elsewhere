import { ArrowRight } from 'lucide-react'
import { SearchBox } from '../components/SearchBox'
import { useElsewhere } from '../state/ElsewhereContext'

const prompts = ['What happened to the Moon?', 'Search your hometown', 'Who was first on the Moon?', 'Who are you here?', 'Today’s news']

export function NewTabPage() {
  const { search, navigate, progress } = useElsewhere()
  const choose = (prompt: string) => {
    if (prompt === 'Who are you here?') navigate('elsewhere.local/parallel-self')
    else if (prompt === 'Today’s news') navigate('daily.meridian/today')
    else if (prompt === 'Search your hometown') search(progress.parallelIdentity?.city || 'Bhawanipatna')
    else search(prompt)
  }
  return (
    <section className="new-tab-page" aria-labelledby="elsewhere-title">
      <div className="new-tab-center">
        <h1 id="elsewhere-title">Elsewhere</h1>
        <p>Search somewhere else.</p>
        <SearchBox large autoFocus />
        <nav className="prompt-list" aria-label="Suggested searches">
          {prompts.map((prompt) => <button key={prompt} onClick={() => choose(prompt)}><span>{prompt}</span><ArrowRight aria-hidden="true" /></button>)}
        </nav>
      </div>
      {progress.searches.length > 0 && <div className="returning-note">Your local index remembers {progress.searches.length} {progress.searches.length === 1 ? 'search' : 'searches'}.</div>}
    </section>
  )
}
