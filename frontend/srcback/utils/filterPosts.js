export function filterPosts(posts, { query, filter }) {
  const q = query.trim().toLowerCase().replace(/^#/, '')

  return posts.filter((post) => {
    if (filter === 'saved' && !post.saved) return false
    if (filter !== 'all' && filter !== 'saved' && post.category !== filter) return false
    if (!q) return true

    const haystack = [
      post.body,
      post.author.name,
      post.author.username,
      post.author.department,
      ...post.hashtags,
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(q)
  })
}
