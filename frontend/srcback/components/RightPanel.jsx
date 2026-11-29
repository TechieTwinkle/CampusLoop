import { Icon } from './Icons'
import Avatar from './Avatar'
import { upcomingEvents, trendingTags, suggestedClubs } from '../data/mockData'

function Card({ title, children }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#151C30] p-4">
      <h2 className="mb-3 text-base font-semibold text-[#F3F4F6]">{title}</h2>
      {children}
    </section>
  )
}

export function UpcomingEvents() {
  return (
    <Card title="Upcoming events">
      <ul className="flex flex-col gap-3">
        {upcomingEvents.map((event) => (
          <li key={event.id} className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#A78BFA]">
              <span className="text-base font-bold leading-none">{event.day}</span>
              <span className="text-[10px] uppercase">{event.month}</span>
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[#F3F4F6]">{event.title}</p>
              <p className="flex items-center gap-1 truncate text-xs text-[#9CA3AF]">
                <Icon name="pin" size={12} />
                {event.place} · {event.time}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}

export function TrendingTags({ onTagClick }) {
  return (
    <Card title="Trending hashtags">
      <ul className="flex flex-col gap-1">
        {trendingTags.map((item) => (
          <li key={item.tag}>
            <button
              onClick={() => onTagClick(item.tag)}
              className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left hover:bg-white/5"
            >
              <span className="text-sm font-medium text-[#A78BFA]">#{item.tag}</span>
              <span className="text-xs text-[#9CA3AF]">{item.posts} posts</span>
            </button>
          </li>
        ))}
      </ul>
    </Card>
  )
}

export function SuggestedClubs({ followed, onToggleFollow }) {
  return (
    <Card title="Suggested clubs">
      <ul className="flex flex-col gap-3">
        {suggestedClubs.map((club) => {
          const isFollowing = followed.includes(club.id)
          return (
            <li key={club.id} className="flex items-center gap-3">
              <Avatar name={club.name} size={40} isClub />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-[#F3F4F6]">{club.name}</p>
                <p className="text-xs text-[#9CA3AF]">{club.members}</p>
              </div>
              <button
                onClick={() => onToggleFollow(club.id)}
                aria-pressed={isFollowing}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                  isFollowing
                    ? 'border border-white/15 text-[#9CA3AF]'
                    : 'bg-[#8B5CF6] text-white hover:bg-[#7C3AED]'
                }`}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </button>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}

export default function RightPanel({ onTagClick, followedClubs, onToggleFollow }) {
  return (
    <aside className="sticky top-0 hidden h-screen w-80 shrink-0 flex-col gap-4 overflow-y-auto px-4 py-6 xl:flex">
      <UpcomingEvents />
      <TrendingTags onTagClick={onTagClick} />
      <SuggestedClubs followed={followedClubs} onToggleFollow={onToggleFollow} />
    </aside>
  )
}
