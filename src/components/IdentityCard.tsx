import { Download } from 'lucide-react'
import { toPng } from 'html-to-image'
import { useRef } from 'react'
import type { ParallelIdentity } from '../types'
import { useElsewhere } from '../state/ElsewhereContext'

export function IdentityCard({ identity, passport = false }: { identity: ParallelIdentity; passport?: boolean }) {
  const { progress } = useElsewhere()
  const ref = useRef<HTMLDivElement>(null)
  const download = async () => {
    if (!ref.current) return
    const href = await toPng(ref.current, { pixelRatio: 2, cacheBust: true })
    const link = document.createElement('a'); link.href = href; link.download = passport ? 'elsewhere-reality-passport.png' : 'elsewhere-parallel-identity.png'; link.click()
  }
  return <div className="identity-card-wrap">
    <div className={`identity-card${passport ? ' passport' : ''}`} ref={ref}>
      <header><span>Elsewhere</span><small>{passport ? 'REALITY PASSPORT' : 'PARALLEL CITIZEN RECORD'}</small></header>
      <div className="identity-mark"><span>{identity.nickname.slice(0, 1).toUpperCase()}</span><i /></div>
      <div className="identity-primary"><p>{passport ? 'Observer holder' : 'Indexed citizen'}</p><h2>{identity.nickname}</h2><strong>{identity.occupation}</strong></div>
      <dl><div><dt>City</dt><dd>{identity.city}</dd></div><div><dt>Timeline</dt><dd>{identity.timeline}</dd></div><div><dt>Status</dt><dd>{identity.status}</dd></div><div><dt>{passport ? 'Observer' : 'Record ID'}</dt><dd>{passport ? progress.observerNumber : identity.identifier}</dd></div></dl>
      {passport && <div className="passport-stamps"><span>{progress.discoveries.length} discoveries</span><span>{progress.rareAnomalies.length} anomalies</span><span>{new Date(progress.firstVisitDate).toLocaleDateString()}</span></div>}
      <footer>Interactive Fiction · Elsewhere</footer>
    </div>
    <button className="download-card" onClick={download}><Download />Download image</button>
  </div>
}
