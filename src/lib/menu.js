export function buildMenu(client) {
  const items = [
    { label: 'Start', href: '/' },
    { label: 'Oferta', href: '/oferta/' },
    { label: client.specialty, href: '/branzowa/' },
    { label: 'O nas', href: '/o-nas/' },
  ]

  if (client.gallery) items.push({ label: 'Galeria', href: '/galeria/' })
  if (client.blog) items.push({ label: 'Blog', href: '/blog/' })

  items.push({ label: 'Kontakt', href: '/kontakt/' })
  return items
}
