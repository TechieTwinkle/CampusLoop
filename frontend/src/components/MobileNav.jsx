import { Icon } from './Icons'
import { navItems } from '../data/mockData'
import { Link } from '../router'
import { useData } from '../context/DataContext'

export default function MobileNav({ path }) {
  const { unreadCount } = useData()
  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-paper/20 bg-ink/95 px-1 py-1.5 backdrop-blur lg:hidden"
    >
      {navItems.map((item) => {
        const isActive = path.startsWith(item.to)
        return (
          <Link
            key={item.id}
            to={item.to}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
            className={`relative flex min-w-0 flex-1 flex-col items-center gap-0.5 px-1 py-1.5 text-[11px] font-semibold ${
              isActive ? 'bg-lime text-ink' : 'text-muted'
            }`}
          >
            <Icon name={item.icon} />
            <span className="truncate">{item.label === 'Communities' ? 'Clubs' : item.label === 'Notifications' ? 'Alerts' : item.label}</span>
            {item.id === 'notifications' && unreadCount > 0 && (
              <span className="absolute right-3 top-0.5 h-2 w-2 rounded-full bg-pink" />
            )}
          </Link>
        )
      })}
    </nav>
  )
}
