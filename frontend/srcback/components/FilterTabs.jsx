import { filters } from '../data/mockData'

export default function FilterTabs({ active, onChange }) {
  return (
    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Feed filters">
      {filters.map((f) => {
        const isActive = active === f.id
        return (
          <button
            key={f.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(f.id)}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              isActive
                ? 'border-[#8B5CF6] bg-[#8B5CF6] text-white'
                : 'border-white/10 bg-[#151C30] text-[#9CA3AF] hover:text-[#F3F4F6]'
            }`}
          >
            {f.label}
          </button>
        )
      })}
    </div>
  )
}
