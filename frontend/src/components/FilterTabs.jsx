import { feedFilters } from '../data/mockData'

export default function FilterTabs({ active, onChange, options = feedFilters, label = 'Filters' }) {
  return (
    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label={label}>
      {options.map((f) => {
        const isActive = active === f.id
        return (
          <button
            key={f.id}
            aria-pressed={isActive}
            onClick={() => onChange(f.id)}
            className={`shrink-0 rounded-sm border-2 px-3.5 py-1 text-sm font-semibold transition-colors ${
              isActive
                ? 'border-lime bg-lime text-ink'
                : 'border-paper/25 text-paper hover:border-paper'
            }`}
          >
            {f.label}
          </button>
        )
      })}
    </div>
  )
}
