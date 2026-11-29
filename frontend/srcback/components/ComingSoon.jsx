export default function ComingSoon({ title }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/15 bg-[#151C30]/50 p-10 text-center">
      <p className="text-lg font-semibold text-[#F3F4F6]">{title}</p>
      <p className="mt-1 text-sm text-[#9CA3AF]">This page is planned for a later milestone.</p>
    </div>
  )
}
