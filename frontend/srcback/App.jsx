import { useMemo, useState } from 'react'
import Sidebar, { Logo } from './components/Sidebar'
import MobileNav from './components/MobileNav'
import SearchBar from './components/SearchBar'
import FilterTabs from './components/FilterTabs'
import Composer from './components/Composer'
import Feed from './components/Feed'
import ComingSoon from './components/ComingSoon'
import RightPanel, { UpcomingEvents, TrendingTags, SuggestedClubs } from './components/RightPanel'
import { initialPosts, currentUser, navItems } from './data/mockData'
import { filterPosts } from './utils/filterPosts'

export default function App() {
  const [activeNav, setActiveNav] = useState('home')
  const [posts, setPosts] = useState(initialPosts)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [followedClubs, setFollowedClubs] = useState([])

  const visiblePosts = useMemo(() => filterPosts(posts, { query, filter }), [posts, query, filter])

  function toggleField(id, field, countField) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== id) return post
        const next = !post[field]
        return {
          ...post,
          [field]: next,
          ...(countField ? { [countField]: post[countField] + (next ? 1 : -1) } : {}),
        }
      }),
    )
  }

  function addPost(body) {
    const hashtags = [...body.matchAll(/#(\w+)/g)].map((m) => m[1])
    setPosts((prev) => [
      {
        id: `local-${Date.now()}`,
        author: { name: currentUser.name, username: currentUser.username, department: currentUser.department },
        category: 'all',
        minutesAgo: 0,
        body,
        hashtags,
        media: null,
        likes: 0,
        comments: 0,
        liked: false,
        saved: false,
      },
      ...prev,
    ])
    setFilter('all')
    setQuery('')
  }

  function handleTagClick(tag) {
    setActiveNav('home')
    setFilter('all')
    setQuery(`#${tag}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function resetFilters() {
    setQuery('')
    setFilter('all')
  }

  function toggleFollow(id) {
    setFollowedClubs((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]))
  }

  const activeLabel = navItems.find((n) => n.id === activeNav)?.label

  return (
    <div className="min-h-screen bg-[#0B1020] text-[#F3F4F6]">
      <div className="mx-auto flex max-w-[1400px]">
        <Sidebar active={activeNav} onSelect={setActiveNav} />

        <main className="min-w-0 flex-1 px-4 pb-24 pt-4 sm:px-6 lg:pb-8 lg:pt-6">
          <div className="mx-auto flex max-w-2xl flex-col gap-4">
            <div className="flex items-center justify-between lg:hidden">
              <Logo />
            </div>

            {activeNav === 'home' ? (
              <>
                <SearchBar value={query} onChange={setQuery} />
                <FilterTabs active={filter} onChange={setFilter} />
                <Composer onPost={addPost} />
                <Feed
                  posts={visiblePosts}
                  onToggleLike={(id) => toggleField(id, 'liked', 'likes')}
                  onToggleSave={(id) => toggleField(id, 'saved')}
                  onTagClick={handleTagClick}
                  onReset={resetFilters}
                />

                <div className="flex flex-col gap-4 xl:hidden">
                  <UpcomingEvents />
                  <TrendingTags onTagClick={handleTagClick} />
                  <SuggestedClubs followed={followedClubs} onToggleFollow={toggleFollow} />
                </div>
              </>
            ) : (
              <ComingSoon title={activeLabel} />
            )}
          </div>
        </main>

        <RightPanel
          onTagClick={handleTagClick}
          followedClubs={followedClubs}
          onToggleFollow={toggleFollow}
        />
      </div>

      <MobileNav active={activeNav} onSelect={setActiveNav} />
    </div>
  )
}
