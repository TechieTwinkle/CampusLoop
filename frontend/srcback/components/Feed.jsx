import PostCard from './PostCard'

export default function Feed({ posts, onToggleLike, onToggleSave, onTagClick, onReset }) {
  if (posts.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/15 bg-[#151C30]/50 p-10 text-center">
        <p className="font-semibold text-[#F3F4F6]">No posts match your search</p>
        <p className="mt-1 text-sm text-[#9CA3AF]">Try a different keyword or filter.</p>
        <button
          onClick={onReset}
          className="mt-4 rounded-full bg-[#8B5CF6] px-5 py-1.5 text-sm font-semibold text-white hover:bg-[#7C3AED]"
        >
          Clear filters
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onToggleLike={onToggleLike}
          onToggleSave={onToggleSave}
          onTagClick={onTagClick}
        />
      ))}
    </div>
  )
}
