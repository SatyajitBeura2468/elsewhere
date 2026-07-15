import { ArrowRight, BookOpen, CalendarDays, ChevronRight, MapPin } from 'lucide-react'
import { ExportEvidence } from '../components/ExportEvidence'
import { WorldVisual } from '../components/WorldVisual'
import { getRelated } from '../content'
import { serviceLabel } from '../search/searchEngine'
import { useElsewhere } from '../state/ElsewhereContext'
import type { ElsewherePage } from '../types'

export function ArticlePage({ page }: { page: ElsewherePage }) {
  const { navigate } = useElsewhere()
  const related = getRelated(page)
  const isNews = page.service === 'news'
  const isEncyclopaedia = page.service === 'encyclopaedia'
  return (
    <div className={`article-page service-${page.service}`}>
      <header className="article-service-header">
        <button className="service-brand" onClick={() => navigate(isNews ? 'daily.meridian/today' : 'elsewhere://new-tab')}>{isNews ? 'The Daily Meridian' : isEncyclopaedia ? 'Common Index' : serviceLabel(page.service)}</button>
        <nav>{isNews ? <><button onClick={() => navigate('daily.meridian/today')}>Latest</button><button onClick={() => navigate('atlas.world/selene-civic-district')}>World</button><button onClick={() => navigate('daily.meridian/orbital-freight-shares-rise-on-dock-expansion')}>Markets</button></> : <><span>Public network reference</span><span>Revised {page.updatedAt}</span></>}</nav>
      </header>
      <div className="article-shell">
        <main className="article-main">
          <div className="article-kicker">{serviceLabel(page.service)}{page.classification ? ` · ${page.classification}` : ''}</div>
          <h1>{page.title}</h1>
          <p className="article-lead">{page.summary}</p>
          <div className="article-byline">
            {page.author && <span>By {page.author}</span>}
            {page.publishedAt && <span><CalendarDays size={15} />{page.publishedAt}</span>}
            {page.location && <span><MapPin size={15} />{page.location}</span>}
          </div>
          {(isNews || page.imageKind) && <WorldVisual kind={page.imageKind} label={isNews ? `${page.title} · Meridian file illustration` : undefined} />}
          {page.content.map((section, index) => <section id={`section-${index}`} className="article-section" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.quote && <blockquote>{section.quote}</blockquote>}
            {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
          </section>)}
          <div className="article-revision"><BookOpen size={16} /><span>Last revised {page.updatedAt}. Sources belong to the B-19 public index.</span></div>
        </main>
        <aside className="article-rail">
          {(isEncyclopaedia || page.service === 'science') && <nav className="toc" aria-label="Article contents"><h2>Contents</h2>{page.content.map((section, index) => <a href={`#section-${index}`} key={section.heading}><span>{String(index + 1).padStart(2, '0')}</span>{section.heading}</a>)}</nav>}
          <ExportEvidence page={page} />
          {related.length > 0 && <div className="related-list"><h2>Related</h2>{related.slice(0, 5).map((item) => <button onClick={() => navigate(`${item.domain}/${item.slug}`)} key={item.id}><span>{item.title}</span><ChevronRight size={16} /></button>)}</div>}
        </aside>
      </div>
      {isNews && related.length > 0 && <section className="more-stories"><h2>More from the Meridian</h2>{related.slice(0, 3).map((item) => <button key={item.id} onClick={() => navigate(`${item.domain}/${item.slug}`)}><span>{item.title}</span><ArrowRight /></button>)}</section>}
    </div>
  )
}
