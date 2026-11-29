import PostCard from './PostCard'
import EmptyState from './ui/EmptyState'
import Button from './ui/Button'

export default function Feed({ posts, onToggleLike, onToggleSave, onTagClick, onAddComment, onReset }) {
  if (posts.length === 0) {
    return (
      <EmptyState
        title="Nothing matches"
        text="Try a different keyword or filter."
        action={
          <Button variant="violet" size="sm" onClick={onReset}>
            Clear filters
          </Button>
        }
      />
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
          onAddComment={onAddComment}
        />
      ))}
    </div>
  )
}
