import type { ElsewherePage } from '../types'

export function WorldVisual({ kind = 'archive', label }: { kind?: ElsewherePage['imageKind']; label?: string }) {
  return <div className={`world-visual world-${kind}`} role="img" aria-label={label ?? `${kind} illustration`}>
    {kind === 'orbital' && <img className="world-photo" src="/assets/selene-civic-district.png" alt="" />}
    <div className="visual-orbit" />
    <div className="visual-grid" />
    <div className="visual-signal" />
    <span>{label}</span>
  </div>
}
