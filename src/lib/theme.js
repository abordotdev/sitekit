const FORBIDDEN = /[<>{};]/

function check(name, value) {
  if (FORBIDDEN.test(value)) {
    throw new Error(`Value of ${name} contains forbidden characters: ${value}`)
  }
  return value
}

export function cssVariables(client) {
  const pairs = [
    ['--color-primary', client.colors.primary],
    ['--color-accent', client.colors.accent],
    ['--color-background', client.colors.background],
    ['--color-text', client.colors.text],
    ['--font-headings', client.fonts.headings],
    ['--font-body', client.fonts.body],
  ]

  const body = pairs.map(([name, value]) => `${name}: ${check(name, value)};`).join(' ')
  return `:root{ ${body} }`
}
