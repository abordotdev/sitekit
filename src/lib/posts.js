const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export function sortPosts(posts) {
  for (const post of posts) {
    if (typeof post.date !== 'string' || !DATE_PATTERN.test(post.date)) {
      const which = post.slug ? ` in post "${post.slug}"` : ''
      throw new Error(
        `Invalid date${which} in the blog post header. ` +
          "Date must be quoted text in 'YYYY-MM-DD' format, " +
          "e.g. date: '2026-09-01'. Without quotes YAML turns the date into an object " +
          '(you will see "T00:00:00.000Z" appended). ' +
          'Open the post file and wrap the date in quotes.',
      )
    }
  }
  return [...posts].sort((a, b) => b.date.localeCompare(a.date))
}
