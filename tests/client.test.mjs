import test from 'node:test'
import assert from 'node:assert/strict'
import { validateClient } from '../src/lib/client.js'

const valid = {
  name: 'Studio Forma',
  phone: '+48 600 000 100',
  email: 'kontakt@forma.pl',
  address: 'ul. Kwiatowa 5, Kraków',
  colors: {
    primary: '#2F4F4F',
    accent: '#C9A227',
    background: '#FBFAF7',
    text: '#1A1A1A',
  },
  fonts: { headings: 'Fraunces', body: 'Inter' },
  specialty: 'grafik',
  formKey: 'abc-123',
}

test('accepts a valid config', () => {
  const result = validateClient(valid)
  assert.equal(result.name, 'Studio Forma')
})

test('lists every missing field at once', () => {
  const missing = { ...valid }
  delete missing.phone
  delete missing.email
  assert.throws(
    () => validateClient(missing),
    (e) => e.message.includes('phone') && e.message.includes('email'),
  )
})

test('blog is off by default', () => {
  assert.equal(validateClient(valid).blog, false)
})

test('blog can be enabled', () => {
  assert.equal(validateClient({ ...valid, blog: true }).blog, true)
})

test('demo is off by default', () => {
  assert.equal(validateClient(valid).demo, false)
})

test('demo can be enabled', () => {
  assert.equal(validateClient({ ...valid, demo: true }).demo, true)
})

test('default home section order', () => {
  assert.deepEqual(validateClient(valid).homeSections, [
    'hero',
    'offer',
    'about',
    'reviews',
    'contact',
  ])
})

test('custom section order replaces the default', () => {
  const result = validateClient({ ...valid, homeSections: ['hero', 'contact'] })
  assert.deepEqual(result.homeSections, ['hero', 'contact'])
})

test('rejects an unknown section name', () => {
  assert.throws(
    () => validateClient({ ...valid, homeSections: ['hero', 'kosmos'] }),
    /kosmos/,
  )
})

test('specialty is free text used as the tab label', () => {
  const result = validateClient({ ...valid, specialty: 'Cennik napraw' })
  assert.equal(result.specialty, 'Cennik napraw')
})

test('rejects an empty specialty label', () => {
  assert.throws(() => validateClient({ ...valid, specialty: '   ' }), /specialty/)
})

test('rejects a missing specialty field', () => {
  const missing = { ...valid }
  delete missing.specialty
  assert.throws(() => validateClient(missing), /specialty/)
})

test('empty name is treated as missing', () => {
  assert.throws(() => validateClient({ ...valid, name: '   ' }), /name/)
})

test('null phone is treated as missing', () => {
  assert.throws(() => validateClient({ ...valid, phone: null }), /phone/)
})

test('colors as a list are rejected', () => {
  assert.throws(() => validateClient({ ...valid, colors: [] }), /colors/)
})

test('missing color subfield is detected', () => {
  const colors = { accent: '#C9A227', background: '#FBFAF7', text: '#1A1A1A' }
  assert.throws(
    () => validateClient({ ...valid, colors }),
    (e) => e.message.includes('colors') && e.message.includes('primary'),
  )
})

test('missing font subfield is detected', () => {
  const fonts = { headings: 'Fraunces' }
  assert.throws(
    () => validateClient({ ...valid, fonts }),
    (e) => e.message.includes('fonts') && e.message.includes('body'),
  )
})

test('homeSections as text gives a readable error instead of TypeError', () => {
  assert.throws(
    () => validateClient({ ...valid, homeSections: 'hero' }),
    (e) => !(e instanceof TypeError) && e.message.includes('homeSections'),
  )
})

test('multiple problems land in one message', () => {
  const bad = { ...valid, name: '', phone: null, colors: [] }
  assert.throws(
    () => validateClient(bad),
    (e) =>
      e.message.includes('name') &&
      e.message.includes('phone') &&
      e.message.includes('colors'),
  )
})

test('error message says what to do next', () => {
  assert.throws(
    () => validateClient({ ...valid, name: '' }),
    (e) => e.message.includes('src/clients/') && e.message.includes('GUIDE.md'),
  )
})
