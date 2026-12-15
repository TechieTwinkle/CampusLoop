import { useRef, useState } from 'react'
import Avatar from '../components/Avatar'
import Tabs from '../components/ui/Tabs'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import { Field, SelectField, TextAreaField } from '../components/ui/Field'
import { Icon } from '../components/Icons'
import { PosterArt, Crowd } from '../components/graphics/CampusArt'
import { Burst, Sparkle } from '../components/graphics/Graphics'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import apiRequest, { uploadImage } from '../services/api'
import { DEPARTMENTS, YEARS } from '../config'
import { required, validateName } from '../utils/validators'

const YEAR_NUMBER_TO_LABEL = {
  1: '1st year',
  2: '2nd year',
  3: '3rd year',
  4: '4th year',
  5: 'Postgraduate',
}

const YEAR_LABEL_TO_NUMBER = {
  '1st year': 1,
  '2nd year': 2,
  '3rd year': 3,
  '4th year': 4,
  Postgraduate: 5,
}

function toYearLabel(year) {
  if (!year) return ''
  return YEAR_NUMBER_TO_LABEL[year] || String(year)
}

function getNameFromEmail(email) {
  if (!email) return 'Student'
  const localPart = email.split('@')[0] || ''
  const firstSegment = localPart.split('.')[0] || localPart
  const lettersOnly = firstSegment.replace(/\d+/g, '').trim()
  if (!lettersOnly) return 'Student'
  return lettersOnly.charAt(0).toUpperCase() + lettersOnly.slice(1).toLowerCase()
}

function getDisplayName(user) {
  if (!user) return ''
  const trimmed = (user.name || '').trim()
  if (!trimmed || trimmed.toLowerCase() === 'test user') {
    return getNameFromEmail(user.email)
  }
  return trimmed
}

function Tile({ post }) {
  return (
    <div className="relative aspect-square overflow-hidden border border-paper/15 bg-surface">
      {post.image ? (
        <img src={post.image} alt="Post attachment" className="h-full w-full object-cover" />
      ) : post.art ? (
        <PosterArt {...post.art} className="h-full w-full" />
      ) : (
        <p className="line-clamp-6 p-3 text-xs leading-relaxed text-paper/90">{post.body}</p>
      )}
      <span className="absolute bottom-1.5 left-1.5 flex items-center gap-1 bg-ink px-1.5 py-0.5 text-[11px] font-semibold">
        <Icon name="heart" size={11} filled={post.liked} /> {post.likes}
      </span>
    </div>
  )
}

export default function Profile() {
  const { user, token, updateUser } = useAuth()
  const { posts } = useData()
  const fileInputRef = useRef(null)
  const [tab, setTab] = useState('posts')
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    name: getDisplayName(user),
    tagline: user?.tagline || '',
    bio: user?.bio || '',
    department: user?.department || '',
    year: toYearLabel(user?.year),
  })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [avatarError, setAvatarError] = useState('')
  const [uploadingAvatar, setUploadingAvatar] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  if (!user) return null

  const displayName = getDisplayName(user)
  const handle = user.username || (user.email ? user.email.split('@')[0] : 'student')
  const yearLabel = toYearLabel(user.year)

  const mine = posts.filter((p) => p.mine)
  const savedPosts = posts.filter((p) => p.saved)
  const likedPosts = posts.filter((p) => p.liked)
  const lists = { posts: mine, saved: savedPosts, liked: likedPosts }
  const shown = lists[tab]

  async function handleAvatarChange(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    setAvatarError('')
    setSaved(false)
    setUploadingAvatar(true)

    try {
      const data = await uploadImage('/uploads/avatar', file, token)
      if (data.user) {
        updateUser(data.user)
      } else if (data.url) {
        updateUser({ avatar: data.url })
      }
      setSaved(true)
    } catch (error) {
      setAvatarError(error.message || 'Could not upload avatar.')
    } finally {
      setUploadingAvatar(false)
    }
  }

  function startEdit() {
    setForm({
      name: getDisplayName(user),
      tagline: user.tagline || '',
      bio: user.bio || '',
      department: user.department || '',
      year: toYearLabel(user.year),
      isPrivate: Boolean(user?.isPrivate),
    })
    setErrors({})
    setServerError('')
    setAvatarError('')
    setSaved(false)
    setEditing(true)
  }

  function set(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  async function save(e) {
    e.preventDefault()
    const next = {
      name: validateName(form.name),
      department: required(form.department, 'Choose a department.'),
      year: required(form.year, 'Choose your year.'),
    }
    setErrors(next)
    setServerError('')
    if (Object.values(next).some(Boolean)) return

    setSaving(true)
    try {
      const data = await apiRequest('/users/me', {
        method: 'PATCH',
        token,
        body: {
          name: form.name.trim(),
          tagline: form.tagline.trim(),
          bio: form.bio.trim(),
          department: form.department,
          year: YEAR_LABEL_TO_NUMBER[form.year] ?? Number(form.year),
          isPrivate: Boolean(form.isPrivate),
        },
      })

      updateUser(data.user)
      setEditing(false)
      setSaved(true)
    } catch (error) {
      setServerError(error.message || 'Could not save profile changes.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <section className="border border-paper/15 bg-surface">
        <div className="grain relative h-40 overflow-hidden bg-violet-deep sm:h-48">
          <span className="halftone pointer-events-none absolute inset-0 text-ink opacity-30" aria-hidden="true" />
          <Crowd className="absolute -bottom-6 right-2 h-32 opacity-80 sm:h-40" />
          <Burst className="absolute left-3 top-3 h-14 w-14 text-lime" />
          <p className="poster-title absolute bottom-3 left-4 max-w-[60%] text-3xl text-paper sm:text-4xl">
            {user.tagline || 'Student, Builder, Loop member'}
          </p>
        </div>

        <div className="px-4 pb-5 sm:px-6">
          <div className="-mt-12 flex flex-wrap items-end justify-between gap-3">
            <div className="flex items-end gap-3">
              <Avatar
                name={displayName}
                src={user.avatar || ''}
                size={96}
                className="relative z-10 border-4 border-surface"
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleAvatarChange}
                className="hidden"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={uploadingAvatar}
                onClick={() => fileInputRef.current?.click()}
              >
                {uploadingAvatar ? 'Uploading...' : 'Change photo'}
              </Button>
            </div>
            {!editing && (
              <Button variant="ghost" size="sm" onClick={startEdit}>
                <Icon name="edit" size={14} /> Edit profile
              </Button>
            )}
          </div>

          {avatarError && (
            <p role="alert" className="mt-3 border border-coral/50 bg-coral/15 px-3 py-2 text-xs font-semibold text-paper">
              {avatarError}
            </p>
          )}

          {editing ? (
            <form onSubmit={save} noValidate className="mt-4 grid gap-4 sm:grid-cols-2">
              {serverError && (
                <p role="alert" className="border border-coral/50 bg-coral/15 px-3 py-2 text-xs font-semibold text-paper sm:col-span-2">
                  {serverError}
                </p>
              )}
              <Field label="Full name" value={form.name} onChange={set('name')} error={errors.name} className="sm:col-span-2" />
              <Field label="Banner tagline" value={form.tagline} onChange={set('tagline')} maxLength={40} hint="Shown on your banner. Up to 40 characters." className="sm:col-span-2" />
              <TextAreaField label="Bio" rows={3} maxLength={160} value={form.bio} onChange={set('bio')} hint={`${(form.bio || '').length}/160`} className="sm:col-span-2" />
              <SelectField label="Department" options={DEPARTMENTS} placeholder="Select department" value={form.department} onChange={set('department')} error={errors.department} />
              <SelectField label="Academic year" options={YEARS} placeholder="Select year" value={form.year} onChange={set('year')} error={errors.year} />
              <div className="flex gap-3 sm:col-span-2">
                <label className="flex cursor-pointer items-center gap-2.5 border border-paper/15 bg-ink/60 px-3 py-2.5 text-xs text-paper sm:col-span-2">
                <input
                  type="checkbox"
                  checked={Boolean(form.isPrivate)}
                  onChange={(e) => setForm((f) => ({ ...f, isPrivate: e.target.checked }))}
                  className="h-4 w-4 accent-lime"
                />
                <span>
                  <strong className="font-semibold">Private profile</strong> — require approval before other students can follow you
                </span>
                </label>
                <Button type="submit" variant="lime" disabled={saving}>
                  {saving ? 'Saving...' : 'Save changes'}
                </Button>
                <Button type="button" variant="ghost" onClick={() => setEditing(false)} disabled={saving}>
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <div className="mt-3">
              <h1 className="font-display text-2xl font-extrabold uppercase">{displayName}</h1>
              <p className="text-sm text-muted">@{handle}</p>
              {user.bio && <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper/90">{user.bio}</p>}
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                {user.department && <span>{user.department}</span>}
                {yearLabel && <span>{yearLabel}</span>}
                <span>Verified Chitkara Student</span>
              </p>
              {saved && (
                <p role="status" className="mt-3 inline-block bg-lime px-2.5 py-1 text-xs font-bold text-ink">
                  Profile updated
                </p>
              )}
            </div>
          )}

          <dl className="mt-5 grid grid-cols-3 border-t border-paper/10 pt-4 text-center">
            {[
              ['Posts', user.postCount ?? 0],
              ['Followers', user.followerCount ?? 0],
              ['Following', user.followingCount ?? 0],
            ].map(([label, n]) => (
              <div key={label}>
                <dd className="font-poster text-3xl leading-none">{n}</dd>
                <dt className="mt-1 text-xs uppercase tracking-wide text-muted">{label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Tabs
        label="Profile sections"
        active={tab}
        onChange={setTab}
        tabs={[
          { id: 'posts', label: 'Posts', count: mine.length },
          { id: 'saved', label: 'Saved', count: savedPosts.length },
          { id: 'liked', label: 'Liked', count: likedPosts.length },
        ]}
      />

      {shown.length === 0 ? (
        <EmptyState
          title={tab === 'posts' ? 'No posts yet' : tab === 'saved' ? 'Nothing saved' : 'Nothing liked'}
          text={tab === 'posts' ? 'Share something from the Home page.' : 'Use the bookmark and heart buttons in the feed.'}
        />
      ) : (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {shown.map((p) => (
            <Tile key={p.id} post={p} />
          ))}
        </div>
      )}
      <Sparkle className="mx-auto h-5 w-5 text-lime" />
    </>
  )
}
