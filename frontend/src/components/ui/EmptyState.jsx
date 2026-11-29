import { Squiggle } from '../graphics/Graphics'

export default function EmptyState({ title, text, action }) {
  return (
    <div className="border-2 border-dashed border-paper/20 p-10 text-center">
      <Squiggle className="mx-auto mb-3 h-4 w-24 text-lime" />
      <p className="font-display text-lg font-extrabold uppercase">{title}</p>
      {text && <p className="mt-1 text-sm text-muted">{text}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
