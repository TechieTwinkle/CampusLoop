import Avatar from './Avatar'
import { Icon } from './Icons'
import { formatTimeAgo } from '../utils/time'

function ActionButton({ icon, label, count, active, activeClass, onClick, filled }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-white/5 ${
        active ? activeClass : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
      }`}
    >
      <Icon name={icon} size={19} filled={filled} />
      {count !== undefined && <span>{count}</span>}
    </button>
  )
}

export default function PostCard({ post, onToggleLike, onToggleSave, onTagClick }) {
  const { author, media } = post

  return (
    <article className="rounded-2xl border border-white/10 bg-[#151C30] p-4 sm:p-5">
      <header className="flex items-center gap-3">
        <Avatar name={author.name} isClub={author.isClub} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold text-[#F3F4F6]">{author.name}</p>
          <p className="truncate text-xs text-[#9CA3AF]">
            @{author.username} · {author.department} · {formatTimeAgo(post.minutesAgo)}
          </p>
        </div>
      </header>

      <p className="mt-3 text-[15px] leading-relaxed text-[#F3F4F6]">{post.body}</p>

      {post.hashtags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
          {post.hashtags.map((tag) => (
            <button
              key={tag}
              onClick={() => onTagClick(tag)}
              className="text-sm text-[#A78BFA] hover:underline"
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      {media && (
        <div
          role="img"
          aria-label={media.label}
          className="mt-3 flex aspect-video items-end overflow-hidden rounded-xl p-4"
          style={{ backgroundImage: `linear-gradient(135deg, ${media.from}, ${media.to})` }}
        >
          <span className="rounded-lg bg-black/30 px-3 py-1 text-sm font-medium text-white backdrop-blur">
            {media.label}
          </span>
        </div>
      )}

      <footer className="mt-3 flex items-center justify-between border-t border-white/10 pt-2">
        <div className="flex items-center gap-1">
          <ActionButton
            icon="heart"
            label={post.liked ? 'Unlike post' : 'Like post'}
            count={post.likes}
            active={post.liked}
            filled={post.liked}
            activeClass="text-[#F472B6]"
            onClick={() => onToggleLike(post.id)}
          />
          <ActionButton icon="message" label="Comments" count={post.comments} onClick={() => {}} />
          <ActionButton icon="share" label="Share" onClick={() => {}} />
        </div>
        <ActionButton
          icon="bookmark"
          label={post.saved ? 'Remove from saved' : 'Save post'}
          active={post.saved}
          filled={post.saved}
          activeClass="text-[#A78BFA]"
          onClick={() => onToggleSave(post.id)}
        />
      </footer>
    </article>
  )
}
