export default {
  name: 'LightSide',
  phone: '+48 600 000 008',
  email: 'kontakt@lightside.example',
  address: 'ul. Głogowska 42, Poznań',
  hours: { 'pon-pt': '8:00-17:00', sob: '9:00-13:00', nd: 'nieczynne' },
  colors: {
    primary: '#C4A574',
    accent: '#8BAFC0',
    background: '#F7F4EF',
    text: '#1A1F26',
  },
  fonts: {
    headings: '"Bricolage Grotesque", "Arial Black", system-ui, sans-serif',
    body: '"Manrope", "Segoe UI", system-ui, sans-serif',
  },
  specialty: 'Produkty',
  formKey: 'PODMIEN-MNIE',
  demo: true,
  blog: false,
  gallery: true,
  template: 'window',
  tagline: 'Światło, które buduje dom',
  subtitle:
    'Okna, moskitiery i montaż — nowoczesny luksus ciszy i ciepła, od pierwszego pomiaru po regulację.',
  pageDescription:
    'LightSide — okna PVC i aluminium, moskitiery oraz montaż w Poznaniu. Światło w domu bez kompromisów.',
  about:
    'LightSide to ekipa montażowa z Poznania. Dobieramy profile, szyby i moskitiery pod realny dom — nie pod katalog. Od ponad dekady pracujemy tak, żeby po montażu zostało tylko światło, cisza i porządek.',
  heroImage: 'salon-przeszklenie.jpg',
  aboutImage: 'wnetrze-jasne.jpg',
  photos: [
    {
      file: 'salon-przeszklenie.jpg',
      description: 'Salon z dużym przeszkleniem zalany światłem',
    },
    {
      file: 'okno-swiatlo.jpg',
      description: 'Okno wpadające porannym światłem do wnętrza',
    },
    {
      file: 'taras-szyby.jpg',
      description: 'Przeszklenie tarasowe otwierające dom na ogród',
    },
    { file: 'wnetrze-jasne.jpg', description: 'Jasne wnętrze z ciepłą ramą okienną' },
    { file: 'detal-rama.jpg', description: 'Detal ramy i uszczelnienia premium' },
    { file: 'fasada-nowoczesna.jpg', description: 'Nowoczesna fasada z aluminium' },
  ],
  services: [
    {
      name: 'Okna PVC',
      description:
        'Ciepłe profile, ciche uszczelnienia, kolory ram dopasowane do elewacji i wnętrza.',
      price: 'od 1 890 zł / skrzydło',
    },
    {
      name: 'Aluminium',
      description:
        'Smukłe linie i duże przeszklenia — do salonów, tarasów i nowoczesnych brył.',
      price: 'od 2 650 zł / skrzydło',
    },
    {
      name: 'Moskitiery',
      description: 'Ramkowe, plisowane i drzwiowe — ochrona bez utraty światła i widoku.',
      price: 'od 320 zł',
    },
    {
      name: 'Montaż',
      description: 'Pomiar, demontaż, montaż warstwowy i posprzątanie po pracy.',
      price: 'wycena indywidualna',
    },
  ],
  reviews: [
    {
      text: 'Wymieniliśmy okna w całym domu. Cisza, ciepło i światło — dokładnie tak, jak obiecali. Montaż trwał dwa dni i wszystko było dopięte.',
      author: 'Magdalena, dom pod Poznaniem',
    },
    {
      text: 'Duże przeszklenie tarasowe wyszło lepiej niż na wizualizacji. Ekipa konkretna, bez chaosu i bez bałaganu.',
      author: 'Tomasz, Poznań Jeżyce',
    },
    {
      text: 'Moskitiery plisowane prawie niewidoczne, a latem wreszcie da się otworzyć okna. Polecam LightSide bez wahania.',
      author: 'Anna, Suchy Las',
    },
  ],
  specialtyItems: [
    {
      name: 'Dwuszybowe warm-edge',
      description:
        'Komfort termiczny i ochrona przed hałasem — do sypialni i pokoi dziecięcych.',
      extra: 'PVC',
    },
    {
      name: 'Przeszklenia tarasowe',
      description: 'Duże skrzydła przesuwne, które otwierają salon na ogród bez progu.',
      extra: 'aluminium',
    },
    {
      name: 'Moskitiera plisowana',
      description: 'Składa się w harmonijkę — prawie niewidoczna, gdy nie jest używana.',
      extra: 'moskitiera',
    },
    {
      name: 'Rolety zewnętrzne',
      description: 'Dodatkowa izolacja i prywatność, dopasowane kolorystycznie do ram.',
      extra: 'osłona',
    },
  ],
}
