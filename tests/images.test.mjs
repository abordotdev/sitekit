import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const imagesDir = fileURLToPath(new URL('../public/images', import.meta.url))
const MAX_BYTES = 250 * 1024
const DEBUG_NAME = /^_/

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) walk(path, out)
    else out.push(path)
  }
  return out
}

test('demo photos stay small enough for phones', () => {
  const tooBig = []
  for (const file of walk(imagesDir)) {
    const size = statSync(file).size
    if (size > MAX_BYTES) {
      tooBig.push(`${relative(imagesDir, file)} (${Math.round(size / 1024)} KB)`)
    }
  }
  assert.deepEqual(tooBig, [])
})

test('no leftover debug screenshots in public/images', () => {
  const leftover = walk(imagesDir)
    .map((file) => relative(imagesDir, file).replaceAll('\\', '/'))
    .filter((rel) => DEBUG_NAME.test(rel.split('/').at(-1)))
  assert.deepEqual(leftover, [])
})
