import { ArrowRight } from 'lucide-react'
import { WorldVisual } from '../components/WorldVisual'
import { newsPages } from '../content/news'
import { useElsewhere } from '../state/ElsewhereContext'

export function NewsHomePage() {
  const { navigate } = useElsewhere()
  const stories = newsPages.slice(1)
  const lead = stories[0]
  return <div className="news-home">
    <header className="meridian-masthead"><div><span>Wednesday · 15 July 2026</span><strong>The Daily Meridian</strong><span>Earth · Orbit · Moon</span></div><nav><button>Latest</button><button>World</button><button>Science</button><button>Culture</button><button>Markets</button></nav></header>
    <main>
      <section className="news-lead">
        <button className="lead-copy" onClick={() => navigate(`${lead.domain}/${lead.slug}`)}><span>Selene</span><h1>{lead.title}</h1><p>{lead.summary}</p><small>By {lead.author}</small></button>
        <button className="lead-visual" onClick={() => navigate(`${lead.domain}/${lead.slug}`)}><WorldVisual kind={lead.imageKind} label="Selene southern pressure district" /></button>
      </section>
      <section className="news-rundown"><h2>Morning brief</h2>{stories.slice(1, 4).map((story) => <button key={story.id} onClick={() => navigate(`${story.domain}/${story.slug}`)}><span>{story.title}</span><p>{story.summary}</p><small>{story.author} · {story.publishedAt}</small></button>)}</section>
      <section className="news-grid"><h2>Across the network</h2><div>{stories.slice(4).map((story) => <article key={story.id}><WorldVisual kind={story.imageKind} /><span>{story.keywords[0]}</span><h3><button onClick={() => navigate(`${story.domain}/${story.slug}`)}>{story.title}</button></h3><p>{story.summary}</p><button className="read-story" onClick={() => navigate(`${story.domain}/${story.slug}`)}>Read story <ArrowRight size={16} /></button></article>)}</div></section>
    </main>
  </div>
}
