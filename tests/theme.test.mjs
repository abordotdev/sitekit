import test from 'node:test'
import assert from 'node:assert/strict'
import { cssVariables } from '../src/lib/theme.js'

const client = {
  colors: {
    primary: '#2F4F4F',
    accent: '#C9A227',
    background: '#FBFAF7',
    text: '#1A1A1A',
  },
  fonts: { headings: 'Georgia, serif', body: 'system-ui, sans-serif' },
}

test('includes all colors', () => {
  const css = cssVariables(client)
  assert.match(css, /--color-primary:\s*#2F4F4F/)
  assert.match(css, /--color-accent:\s*#C9A227/)
  assert.match(css, /--color-background:\s*#FBFAF7/)
  assert.match(css, /--color-text:\s*#1A1A1A/)
})

test('includes both fonts', () => {
  const css = cssVariables(client)
  assert.match(css, /--font-headings:\s*Georgia, serif/)
  assert.match(css, /--font-body:\s*system-ui, sans-serif/)
})

test('is wrapped in the root selector', () => {
  assert.match(cssVariables(client), /^:root\{/)
})

test('rejects a value that would close the style block', () => {
  const malicious = { ...client, colors: { ...client.colors, primary: 'red}</style>' } }
  assert.throws(() => cssVariables(malicious), /forbidden/)
})
