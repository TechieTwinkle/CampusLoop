import { useMemo, useState } from 'react'
import SearchBar from '../components/SearchBar'
import FilterTabs from '../components/FilterTabs'
import Composer from '../components/Composer'
import Feed from '../components/Feed'
import { UpcomingEvents, TrendingTags, SuggestedClubs } from '../components/RightPanel'
import { useTagNavigation } from '../hooks/useTagNavigation'
import { SectionHeading, Annotation } from '../components/graphics/Graphics'
import { useData } from '../context/DataContext'
import { filterPosts } from '../utils/filterPosts'

export default function Home() {
  const {
    posts,
    postsLoading,
    postsError,
    homeQuery,
    setHomeQuery,
    toggleLike,
    toggleSave,
    addPost,
    addComment,
  } = useData()
  const [filter, setFilter] = useState('all')
  const onTagClick = useTagNavigation()
  const visible = useMemo(() => filterPosts(posts, { query: homeQuery, filter }), [posts, homeQuery, filter])

  function reset() {
    setHomeQuery('')
    setFilter('all')
  }

  async function publish(post) {
    await addPost(post)
    reset()
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <SectionHeading index="01" title="Home" />
        <Annotation tilt={-3} className="text-lg">fresh from your campus</Annotation>
      </div>
      <SearchBar value={homeQuery} onChange={setHomeQuery} placeholder="Search posts, people, #tags" label="Search posts" />
      <FilterTabs active={filter} onChange={setFilter} label="Feed filters" />
      <Composer onPost={publish} />
      {postsError && (
        <p role="alert" className="border border-coral/50 bg-coral/15 px-3 py-2 text-xs font-semibold text-paper">
          {postsError}
        </p>
      )}
      {postsLoading ? (
        <p className="border border-paper/15 bg-surface p-6 text-center text-sm text-muted">
          Loading campus feed...
        </p>
      ) : (
        <Feed
          posts={visible}
          onToggleLike={toggleLike}
          onToggleSave={toggleSave}
          onTagClick={(t) => setHomeQuery(`#${t}`)}
          onAddComment={addComment}
          onReset={reset}
        />
      )}
      <div className="flex flex-col gap-4 xl:hidden">
        <UpcomingEvents />
        <TrendingTags onTagClick={onTagClick} />
        <SuggestedClubs />
      </div>
    </>
  )
}
