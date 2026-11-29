import { useState } from 'react'
import Avatar from './Avatar'
import { currentUser } from '../data/mockData'

export default function Composer({ onPost }) {
  const [text, setText] = useState('')
  const canPost = text.trim().length > 0

  function submit(e) {
    e.preventDefault()
    if (!canPost) return
    onPost(text.trim())
    setText('')
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-white/10 bg-[#151C30] p-4">
      <div className="flex gap-3">
        <Avatar name={currentUser.name} />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
          maxLength={280}
          placeholder="What is happening on campus? Use #tags to join a topic."
          aria-label="Write a post"
          className="w-full resize-none bg-transparent pt-2 text-[15px] text-[#F3F4F6] placeholder:text-[#9CA3AF] focus:outline-none"
        />
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
        <span className="text-xs text-[#9CA3AF]">{text.length}/280</span>
        <button
          type="submit"
          disabled={!canPost}
          className="rounded-full bg-[#8B5CF6] px-5 py-1.5 text-sm font-semibold text-white transition-opacity hover:bg-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Post
        </button>
      </div>
    </form>
  )
}
