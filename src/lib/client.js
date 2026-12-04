export const SECTIONS = ['hero', 'offer', 'about', 'reviews', 'contact']

const REQUIRED = [
  'name',
  'phone',
  'email',
  'address',
  'colors',
  'fonts',
  'specialty',
  'formKey',
]
const COLOR_FIELDS = ['primary', 'accent', 'background', 'text']
const FONT_FIELDS = ['headings', 'body']

function isEmpty(value) {
  return (
    value === undefined ||
    value === null ||
    (typeof value === 'string' && value.trim() === '')
  )
}

function checkObjectFields(field, value, keys, problems) {
  if (isEmpty(value)) {
    problems.push(`Missing field "${field}" in the client config.`)
    return
  }
  if (Array.isArray(value) || typeof value !== 'object') {
    problems.push(`Field "${field}" must be an object, not a list or text.`)
    return
  }
  for (const key of keys) {
    if (isEmpty(value[key])) {
      problems.push(`Missing subfield "${key}" in "${field}".`)
    }
  }
}

export function validateClient(data) {
  const problems = []

  for (const field of REQUIRED) {
    if (field === 'colors' || field === 'fonts') continue
    if (isEmpty(data[field])) {
      problems.push(`Missing field "${field}" in the client config.`)
    }
  }

  checkObjectFields('colors', data.colors, COLOR_FIELDS, problems)
  checkObjectFields('fonts', data.fonts, FONT_FIELDS, problems)

  const homeSections = data.homeSections ?? SECTIONS
  if (!Array.isArray(homeSections)) {
    problems.push(
      `Field "homeSections" must be a list of sections, not ${typeof homeSections}.`,
    )
  } else {
    const unknown = homeSections.filter((s) => !SECTIONS.includes(s))
    if (unknown.length > 0) {
      problems.push(
        `Unknown home sections: ${unknown.join(', ')}. Allowed: ${SECTIONS.join(', ')}`,
      )
    }
  }

  if (problems.length > 0) {
    throw new Error(
      problems.join('\n') +
        '\n\nOpen src/clients/<name>.js and fill in the missing fields. ' +
        'Field descriptions are in GUIDE.md, section 6.',
    )
  }

  return {
    ...data,
    blog: data.blog ?? false,
    gallery: data.gallery ?? true,
    demo: data.demo ?? false,
    homeSections,
    hours: data.hours ?? {},
    tagline: data.tagline ?? data.name,
    subtitle: data.subtitle ?? '',
    pageDescription: data.pageDescription ?? '',
    siteUrl: data.siteUrl ?? '',
    favicon: data.favicon ?? '',
    about: data.about ?? '',
    heroImage: data.heroImage ?? '',
    aboutImage: data.aboutImage ?? '',
    services: data.services ?? [],
    reviews: data.reviews ?? [],
    photos: data.photos ?? [],
    specialtyItems: data.specialtyItems ?? [],
    template: data.template ?? 'classic',
  }
}
