import { Archive, ChevronRight, FileKey2, FileText, Folder, LockKeyhole, Map, Search } from 'lucide-react'
import { ExportEvidence } from '../components/ExportEvidence'
import { archivePages } from '../content/archives'
import { getRelated } from '../content'
import { useElsewhere } from '../state/ElsewhereContext'
import type { ElsewherePage } from '../types'

export function ArchivePage({ page }: { page: ElsewherePage }) {
  const { navigate } = useElsewhere()
  if (page.id === 'archive-index') return <ArchiveIndex />
  const related = getRelated(page)
  return <div className="archive-page">
    <aside className="archive-nav">
      <div className="archive-nav-brand">Archive <span /></div>
      <button onClick={() => navigate('archive.luna/index')}><Archive />Archive Index</button>
      <button><Folder />Mission Records<ChevronRight /></button>
      <button className="selected"><FileText />{page.id.includes('signal') || page.id.includes('observatory') ? 'Signal Event One' : 'Open document'}</button>
      <button onClick={() => navigate('archive.luna/cartography/lrm-12')}><Map />Lunar Cartography</button>
      <button><FileKey2 />Access Requests</button>
      <div className="archive-search"><Search /><input aria-label="Archive search" placeholder="Archive Search" /></div>
    </aside>
    <main className="archive-document">
      <header><span>{page.id.toUpperCase().replace(/-/g, ' ')} · B-19</span>{page.classification && <strong><LockKeyhole />{page.classification}</strong>}</header>
      <h1>{page.title}</h1>
      <div className="archive-date">{page.publishedAt ?? '17 October 1973'}</div>
      <div className="classification">{page.classification?.toUpperCase()}</div>
      {page.content.map((section, index) => <section key={section.heading}><h2>{index + 1}. {section.heading}</h2>{section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraph} className={paragraph.includes('External index') || paragraph.includes('We can see') ? 'anomaly-line' : ''}>{paragraphIndex === 1 && index === 0 ? <>{paragraph.split(' ').slice(0, 8).join(' ')} <span className="redaction">redacted record</span> {paragraph.split(' ').slice(12).join(' ')}</> : paragraph}</p>)}</section>)}
    </main>
    <aside className="evidence-rail">
      <ExportEvidence page={page} compact />
      <h2>Evidence</h2>
      <div className="lunar-map"><div className="map-crater c1" /><div className="map-crater c2" /><div className="map-crater c3" /><span>SEA OF<br/>TRANQUILLITY</span><i /></div>
      <small>Map LRM-12 · 20 July 1969</small>
      <h3>Signal waveform</h3>
      <div className="waveform" aria-label="Signal waveform"><span /></div>
      <small>Waveform ID: GS-73-01-A</small>
      <div className="related-list"><h3>Related records</h3>{related.slice(0, 5).map((item) => <button key={item.id} onClick={() => navigate(`${item.domain}/${item.slug}`)}><FileText /><span>{item.title}</span></button>)}</div>
    </aside>
  </div>
}

function ArchiveIndex() {
  const { navigate, progress } = useElsewhere()
  return <section className="archive-index-page">
    <header><div><p>Lunar Research Archive</p><h1>Records made public by the Reykjavik Accord</h1></div><span>{progress.discoveries.length < 4 ? 'Public access' : 'Observer access · expanded'}</span></header>
    <nav className="archive-filter"><button className="active">All records</button><button>Mission</button><button>Signal</button><button>Cartography</button><button>Personnel</button></nav>
    <div className="archive-table" role="table" aria-label="Archive documents">
      <div className="archive-row archive-head" role="row"><span>Record</span><span>Collection</span><span>Access</span><span>Updated</span></div>
      {archivePages.slice(1).map((item) => {
        const locked = item.requiredDiscoveries?.some((required) => !progress.discoveries.includes(required))
        return <button className="archive-row" role="row" key={item.id} onClick={() => navigate(`${item.domain}/${item.slug}`)}><span><FileText />{item.title}</span><span>{item.keywords[0]}</span><span className={locked ? 'locked' : ''}>{locked ? 'Restricted' : item.classification}</span><span>{item.updatedAt}</span></button>
      })}
    </div>
  </section>
}
