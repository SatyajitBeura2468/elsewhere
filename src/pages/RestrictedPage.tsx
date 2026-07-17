import { Archive, ArrowLeft, LockKeyhole } from 'lucide-react'
import { useElsewhere } from '../state/ElsewhereContext'
import type { ElsewherePage } from '../types'

export function RestrictedPage({ page, missing }: { page: ElsewherePage; missing: string[] }) {
  const { navigate } = useElsewhere()
  return <section className="restricted-page"><div className="restriction-mark"><Archive /><LockKeyhole /></div><p>{page.domain}</p><h1>Archive access incomplete</h1><p>{page.title} exists in the index, but this observer session has not opened the records that establish its access chain.</p><dl><div><dt>Classification</dt><dd>{page.classification ?? 'Restricted'}</dd></div><div><dt>Missing prerequisites</dt><dd>{missing.length} linked {missing.length === 1 ? 'record' : 'records'}</dd></div></dl><button onClick={() => navigate('archive.luna/index')}><ArrowLeft />Return to archive index</button></section>
}
