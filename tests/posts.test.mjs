import test from 'node:test'
import assert from 'node:assert/strict'
import { sortPosts } from '../src/lib/posts.js'

test('sorts newest first', () => {
  const posts = [
    { slug: 'a', date: '2026-01-01' },
    { slug: 'b', date: '2026-06-01' },
    { slug: 'c', date: '2025-12-31' },
  ]
  assert.deepEqual(
    sortPosts(posts).map((w) => w.slug),
    ['b', 'a', 'c'],
  )
})

test('does not mutate the input array', () => {
  const posts = [
    { slug: 'a', date: '2026-01-01' },
    { slug: 'b', date: '2026-06-01' },
  ]
  sortPosts(posts)
  assert.equal(posts[0].slug, 'a')
})

test('date as a Date object (unquoted YAML) gives a readable error', () => {
  const posts = [{ slug: 'zly-wpis', date: new Date('2026-09-01') }]
  assert.throws(
    () => sortPosts(posts),
    (e) =>
      !(e instanceof TypeError) &&
      e.message.includes('quoted') &&
      e.message.includes('zly-wpis'),
  )
})

test('date as an ISO string with time (Astro serializing a Date) gives a readable error', () => {
  const posts = [{ slug: 'zly-wpis', date: '2026-09-01T00:00:00.000Z' }]
  assert.throws(
    () => sortPosts(posts),
    (e) => e.message.includes('quoted') && e.message.includes('zly-wpis'),
  )
})
