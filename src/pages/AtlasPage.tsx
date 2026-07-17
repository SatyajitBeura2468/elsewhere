import { LocateFixed, MapPin, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { locationPages } from '../content/locations'
import { useElsewhere } from '../state/ElsewhereContext'
import type { ElsewherePage } from '../types'

export function AtlasPage({ page }: { page: ElsewherePage }) {
  const { navigate } = useElsewhere()
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => locationPages.filter((item) => `${item.title} ${item.location} ${item.keywords.join(' ')}`.toLowerCase().includes(query.toLowerCase())), [query])
  return <div className="atlas-page">
    <aside className="atlas-rail"><div className="atlas-brand">Common Atlas</div><label><Search /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search places" /></label><p>{filtered.length} indexed locations</p><div className="location-list">{filtered.map((item) => <button className={item.id === page.id ? 'selected' : ''} key={item.id} onClick={() => navigate(`${item.domain}/${item.slug}`)}><MapPin /><span><strong>{item.title}</strong><small>{item.location}</small></span></button>)}</div></aside>
    <div className="atlas-map" aria-label="Stylised world atlas"><div className="map-grid" /><div className="continent asia" /><div className="continent africa" /><div className="continent americas" />{locationPages.slice(0, 8).map((item, index) => <button key={item.id} className={`map-point p${index + 1}${item.id === page.id ? ' active' : ''}`} onClick={() => navigate(`${item.domain}/${item.slug}`)} aria-label={item.title}><span /></button>)}<div className="map-scale">1200 km</div></div>
    <aside className="location-panel"><div className="location-visual"><LocateFixed /><span>{page.coordinates?.[0].toFixed(3)} · {page.coordinates?.[1].toFixed(3)}</span></div><p className="location-type">Indexed location</p><h1>{page.title}</h1><p>{page.summary}</p><dl><div><dt>Location</dt><dd>{page.location}</dd></div>{page.institution && <div><dt>Operator</dt><dd>{page.institution}</dd></div>}<div><dt>Network</dt><dd>B-19 public atlas</dd></div></dl>{page.content.map((section) => <section key={section.heading}><h2>{section.heading}</h2><p>{section.paragraphs[0]}</p></section>)}</aside>
  </div>
}
