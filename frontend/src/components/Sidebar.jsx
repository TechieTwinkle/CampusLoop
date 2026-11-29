import { Icon } from './Icons'
import Avatar from './Avatar'
import Logo from './Logo'
import { Annotation } from './graphics/Graphics'
import { navItems } from '../data/mockData'
import { Link, navigate } from '../router'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'

export default function Sidebar({ path }) {
  const { user, signOut } = useAuth()
  const { unreadCount } = useData()

  function leave() {
    signOut()
    navigate('/')
  }

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between border-r border-paper/15 px-4 py-6 lg:flex">
      <div>
        <Link to="/" className="block px-2" aria-label="CampusLoop home page">
          <Logo />
        </Link>
        <p className="mt-2 px-2 text-xs text-muted">Stay in the loop with your campus.</p>

        <nav className="mt-8 flex flex-col gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = path.startsWith(item.to)
            return (
              <Link
                key={item.id}
                to={item.to}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center gap-3 px-3 py-2.5 text-[15px] font-semibold transition-colors ${
                  isActive ? 'bg-lime text-ink' : 'text-paper/80 hover:bg-paper/10 hover:text-paper'
                }`}
              >
                <Icon name={item.icon} />
                <span className="flex-1">{item.label}</span>
                {item.id === 'notifications' && unreadCount > 0 && (
                  <span className={`px-2 py-0.5 text-xs font-bold ${isActive ? 'bg-ink text-lime' : 'bg-violet-deep text-white'}`}>
                    {unreadCount}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        <Annotation tilt={-6} className="ml-3 mt-10 text-2xl leading-tight">
          Good ideas.
          <br />
          Better people.
        </Annotation>
      </div>

      <div className="border border-paper/15 bg-surface p-3">
        <Link to="/app/profile" className="flex items-center gap-3">
          <Avatar name={user.name} size={40} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-xs text-muted">{user.department}</p>
          </div>
        </Link>
        <button
          onClick={leave}
          className="mt-3 flex w-full items-center justify-center gap-2 border border-paper/20 py-1.5 text-xs font-semibold text-muted hover:border-paper hover:text-paper"
        >
          <Icon name="logout" size={14} /> Sign out
        </button>
      </div>
    </aside>
  )
}
