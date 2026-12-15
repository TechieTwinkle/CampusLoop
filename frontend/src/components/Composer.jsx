import { useEffect, useRef, useState } from 'react'
import Avatar from './Avatar'
import Button from './ui/Button'
import { postCategories } from '../data/mockData'
import { useAuth } from '../context/AuthContext'
import { uploadImage } from '../services/api'

export default function Composer({ onPost }) {
  const { user, token } = useAuth()
  const fileInputRef = useRef(null)
  const [text, setText] = useState('')
  const [category, setCategory] = useState('general')
  const [imageFile, setImageFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [posting, setPosting] = useState(false)
  const [error, setError] = useState('')
  const canPost = text.trim().length > 0 && !posting

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  function handleFileSelect(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    setError('')
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setImageFile(file)
    setPreviewUrl(URL.createObjectURL(file))
  }

  function clearImage() {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setImageFile(null)
    setPreviewUrl('')
  }

  async function submit(e) {
    e.preventDefault()
    if (!canPost) return

    setPosting(true)
    setError('')
    try {
      let imageUrl = ''
      if (imageFile) {
        const uploaded = await uploadImage('/uploads/post-image', imageFile, token)
        imageUrl = uploaded.url || ''
      }

      await onPost({ body: text.trim(), category, image: imageUrl })
      setText('')
      clearImage()
    } catch (err) {
      setError(err.message || 'Could not publish post. Make sure the backend server is running.')
    } finally {
      setPosting(false)
    }
  }

  return (
    <form onSubmit={submit} className="border border-paper/15 bg-surface p-4">
      {error && (
        <p role="alert" className="mb-3 border border-coral/50 bg-coral/15 px-3 py-2 text-xs font-semibold text-paper">
          {error}
        </p>
      )}
      <div className="flex gap-3">
        <Avatar name={user?.name || 'Student'} src={user?.avatar || ''} />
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
            disabled={posting}
            placeholder={`What's on your mind, ${(user?.name || 'Student').split(' ')[0]}? Use #tags to join a topic.`}
            className="w-full resize-none bg-transparent pt-2 text-[15px] text-paper placeholder:text-muted focus:outline-none"
          />

          {previewUrl && (
            <div className="relative mt-2 overflow-hidden border border-paper/20 bg-ink">
              <img
                src={previewUrl}
                alt="Selected upload preview"
                className="max-h-64 w-full object-cover"
              />
              <button
                type="button"
                onClick={clearImage}
                disabled={posting}
                className="absolute right-2 top-2 bg-ink/90 px-2.5 py-1 text-xs font-semibold text-paper hover:bg-coral hover:text-ink"
              >
                Remove
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-paper/10 pt-3">
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="composer-cat" className="sr-only">
            Post category
          </label>
          <select
            id="composer-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={posting}
            className="rounded-sm border border-paper/20 bg-ink px-2.5 py-1.5 text-xs text-paper focus:border-lime focus:outline-none"
          >
            {postCategories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            type="button"
            disabled={posting}
            onClick={() => fileInputRef.current?.click()}
            className="rounded-sm border border-paper/20 bg-ink px-2.5 py-1.5 text-xs font-semibold text-paper hover:border-lime hover:text-lime disabled:opacity-40"
          >
            {imageFile ? 'Change photo' : '+ Add photo'}
          </button>

          <span className="text-xs text-muted">{text.length}/280</span>
        </div>

        <Button type="submit" variant="violet" size="sm" disabled={!canPost}>
          {posting ? (imageFile ? 'Uploading...' : 'Posting...') : 'Post'}
        </Button>
      </div>
    </form>
  )
}
