export default {
  name: 'Atelier',
  phone: '+48 600 000 001',
  email: 'studio@atelier.example',
  address: 'ul. Mokotowska 19, Warszawa',
  hours: { 'pon-pt': '10:00-18:00', sob: 'nieczynne', nd: 'nieczynne' },
  colors: {
    primary: '#E8A87C',
    accent: '#F0EDE6',
    background: '#0B0B0D',
    text: '#F0EDE6',
  },
  fonts: {
    headings: '"Syne", "Segoe UI", system-ui, sans-serif',
    body: '"DM Sans", "Segoe UI", system-ui, sans-serif',
  },
  specialty: 'Portfolio',
  formKey: 'PODMIEN-MNIE',
  demo: true,
  blog: false,
  gallery: false,
  template: 'atelier',
  tagline: 'Digital Design Boutique',
  subtitle:
    'Projektujemy strony i doświadczenia cyfrowe z naciskiem na estetykę, ruch i precyzję.',
  pageDescription:
    'Atelier — boutique studio projektujące wyróżniające się strony internetowe i identyfikacje cyfrowe.',
  about:
    'Jesteśmy małym zespołem designerów i developerów. Łączymy typografię, obraz i ruch w strony, które zapadają w pamięć — nie szablony z katalogu. Każdy projekt zaczynamy od charakteru marki, a kończymy na kodzie, który działa szybko i wygląda tak, jak w projekcie.',
  services: [
    {
      name: 'Strony i landingi',
      description:
        'Od koncepcji do wdrożenia — strony firmowe i kampanijne z mocnym pierwszym ekranem i scroll storytellingiem.',
      price: 'od 8 900 zł',
    },
    {
      name: 'Design system',
      description:
        'Typografia, kolor, komponenty i zasady — baza, z której rośnie spójny produkt cyfrowy.',
      price: 'od 6 500 zł',
    },
    {
      name: 'Motion i interakcje',
      description:
        'Animacje przy scrollu, micro-interakcje i przejścia, które budują obecność marki bez szumu.',
      price: 'od 4 200 zł',
    },
    {
      name: 'Redesign premium',
      description:
        'Przebudowa istniejącej strony: nowa hierarchia, tempo, estetyka i wyniki w wyszukiwarce.',
      price: 'od 9 500 zł',
    },
  ],
  reviews: [
    {
      text: 'Po redesignie Atelier strona wreszcie wygląda jak nasza marka. Klienci piszą, że „wreszcie rozumieją, kim jesteśmy”.',
      author: 'Anna, CEO marki lifestyle',
    },
    {
      text: 'Ruch na stronie nie jest ozdobą — prowadzi przez ofertę. Leadów mamy wyraźnie więcej.',
      author: 'Tomek, founder SaaS',
    },
    {
      text: 'Precyzja w detalu i terminach. Zero chaosu, zero „to jeszcze poprawimy w następnym sprincie”.',
      author: 'Magda, marketing director',
    },
  ],
  specialtyItems: [
    {
      name: 'Nord House',
      description: 'Strona architektoniczna z pinned gallery i typografią editorial.',
      extra: 'strona + motion',
      zdjecie: 'case-1.jpg',
    },
    {
      name: 'Forma Lab',
      description: 'Landing produktu designowego — scroll chapters i soft parallax.',
      extra: 'landing',
      zdjecie: 'case-2.jpg',
    },
    {
      name: 'Ledger & Co',
      description: 'Redesign fintech: ciemny UI, szybkość i jasna ścieżka do kontaktu.',
      extra: 'redesign',
      zdjecie: 'case-3.jpg',
    },
    {
      name: 'Pulse Clinic',
      description: 'Serwis medyczny z spokojną hierarchią i dostępnością WCAG.',
      extra: 'strona firmowa',
      zdjecie: 'case-4.jpg',
    },
  ],
  aboutImage: 'studio.jpg',
}
