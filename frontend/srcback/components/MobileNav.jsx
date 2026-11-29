import { Icon } from './Icons'
import { navItems } from '../data/mockData'

export default function MobileNav({ active, onSelect }) {
  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-white/10 bg-[#0B1020]/95 px-2 py-2 backdrop-blur lg:hidden"
    >
      {navItems.map((item) => {
        const isActive = active === item.id
        return (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
            className={`relative flex flex-col items-center gap-0.5 rounded-lg px-2 py-1.5 text-[11px] ${
              isActive ? 'text-[#A78BFA]' : 'text-[#9CA3AF]'
            }`}
          >
            <Icon name={item.icon} />
            <span>{item.label === 'Communities' ? 'Clubs' : item.label}</span>
            {item.badge && (
              <span className="absolute right-1 top-0 h-2 w-2 rounded-full bg-[#8B5CF6]" />
            )}
          </button>
        )
      })}
    </nav>
  )
}
