import { Icon } from './Icons'
import Avatar from './Avatar'
import { navItems, currentUser } from '../data/mockData'

export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8B5CF6] text-lg font-bold text-white">
        C
      </div>
      <span className="text-xl font-bold tracking-tight text-[#F3F4F6]">
        Campus<span className="text-[#A78BFA]">Loop</span>
      </span>
    </div>
  )
}

export default function Sidebar({ active, onSelect }) {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between border-r border-white/10 px-4 py-6 lg:flex">
      <div>
        <div className="px-2">
          <Logo />
          <p className="mt-2 text-xs text-[#9CA3AF]">Stay in the loop with your campus.</p>
        </div>

        <nav className="mt-8 flex flex-col gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                onClick={() => onSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[15px] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#8B5CF6]/15 text-[#A78BFA]'
                    : 'text-[#9CA3AF] hover:bg-white/5 hover:text-[#F3F4F6]'
                }`}
              >
                <Icon name={item.icon} filled={false} />
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="rounded-full bg-[#8B5CF6] px-2 py-0.5 text-xs font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="flex items-center gap-3 rounded-xl bg-[#151C30] p-3">
        <Avatar name={currentUser.name} size={40} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#F3F4F6]">{currentUser.name}</p>
          <p className="truncate text-xs text-[#9CA3AF]">@{currentUser.username}</p>
        </div>
      </div>
    </aside>
  )
}
