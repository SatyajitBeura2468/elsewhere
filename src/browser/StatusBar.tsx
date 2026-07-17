import { CircleUserRound, Clock3, Radio } from 'lucide-react'
import { integrityStage } from '../state/progression'
import { useElsewhere } from '../state/ElsewhereContext'

export function StatusBar() {
  const { progress } = useElsewhere()
  const stage = integrityStage(progress)
  const observer = progress.discoveries.length >= 2 ? 'Recognised' : 'Detected'
  const connection = stage === 'Stable' ? 'Unverified' : stage
  return (
    <footer className={`status-bar integrity-${stage.toLowerCase().replace(/\s+/g, '-')}`} aria-label="Connection status">
      <div><Radio size={17} /><span className="status-label">Connection:</span><strong>{connection}</strong></div>
      <div><Clock3 size={17} /><span className="status-label">Timeline:</span><strong>B-19</strong></div>
      <div><CircleUserRound size={17} /><span className="status-label">Observer:</span><strong>{observer}</strong></div>
    </footer>
  )
}
