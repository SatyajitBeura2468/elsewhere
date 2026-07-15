import { AlertTriangle, ArrowRight, Bookmark, Clock3, Eye, History, Power, Radio, RotateCcw, Search, Settings, ShieldCheck } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { IdentityCard } from '../components/IdentityCard'
import { getPageByUrl, pageById } from '../content'
import { useElsewhere } from '../state/ElsewhereContext'
import { deterministicIdentity, integrityPercent, integrityStage } from '../state/progression'

export function ParallelSelfPage() {
  const { progress, saveParallelIdentity, navigate } = useElsewhere()
  const [nickname, setNickname] = useState(progress.parallelIdentity?.nickname ?? '')
  const [city, setCity] = useState(progress.parallelIdentity?.city ?? '')
  const [interest, setInterest] = useState(progress.parallelIdentity?.interest ?? '')
  const submit = (event: FormEvent) => { event.preventDefault(); saveParallelIdentity(deterministicIdentity(nickname, city, interest, progress.observerNumber)) }
  return <section className="parallel-page"><header><div><p>Common citizen index</p><h1>Who are you here?</h1><p>Search for a possible B-19 public record using only details you choose to enter.</p></div><Radio /></header><div className="parallel-layout"><form onSubmit={submit}><label>First name or nickname<input required maxLength={40} value={nickname} onChange={(event) => setNickname(event.target.value)} placeholder="What should the index search?" /></label><label>City<input required maxLength={60} value={city} onChange={(event) => setCity(event.target.value)} placeholder="A city you know" /></label><label>Interest or field<input required maxLength={60} value={interest} onChange={(event) => setInterest(event.target.value)} placeholder="Architecture, astronomy, music…" /></label><button type="submit"><Search />Search public records</button><small>Deterministic local result. No account, fingerprinting or network lookup.</small></form>{progress.parallelIdentity ? <div><IdentityCard identity={progress.parallelIdentity} /><article><h2>Record summary</h2><p>{progress.parallelIdentity.biography}</p><dl><div><dt>Institution</dt><dd>{progress.parallelIdentity.institution}</dd></div><div><dt>Speciality</dt><dd>{progress.parallelIdentity.specialty}</dd></div><div><dt>Current location</dt><dd>{progress.parallelIdentity.location}</dd></div></dl><button className="text-action" onClick={() => navigate('public.record/observer/local')}>Compare observer record <ArrowRight /></button></article></div> : <aside><Eye /><h2>No query submitted</h2><p>The index will derive one repeatable alternate identity from your three entries. It does not search the real internet.</p></aside>}</div></section>
}

export function PassportPage() {
  const { progress, navigate } = useElsewhere()
  const stage = integrityStage(progress)
  if (!progress.parallelIdentity) return <section className="empty-system-page"><ShieldCheck /><h1>Your Reality Passport is not ready</h1><p>Create a parallel-self record to establish a local timeline identity.</p><button onClick={() => navigate('elsewhere.local/parallel-self')}>Search your parallel self</button></section>
  return <section className="passport-page"><header><p>Persistent local artefact</p><h1>Reality Passport</h1><p>A record of what this browser session has been permitted to see.</p></header><div className="passport-layout"><IdentityCard identity={progress.parallelIdentity} passport /><aside><div className="integrity-diagnostic"><span style={{ width: `${integrityPercent(progress)}%` }} /><strong>{stage}</strong></div><dl><div><dt>Discoveries found</dt><dd>{progress.discoveries.length}</dd></div><div><dt>Archive access</dt><dd>Level {Math.min(3, Math.floor(progress.discoveries.length / 4) + 1)}</dd></div><div><dt>Rare anomalies</dt><dd>{progress.rareAnomalies.length}</dd></div><div><dt>First visit</dt><dd>{new Date(progress.firstVisitDate).toLocaleDateString()}</dd></div></dl><h2>Discovery marks</h2><div className="discovery-marks">{progress.discoveries.slice(0, 12).map((item) => <span key={item}>{item.replace(/-/g, ' ')}</span>)}</div></aside></div></section>
}

export function HistoryPage() {
  const { progress, navigate } = useElsewhere()
  return <section className="history-page"><header><History /><div><h1>History</h1><p>Pages opened inside Elsewhere. Stored only in this browser.</p></div></header>{progress.history.length ? <div className="history-list">{progress.history.map((item) => <button key={`${item.url}-${item.visitedAt}`} onClick={() => navigate(item.url)}><Clock3 /><span><strong>{item.title}</strong><small>{item.url}</small></span><time>{new Date(item.visitedAt).toLocaleString()}</time></button>)}</div> : <div className="empty-list">No pages visited yet.</div>}</section>
}

export function BookmarksPage() {
  const { progress, navigate } = useElsewhere()
  return <section className="history-page"><header><Bookmark /><div><h1>Bookmarks</h1><p>Saved pages remain on this device.</p></div></header>{progress.bookmarks.length ? <div className="history-list">{progress.bookmarks.map((url) => <button key={url} onClick={() => navigate(url)}><Bookmark /><span><strong>{getPageByUrl(url)?.title ?? url.split('/').pop()?.replace(/-/g, ' ')}</strong><small>{url}</small></span></button>)}</div> : <div className="empty-list">No bookmarked pages.</div>}</section>
}

export function SettingsPage() {
  const { progress, setSetting, resetExperience } = useElsewhere()
  const [confirm, setConfirm] = useState(false)
  return <section className="settings-page"><header><Settings /><div><h1>Settings</h1><p>Controls for atmosphere, accessibility and local progress.</p></div></header><div className="settings-list"><label><span><strong>Interface motion</strong><small>Transitions and restrained narrative effects. Reduced-motion system settings still take priority.</small></span><input type="checkbox" checked={progress.settings.motion} onChange={(event) => setSetting('motion', event.target.checked)} /></label><label><span><strong>Interface sound</strong><small>Quiet clicks and signal tones. Sound remains off until enabled.</small></span><input type="checkbox" checked={progress.settings.sound} onChange={(event) => setSetting('sound', event.target.checked)} /></label><div className="settings-danger"><span><strong>Reset experience</strong><small>Erase local searches, pages, discoveries, identity and observer number.</small></span>{confirm ? <div><button onClick={() => setConfirm(false)}>Cancel</button><button className="danger" onClick={resetExperience}><RotateCcw />Erase local progress</button></div> : <button onClick={() => setConfirm(true)}>Reset…</button>}</div></div></section>
}

export function AboutPage() {
  const about = pageById.get('about-fiction')!
  const { navigate } = useElsewhere()
  return <section className="about-page"><header><div className="about-mark">E</div><div><h1>About Elsewhere</h1><p>The internet from somewhere else.</p></div></header><div className="about-copy">{about.content.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}<section><h2>How the fiction is presented</h2><p>Fictional news avoids real emergency claims and living public figures. Exported evidence always carries an Interactive Fiction mark. Alternate institutional identities are original.</p></section><button onClick={() => navigate('elsewhere.local/settings')}><Settings />Privacy and reset settings</button></div></section>
}

export function ImpossiblePage() {
  const { progress, navigate, addDiscovery } = useElsewhere()
  const [acknowledged, setAcknowledged] = useState(false)
  const reveal = () => { setAcknowledged(true); addDiscovery('impossible-tab') }
  return <section className="impossible-page"><div className="impossible-index"><Power /><span>EXTERNAL INDEX</span></div><h1>{acknowledged ? 'This tab was opened from the other side.' : 'This page was not available when you opened it.'}</h1><p>{acknowledged ? `Observer ${progress.observerNumber} is not present in the B-19 civic register. The request path nevertheless remains active.` : 'Its source reports a creation time later than the current session.'}</p>{acknowledged ? <button onClick={() => navigate('public.record/observer/local')}>Open observer record <ArrowRight /></button> : <button onClick={reveal}>Inspect source</button>}<small>No device permissions were requested. This message uses only Elsewhere session activity.</small></section>
}

export function ErrorPage({ url }: { url: string }) {
  const { navigate, search } = useElsewhere()
  return <section className="error-page"><AlertTriangle /><p>INDEX ROUTE UNAVAILABLE</p><h1>This address does not resolve on the B-19 network.</h1><code>{url}</code><div><button onClick={() => navigate('elsewhere://new-tab')}>Open new tab</button><button onClick={() => search(url.split('/').pop()?.replace(/-/g, ' ') ?? url)}>Search instead</button></div></section>
}
