import { getPageByUrl } from '../content'
import { useElsewhere } from '../state/ElsewhereContext'
import { ArchivePage } from './ArchivePage'
import { ArticlePage } from './ArticlePage'
import { AtlasPage } from './AtlasPage'
import { MediaPage } from './MediaPage'
import { NewTabPage } from './NewTabPage'
import { NewsHomePage } from './NewsHomePage'
import { RestrictedPage } from './RestrictedPage'
import { SearchResultsPage } from './SearchResultsPage'
import { AboutPage, BookmarksPage, ErrorPage, HistoryPage, ImpossiblePage, ParallelSelfPage, PassportPage, SettingsPage } from './SystemPages'

export function PageRouter() {
  const { currentUrl, progress } = useElsewhere()
  if (currentUrl === 'elsewhere://new-tab') return <NewTabPage />
  if (currentUrl.startsWith('index.else/search')) return <SearchResultsPage url={currentUrl} />
  if (currentUrl === 'elsewhere.local/parallel-self') return <ParallelSelfPage />
  if (currentUrl === 'elsewhere.local/passport') return <PassportPage />
  if (currentUrl === 'elsewhere.local/history') return <HistoryPage />
  if (currentUrl === 'elsewhere.local/bookmarks') return <BookmarksPage />
  if (currentUrl === 'elsewhere.local/settings') return <SettingsPage />
  if (currentUrl === 'elsewhere.local/about') return <AboutPage />
  if (currentUrl === 'elsewhere.local/impossible') return <ImpossiblePage />
  const page = getPageByUrl(currentUrl)
  if (!page) return <ErrorPage url={currentUrl} />
  const missing = page.requiredDiscoveries?.filter((required) => !progress.discoveries.includes(required)) ?? []
  if (missing.length) return <RestrictedPage page={page} missing={missing} />
  if (page.id === 'meridian-home') return <NewsHomePage />
  if (page.service === 'archive') return <ArchivePage page={page} />
  if (page.service === 'atlas') return <AtlasPage page={page} />
  if (page.service === 'media') return <MediaPage page={page} />
  return <ArticlePage page={page} />
}
