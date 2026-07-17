import { Download, Link2, X } from 'lucide-react'
import { toPng } from 'html-to-image'
import { useRef, useState } from 'react'
import type { ElsewherePage } from '../types'
import { useElsewhere } from '../state/ElsewhereContext'

export function ExportEvidence({ page, compact = false }: { page: ElsewherePage; compact?: boolean }) {
  const { progress } = useElsewhere()
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('')
  const cardRef = useRef<HTMLDivElement>(null)
  const download = async () => {
    if (!cardRef.current) return
    setStatus('Preparing image…')
    try {
      const dataUrl = await toPng(cardRef.current, { pixelRatio: 2, cacheBust: true })
      const blob = await (await fetch(dataUrl)).blob()
      const objectUrl = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.download = `elsewhere-${page.slug}.png`
      link.href = objectUrl
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
      setStatus('Evidence image downloaded.')
    } catch {
      setStatus('Image export failed. Please try again.')
    }
  }
  const copyLink = async () => {
    const url = new URL(window.location.href)
    url.searchParams.set('u', `${page.domain}/${page.slug}`)
    await navigator.clipboard?.writeText(url.toString())
  }
  return <>
    <button className={`export-button${compact ? ' compact' : ''}`} onClick={() => setOpen(true)}><Download size={16} />Export Evidence</button>
    {open && <div className="evidence-backdrop" role="presentation" onMouseDown={() => setOpen(false)}>
      <section className="evidence-dialog" role="dialog" aria-modal="true" aria-label="Export evidence" onMouseDown={(event) => event.stopPropagation()}>
        <div className="evidence-actions"><button onClick={copyLink}><Link2 size={17} />Copy link</button><button onClick={download}><Download size={17} />Download image</button><button onClick={() => setOpen(false)} aria-label="Close"><X size={18} /></button></div>
        {status && <div className="export-status" role="status">{status}</div>}
        <div className={`evidence-card image-${page.imageKind ?? 'archive'}`} ref={cardRef}>
          <div className="evidence-brand">Elsewhere</div>
          <div className="evidence-visual"><span>{page.domain}</span><div className="orbital-mark" /></div>
          <p className="evidence-kind">{page.service} · {page.classification ?? 'Public index'}</p>
          <h2>{page.title}</h2>
          <p>{page.summary}</p>
          <div className="evidence-code"><span>{page.updatedAt ?? page.publishedAt}</span><span>{progress.observerNumber}</span></div>
          <footer>Interactive Fiction · Elsewhere</footer>
        </div>
      </section>
    </div>}
  </>
}
