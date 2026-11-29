import { Icon } from './Icons'

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <Icon
        name="search"
        size={18}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search posts, people, #tags"
        aria-label="Search posts"
        className="w-full rounded-xl border border-white/10 bg-[#151C30] py-2.5 pl-10 pr-10 text-sm text-[#F3F4F6] placeholder:text-[#9CA3AF] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/30"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#F3F4F6]"
        >
          <Icon name="x" size={16} />
        </button>
      )}
    </div>
  )
}
