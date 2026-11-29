import { Icon } from './Icons'

export default function SearchBar({ value, onChange, placeholder = 'Search posts, people, #tags', label = 'Search' }) {
  return (
    <div className="relative">
      <Icon
        name="search"
        size={18}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="w-full rounded-sm border border-paper/20 bg-surface py-2.5 pl-10 pr-10 text-sm text-paper placeholder:text-muted focus:border-lime focus:outline-none focus:ring-2 focus:ring-lime/30"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-sm p-1 text-muted hover:text-paper"
        >
          <Icon name="x" size={16} />
        </button>
      )}
    </div>
  )
}
