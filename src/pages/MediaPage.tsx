import { Pause, Play, RotateCcw, Volume2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { WorldVisual } from '../components/WorldVisual'
import { getRelated } from '../content'
import { useElsewhere } from '../state/ElsewhereContext'
import type { ElsewherePage } from '../types'

export function MediaPage({ page }: { page: ElsewherePage }) {
  const { navigate } = useElsewhere()
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(8)
  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setProgress((current) => current >= 100 ? 0 : current + 0.7), 250)
    return () => window.clearInterval(timer)
  }, [playing])
  return <div className="media-page"><header><span>Relay Media</span><nav>Public broadcasts · Documentaries · Archive restorations</nav></header><main><section className="media-player"><div className={`media-screen${playing ? ' playing' : ''}`}><WorldVisual kind={page.imageKind} label={playing ? 'Transmission in progress' : page.title} /><div className="scanline" /></div><div className="media-controls"><button onClick={() => setPlaying((value) => !value)} aria-label={playing ? 'Pause' : 'Play'}>{playing ? <Pause /> : <Play />}</button><button onClick={() => setProgress(0)} aria-label="Restart"><RotateCcw /></button><div className="progress-track" aria-label={`Playback ${Math.round(progress)} percent`}><span style={{ width: `${progress}%` }} /></div><time>{page.duration}</time><button aria-label="Volume"><Volume2 /></button></div></section><article><p className="media-label">{page.domain} · {page.publishedAt ?? 'Public file'}</p><h1>{page.title}</h1><p>{page.summary}</p>{page.content.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}</article><aside><h2>Related media</h2>{getRelated(page).map((item) => <button key={item.id} onClick={() => navigate(`${item.domain}/${item.slug}`)}><Play /><span>{item.title}</span></button>)}</aside></main></div>
}
