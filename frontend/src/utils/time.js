export function formatTimeAgo(minutesAgo) {
  if (minutesAgo < 1) return 'Just now'
  if (minutesAgo < 60) return `${minutesAgo}m ago`
  const hours = Math.floor(minutesAgo / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function eventDateParts(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return { day: String(d).padStart(2, '0'), month: MONTHS[m - 1], year: y }
}
