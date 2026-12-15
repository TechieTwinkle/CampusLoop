import { useEffect, useState } from 'react'
import Avatar from '../components/Avatar'
import Tabs from '../components/ui/Tabs'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import { Icon } from '../components/Icons'
import { SectionHeading } from '../components/graphics/Graphics'
import { useData } from '../context/DataContext'
import { formatTimeAgo } from '../utils/time'

const typeIcon = { like: 'heart', comment: 'message', follow: 'user', event: 'calendar', mention: 'bell' }

export default function Notifications() {
  const { notifications, notificationsLoading, refreshNotifications, unreadCount, markRead, markAllRead } = useData()
  const [tab, setTab] = useState('all')

  useEffect(() => {
    refreshNotifications()
  }, [refreshNotifications])

  const list = tab === 'unread' ? notifications.filter((n) => !n.read) : notifications

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <SectionHeading index="05" title="Notifications" />
        <Button variant="ghost" size="sm" onClick={markAllRead} disabled={unreadCount === 0}>
          <Icon name="check" size={14} /> Mark all read
        </Button>
      </div>
      <Tabs
        label="Notification filter"
        active={tab}
        onChange={setTab}
        tabs={[
          { id: 'all', label: 'All', count: notifications.length },
          { id: 'unread', label: 'Unread', count: unreadCount },
        ]}
      />
      {notificationsLoading && notifications.length === 0 ? (
        <p className="border border-paper/15 bg-surface px-4 py-6 text-center text-sm text-muted">
          Loading notifications...
        </p>
      ) : list.length === 0 ? (
        <EmptyState
          title="All caught up"
          text={tab === 'unread' ? 'No unread notifications.' : 'Likes, comments, and new followers will show up here.'}
        />
      ) : (
        <ul className="flex flex-col gap-2">
          {list.map((n) => (
            <li key={n.id}>
              <button
                onClick={() => markRead(n.id)}
                aria-label={`${n.actor} ${n.text} ${n.read ? '' : '(unread, press to mark as read)'}`}
                className={`flex w-full items-center gap-3 border p-3 text-left transition-colors hover:border-lime ${
                  n.read ? 'border-paper/10 bg-surface/60' : 'border-lime/60 bg-surface'
                }`}
              >
                <div className="relative">
                  <Avatar name={n.actor} src={n.actorAvatar || ''} />
                  <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center bg-ink text-lime">
                    <Icon name={typeIcon[n.type] || 'bell'} size={12} />
                  </span>
                </div>
                <p className="min-w-0 flex-1 text-sm">
                  <span className="font-semibold">{n.actor}</span> <span className="text-paper/85">{n.text}</span>
                  <span className="mt-0.5 block text-xs text-muted">{formatTimeAgo(n.minutesAgo)}</span>
                </p>
                {!n.read && <span className="h-2.5 w-2.5 shrink-0 bg-lime" aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
