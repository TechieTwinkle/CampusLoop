import { useState } from 'react'
import Avatar from './Avatar'
import Button from './ui/Button'
import { postCategories } from '../data/mockData'
import { useAuth } from '../context/AuthContext'

export default function Composer({ onPost }) {
  const { user } = useAuth()
  const [text, setText] = useState('')
  const [category, setCategory] = useState('general')
  const canPost = text.trim().length > 0

  function submit(e) {
    e.preventDefault()
    if (!canPost) return
    onPost({ body: text.trim(), category })
    setText('')
  }

  return (
    <form onSubmit={submit} className="border border-paper/15 bg-surface p-4">
      <div className="flex gap-3">
        <Avatar name={user.name} />
        <div className="min-w-0 flex-1">
          <label htmlFor="composer" className="sr-only">
            Write a post
          </label>
          <textarea
            id="composer"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={2}
            maxLength={280}
            placeholder={`What's on your mind, ${user.name.split(' ')[0]}? Use #tags to join a topic.`}
            className="w-full resize-none bg-transparent pt-2 text-[15px] text-paper placeholder:text-muted focus:outline-none"
          />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-paper/10 pt-3">
        <div className="flex items-center gap-3">
          <label htmlFor="composer-cat" className="sr-only">
            Post category
          </label>
          <select
            id="composer-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-sm border border-paper/20 bg-ink px-2.5 py-1.5 text-xs text-paper focus:border-lime focus:outline-none"
          >
            {postCategories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
          <span className="text-xs text-muted">{text.length}/280</span>
        </div>
        <Button type="submit" variant="violet" size="sm" disabled={!canPost}>
          Post
        </Button>
      </div>
    </form>
  )
}
