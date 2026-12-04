import { validateClient } from './client.js'

const name = process.env.CLIENT ?? 'example'

const modules = import.meta.glob('../clients/*.js', { eager: true })
const entry = modules[`../clients/${name}.js`]

if (!entry) {
  const available = Object.keys(modules)
    .map((s) => s.replace('../clients/', '').replace('.js', ''))
    .join(', ')
  throw new Error(`No client named "${name}". Available: ${available}`)
}

export const client = validateClient(entry.default)
export const clientId = name
