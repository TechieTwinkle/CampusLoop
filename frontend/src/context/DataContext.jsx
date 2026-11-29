/* eslint-disable react-refresh/only-export-components -- context modules intentionally export a provider and its hook */
import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { useAuth } from './AuthContext'
import {
  initialPosts,
  initialEvents,
  initialClubs,
  initialPeople,
  initialNotifications,
} from '../data/mockData'

const DataContext = createContext(null)

function flip(list, id, field) {
  return list.map((item) => (item.id === id ? { ...item, [field]: !item[field] } : item))
}

// DEMO ONLY: all state lives in memory and resets on refresh.
export function DataProvider({ children }) {
  const { user } = useAuth()
  const [rawPosts, setPosts] = useState(initialPosts)
  const [events, setEvents] = useState(initialEvents)
  const [clubs, setClubs] = useState(initialClubs)
  const [people, setPeople] = useState(initialPeople)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [homeQuery, setHomeQuery] = useState('')

  const posts = useMemo(
    () =>
      rawPosts.map((p) =>
        p.mine
          ? { ...p, author: { name: user?.name ?? 'You', username: user?.username ?? 'you', department: user?.department ?? '' } }
          : p,
      ),
    [rawPosts, user],
  )

  const toggleLike = useCallback((id) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p,
      ),
    )
  }, [])

  const toggleSave = useCallback((id) => setPosts((prev) => flip(prev, id, 'saved')), [])

  const addPost = useCallback(({ body, category }) => {
    const hashtags = [...body.matchAll(/#(\w+)/g)].map((m) => m[1])
    setPosts((prev) => [
      {
        id: `local-${Date.now()}`,
        mine: true,
        category,
        minutesAgo: 0,
        body,
        hashtags,
        art: null,
        likes: 0,
        comments: 0,
        liked: false,
        saved: false,
        commentList: [],
      },
      ...prev,
    ])
  }, [])

  const addComment = useCallback(
    (id, body) => {
      setPosts((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                comments: p.comments + 1,
                commentList: [...p.commentList, { id: `lc-${Date.now()}`, name: user?.name ?? 'You', body }],
              }
            : p,
        ),
      )
    },
    [user],
  )

  const toggleEvent = useCallback((id) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, going: !e.going, attendees: e.attendees + (e.going ? -1 : 1) } : e,
      ),
    )
  }, [])

  const toggleClub = useCallback((id) => {
    setClubs((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, joined: !c.joined, members: c.members + (c.joined ? -1 : 1) } : c,
      ),
    )
  }, [])

  const toggleFollow = useCallback((id) => setPeople((prev) => flip(prev, id, 'following')), [])

  const markRead = useCallback(
    (id) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n))),
    [],
  )
  const markAllRead = useCallback(
    () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true }))),
    [],
  )

  const unreadCount = notifications.filter((n) => !n.read).length

  const value = {
    posts, events, clubs, people, notifications, unreadCount, homeQuery,
    setHomeQuery, toggleLike, toggleSave, addPost, addComment,
    toggleEvent, toggleClub, toggleFollow, markRead, markAllRead,
  }
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  return useContext(DataContext)
}
