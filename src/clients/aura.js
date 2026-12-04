export default {
  name: 'Aura',
  phone: '+48 600 000 002',
  email: 'hello@aura.example',
  address: 'ul. Złota 7, Warszawa',
  hours: { 'pon-pt': '10:00-19:00', sob: 'nieczynne', nd: 'nieczynne' },
  colors: {
    primary: '#3B82F6',
    accent: '#E8EEF8',
    background: '#050508',
    text: '#F2F4F8',
  },
  fonts: {
    headings: '"Syne", "Segoe UI", system-ui, sans-serif',
    body: '"DM Sans", "Segoe UI", system-ui, sans-serif',
  },
  specialty: 'Prace',
  formKey: 'PODMIEN-MNIE',
  demo: true,
  blog: false,
  gallery: false,
  template: 'aura',
  tagline: 'Content that moves',
  subtitle:
    'YouTube, rolki i social — produkujemy treści, które zatrzymują scroll i budują markę.',
  pageDescription:
    'Aura — studio contentu: YouTube, Reels i social media z mocnym obrazem i ruchem.',
  about:
    'Jesteśmy zespołem twórców i strategów. Kręcimy, montujemy i pakujemy treści pod YouTube, TikToka, Instagram i kampanie. Liczy się rytm, kadr i historia — nie przypadkowe roleczki z stocka.',
  services: [
    {
      name: 'YouTube',
      description:
        'Scenariusz, produkcja i montaż odcinków — od shortów po długie formy z intros, grafiką i rytmem retencji.',
      price: 'od 4 900 zł / odcinek',
    },
    {
      name: 'Rolki i Reels',
      description:
        'Szybkie formaty pionowe pod odkrywanie: hook w 1s, napisy, dźwięk i CTA dopasowane do platformy.',
      price: 'od 1 200 zł / paczka',
    },
    {
      name: 'Social content',
      description:
        'Stały feed: posty, karuzele, stories i kalendarz publikacji, który trzyma markę w obiegu.',
      price: 'od 3 500 zł / mc',
    },
    {
      name: 'Kampanie wideo',
      description:
        'Spoty i sekwencje pod ads — jedna historia, wiele wersji pod testy A/B.',
      price: 'od 6 500 zł',
    },
  ],
  reviews: [
    {
      text: 'Po 3 miesiącach z Aurą shorty robią 4× więcej wyświetleń. Wreszcie widać system, nie chaos.',
      author: 'Kasia, founder e-commerce',
    },
    {
      text: 'YouTube przestał być hobby. Mamy format, pipeline i liczby, które da się pokazać zarządowi.',
      author: 'Marek, head of brand',
    },
  ],
  specialtyItems: [
    {
      name: 'Serie YT — FitLab',
      description: 'Cotygodniowe odcinki + shorty z tej samej sesji.',
      extra: 'YouTube',
    },
    {
      name: 'Reels — marka beauty',
      description: '30 rolek / mc, napisy, trendy dźwiękowe.',
      extra: 'Reels',
    },
    {
      name: 'Launch campaign',
      description: 'Sekwencja wideo pod Meta Ads i organiczny feed.',
      extra: 'kampania',
    },
  ],
}
