import { ArrowUpRight, Clock3, SearchX } from 'lucide-react'
import { SearchBox } from '../components/SearchBox'
import { searchPages, serviceLabel } from '../search/searchEngine'
import { useElsewhere } from '../state/ElsewhereContext'

export function SearchResultsPage({ url }: { url: string }) {
  const { progress, navigate } = useElsewhere()
  const query = new URLSearchParams(url.split('?')[1]).get('q') ?? ''
  const response = searchPages(query, progress.discoveries)
  return (
    <section className="search-results-page">
      <header className="search-results-header">
        <a className="index-wordmark" onClick={() => navigate('elsewhere://new-tab')}>Elsewhere</a>
        <SearchBox initialValue={query} />
      </header>
      <div className="results-layout">
        <main>
          <div className="result-meta"><span>{response.results.length || 'No'} indexed results</span><span>Network B-19</span></div>
          {response.specialResponse && <aside className="special-response"><Clock3 size={17} /><span>{response.specialResponse}</span></aside>}
          {response.results.length ? <div className="result-list">
            {response.results.map((page) => <article className="search-result" key={page.id}>
              <div className="result-source"><span>{serviceLabel(page.service)}</span><span>{page.domain}</span></div>
              <h2><button onClick={() => navigate(`${page.domain}/${page.slug}`)}>{page.title}<ArrowUpRight size={17} /></button></h2>
              <p>{page.summary}</p>
              <div className="result-details">{page.publishedAt && <span>{page.publishedAt}</span>}{page.location && <span>{page.location}</span>}{page.classification && <span>{page.classification}</span>}</div>
            </article>)}
          </div> : <div className="no-results"><SearchX /><h2>No indexed page matched “{query}”</h2><p>Try a place, person, mission, publication or broader phrase. Some archive records are not available from the public index.</p><button onClick={() => navigate('elsewhere://new-tab')}>Return to new tab</button></div>}
        </main>
        <aside className="search-aside">
          <h3>Search notes</h3>
          <p>Results combine the public network, civic directories and pages available at your current archive access.</p>
          {progress.searches.length > 1 && <><h3>Recent</h3>{progress.searches.slice(1, 6).map((item) => <button key={item} onClick={() => navigate(`index.else/search?q=${encodeURIComponent(item)}`)}>{item}</button>)}</>}
        </aside>
      </div>
    </section>
  )
}
