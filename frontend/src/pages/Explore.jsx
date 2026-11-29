import { useMemo, useState } from 'react'
import SearchBar from '../components/SearchBar'
import FilterTabs from '../components/FilterTabs'
import PostCard from '../components/PostCard'
import Avatar from '../components/Avatar'
import EmptyState from '../components/ui/EmptyState'
import { SectionHeading, Sticker } from '../components/graphics/Graphics'
import { useData } from '../context/DataContext'
import { useTagNavigation } from '../hooks/useTagNavigation'
import { Link } from '../router'
import { filterPosts } from '../utils/filterPosts'
import { eventDateParts } from '../utils/time'
import { trendingTags } from '../data/mockData'

const tabs = [
  { id: 'all', label: 'Top' },
  { id: 'people', label: 'People' },
  { id: 'clubs', label: 'Clubs' },
  { id: 'events', label: 'Events' },
  { id: 'tags', label: 'Tags' },
  { id: 'posts', label: 'Posts' },
]

function Group({ title, children }) {
  return (
    <section>
      <h2 className="mb-2 flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-wide">
        {title}
        <span className="h-px flex-1 bg-paper/15" />
      </h2>
      <div className="flex flex-col gap-2">{children}</div>
    </section>
  )
}

const row = 'flex items-center gap-3 border border-paper/15 bg-surface p-3'

export default function Explore() {
  const { posts, people, clubs, events, toggleFollow, toggleClub, toggleLike, toggleSave, addComment } = useData()
  const onTagClick = useTagNavigation()
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState('all')

  const q = query.trim().toLowerCase().replace(/^#/, '')
  const match = (...f) => !q || f.join(' ').toLowerCase().includes(q)

  const r = useMemo(
    () => ({
      people: people.filter((p) => match(p.name, p.username, p.department)),
      clubs: clubs.filter((c) => match(c.name, c.type, c.blurb)),
      events: events.filter((e) => match(e.title, e.category, e.place)),
      tags: trendingTags.filter((t) => match(t.tag)),
      posts: filterPosts(posts, { query, filter: 'all' }),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [people, clubs, events, posts, query],
  )

  const show = (k) => tab === 'all' || tab === k
  const cap = (list) => (tab === 'all' ? list.slice(0, 3) : list)
  const total = Object.values(r).reduce((n, l) => n + l.length, 0)
  const nothing = tab === 'all' ? total === 0 : r[tab].length === 0

  return (
    <>
      <SectionHeading index="02" title="Explore" note="Search people, clubs, events, hashtags and posts across your campus." />
      <SearchBar value={query} onChange={setQuery} placeholder="Search everything on campus" label="Search Explore" />
      <FilterTabs active={tab} onChange={setTab} options={tabs} label="Result type" />

      {nothing && <EmptyState title="No results" text="Try a name, a club, or a #hashtag." />}

      {show('people') && r.people.length > 0 && (
        <Group title="People">
          {cap(r.people).map((p) => (
            <div key={p.id} className={row}>
              <Avatar name={p.name} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{p.name}</p>
                <p className="truncate text-xs text-muted">@{p.username} · {p.department} · {p.year}</p>
              </div>
              <button
                onClick={() => toggleFollow(p.id)}
                aria-pressed={p.following}
                className={`px-3.5 py-1.5 text-xs font-bold ${p.following ? 'border border-paper/30 text-muted' : 'bg-violet-deep text-white'}`}
              >
                {p.following ? 'Following' : 'Follow'}
              </button>
            </div>
          ))}
        </Group>
      )}

      {show('clubs') && r.clubs.length > 0 && (
        <Group title="Clubs and departments">
          {cap(r.clubs).map((c) => (
            <div key={c.id} className={row}>
              <Avatar name={c.name} isClub />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{c.name}</p>
                <p className="truncate text-xs text-muted">{c.type} · {c.members} members</p>
              </div>
              <button
                onClick={() => toggleClub(c.id)}
                aria-pressed={c.joined}
                className={`px-3.5 py-1.5 text-xs font-bold ${c.joined ? 'border border-paper/30 text-muted' : 'bg-violet-deep text-white'}`}
              >
                {c.joined ? 'Joined' : 'Join'}
              </button>
            </div>
          ))}
        </Group>
      )}

      {show('events') && r.events.length > 0 && (
        <Group title="Events">
          {cap(r.events).map((e) => {
            const { day, month } = eventDateParts(e.date)
            return (
              <Link key={e.id} to="/app/events" className={`${row} hover:border-lime`}>
                <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center bg-paper text-ink">
                  <span className="font-poster text-lg leading-none">{day}</span>
                  <span className="text-[10px] font-bold uppercase">{month}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{e.title}</p>
                  <p className="truncate text-xs text-muted">{e.place} · {e.time}</p>
                </div>
                <Sticker tone="paper" tilt={2} className="!text-xs">{e.category}</Sticker>
              </Link>
            )
          })}
        </Group>
      )}

      {show('tags') && r.tags.length > 0 && (
        <Group title="Hashtags">
          {cap(r.tags).map((t) => (
            <button key={t.tag} onClick={() => onTagClick(t.tag)} className={`${row} justify-between text-left hover:border-lime`}>
              <span className="font-semibold text-lavender">#{t.tag}</span>
              <span className="text-xs text-muted">{t.posts} posts</span>
            </button>
          ))}
        </Group>
      )}

      {show('posts') && r.posts.length > 0 && (
        <Group title="Posts">
          <div className="flex flex-col gap-4">
            {cap(r.posts).map((p) => (
              <PostCard
                key={p.id}
                post={p}
                onToggleLike={toggleLike}
                onToggleSave={toggleSave}
                onTagClick={(t) => setQuery(`#${t}`)}
                onAddComment={addComment}
              />
            ))}
          </div>
        </Group>
      )}
    </>
  )
}
