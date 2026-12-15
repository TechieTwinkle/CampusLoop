import { useState } from 'react'
import Avatar from './Avatar'
import { Icon } from './Icons'
import { PosterArt } from './graphics/CampusArt'
import { Sticker } from './graphics/Graphics'
import { formatTimeAgo } from '../utils/time'
import { postCategories } from '../data/mockData'

function ActionButton({ icon, label, count, active, activeClass, onClick, filled }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      className={`flex items-center gap-1.5 rounded-sm px-2 py-1.5 text-sm transition-colors hover:bg-paper/10 ${
        active ? activeClass : 'text-muted hover:text-paper'
      }`}
    >
      <Icon name={icon} size={19} filled={filled} />
      {count !== undefined && <span>{count}</span>}
    </button>
  )
}

export default function PostCard({ post, onToggleLike, onToggleSave, onTagClick, onAddComment }) {
  const { author, art } = post
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [shareNote, setShareNote] = useState('')
  const category = postCategories.find((c) => c.id === post.category)

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setShareNote('Link copied')
    } catch {
      setShareNote('Copy not supported here')
    }
    setTimeout(() => setShareNote(''), 2000)
  }

  function submitComment(e) {
    e.preventDefault()
    const body = draft.trim()
    if (!body) return
    onAddComment(post.id, body)
    setDraft('')
  }

  return (
    <article className="border border-paper/15 bg-surface p-4 sm:p-5">
      <header className="flex items-start gap-3">
        <Avatar name={author.name} src={author.avatar || ''} isClub={author.isClub} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold text-paper">{author.name}</p>
          <p className="truncate text-xs text-muted">
            @{author.username} · {author.department} · {formatTimeAgo(post.minutesAgo)}
          </p>
        </div>
        {category && post.category !== 'general' && (
          <Sticker tone={post.category === 'events' ? 'lime' : 'paper'} tilt={3} className="shrink-0 !text-xs">
            {category.label}
          </Sticker>
        )}
      </header>

      <p className="mt-3 text-[15px] leading-relaxed text-paper">{post.body}</p>

      {post.hashtags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
          {post.hashtags.map((tag) => (
            <button key={tag} onClick={() => onTagClick(tag)} className="link-underline text-sm text-lavender">
              #{tag}
            </button>
          ))}
        </div>
      )}

      {post.image && (
        <figure className="mt-3 overflow-hidden border border-paper/15 bg-ink">
          <img
            src={post.image}
            alt="Post attachment"
            loading="lazy"
            className="max-h-[420px] w-full object-cover"
          />
        </figure>
      )}

      {art && (
        <figure className="relative mt-3 aspect-video overflow-hidden border border-paper/15">
          <PosterArt {...art} className="h-full w-full" />
          <figcaption className="absolute bottom-2 left-2 bg-ink px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-paper">
            {art.label}
          </figcaption>
        </figure>
      )}

      <footer className="mt-3 flex items-center justify-between border-t border-paper/10 pt-2">
        <div className="flex items-center gap-1">
          <ActionButton
            icon="heart"
            label={post.liked ? 'Unlike post' : 'Like post'}
            count={post.likes}
            active={post.liked}
            filled={post.liked}
            activeClass="text-pink"
            onClick={() => onToggleLike(post.id)}
          />
          {onAddComment && (
            <ActionButton
              icon="message"
              label={open ? 'Hide comments' : 'Show comments'}
              count={post.comments}
              active={open}
              activeClass="text-lime"
              onClick={() => setOpen((o) => !o)}
            />
          )}
          <ActionButton icon="share" label="Copy link to this page" onClick={share} />
          {shareNote && (
            <span role="status" className="text-xs text-lime">
              {shareNote}
            </span>
          )}
        </div>
        <ActionButton
          icon="bookmark"
          label={post.saved ? 'Remove from saved' : 'Save post'}
          active={post.saved}
          filled={post.saved}
          activeClass="text-lime"
          onClick={() => onToggleSave(post.id)}
        />
      </footer>

      {open && onAddComment && (
        <div className="mt-3 border-t border-paper/10 pt-3">
          {post.commentList.length === 0 ? (
            <p className="text-sm text-muted">No comments loaded yet. Start the conversation.</p>
          ) : (
            <ul className="flex flex-col gap-2.5">
              {post.commentList.map((c) => (
                <li key={c.id} className="flex gap-2.5">
                  <Avatar name={c.name} size={28} />
                  <p className="text-sm">
                    <span className="font-semibold">{c.name}</span> <span className="text-paper/85">{c.body}</span>
                  </p>
                </li>
              ))}
            </ul>
          )}
          <form onSubmit={submitComment} className="mt-3 flex gap-2">
            <label htmlFor={`cm-${post.id}`} className="sr-only">
              Add a comment
            </label>
            <input
              id={`cm-${post.id}`}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Add a comment"
              maxLength={200}
              className="min-w-0 flex-1 rounded-sm border border-paper/20 bg-ink px-3 py-2 text-sm placeholder:text-muted focus:border-lime focus:outline-none"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className="rounded-sm bg-violet-deep px-3.5 text-sm font-semibold text-white disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </article>
  )
}
