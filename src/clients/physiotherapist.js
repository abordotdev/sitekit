export default {
  name: 'Fizjoterapia Kompas',
  phone: '+48 600 000 003',
  email: 'kontakt@fizjokompas.example',
  address: 'ul. Grunwaldzka 102, Gdańsk',
  hours: { 'pon-pt': '8:00-20:00', sob: '9:00-13:00', nd: 'zamkniete' },
  colors: {
    primary: '#1C6E8C',
    accent: '#2CA6A6',
    background: '#F3F8FA',
    text: '#16242C',
  },
  fonts: {
    headings: '"Manrope", "Segoe UI", Arial, sans-serif',
    body: 'system-ui, "Segoe UI", Arial, sans-serif',
  },
  specialty: 'Zabiegi',
  formKey: 'PODMIEN-MNIE',
  demo: true,
  blog: true,
  tagline: 'Terapia, która szuka przyczyny, nie tylko gasi ból',
  subtitle:
    'Gabinet fizjoterapii w centrum Gdańska — terapia manualna, masaż i zajęcia grupowe dla każdego wieku.',
  pageDescription:
    'Gabinet fizjoterapii w centrum Gdańska — terapia manualna, masaż i rehabilitacja pooperacyjna.',
  about:
    'Kompas działa od 2017 roku przy Grunwaldzkiej. Czworo fizjoterapeutów pracuje z pacjentami po kontuzjach, z bólem kręgosłupa i w rehabilitacji pooperacyjnej. Każda wizyta zaczyna się od rozmowy i badania — dopiero potem dobieramy terapię, zamiast od razu sięgać po masaż.',
  heroImage: 'gabinet-glowny.jpg',
  aboutImage: 'zespol.jpg',
  services: [
    {
      name: 'Pierwsza wizyta z badaniem',
      description: 'Wywiad, badanie funkcjonalne i ustalenie planu terapii.',
      price: '150 zł',
    },
    {
      name: 'Wizyta kontrolna',
      description: 'Kontynuacja terapii ustalonej na pierwszej wizycie.',
      price: '120 zł',
    },
    {
      name: 'Pakiet 5 wizyt',
      description: 'Pięć wizyt terapeutycznych do wykorzystania w ciągu dwóch miesięcy.',
      price: '550 zł',
    },
    {
      name: 'Konsultacja sportowa',
      description: 'Ocena ryzyka kontuzji i plan przygotowania do treningów.',
      price: '140 zł',
    },
  ],
  reviews: [
    {
      text: 'Przyszedłem z bólem barku, który wracał od pół roku mimo ćwiczeń z internetu. Po czterech wizytach terapeuta znalazł, że problem zaczynał się w łopatce, nie w samym barku.',
      author: 'Tomasz',
    },
    {
      text: 'Zajęcia grupowe są małe, więc physiotherapist widzi, kto robi ćwiczenie źle. To zupełnie inne doświadczenie niż siłownia.',
      author: 'Agnieszka W.',
    },
    {
      text: 'Trafiłam tu po operacji kolana. Plan rehabilitacji był rozpisany na tygodnie do przodu, więc wiedziałam, czego się spodziewać.',
      author: 'Beata',
    },
  ],
  photos: [
    {
      file: 'cwiczenia-na-reformerze.jpg',
      description: 'Ćwiczenia oporowe pod okiem terapeuty na sprzęcie rehabilitacyjnym',
    },
    {
      file: 'terapia-manualna-na-macie.jpg',
      description: 'Terapia manualna w pozycji leżącej, praca nad ruchomością bioder',
    },
    {
      file: 'rehabilitacja-nogi.jpg',
      description: 'Ćwiczenia stabilizacyjne i równoważne z asekuracją terapeuty',
    },
    {
      file: 'masaz-terapeutyczny.jpg',
      description: 'Masaż leczniczy odcinka pleców i barków',
    },
    {
      file: 'elektroterapia-stopy.jpg',
      description: 'Zabieg elektroterapii na stopie',
    },
    {
      file: 'zajecia-grupowe.jpg',
      description: 'Poranne zajęcia grupowe w kameralnym gronie',
    },
  ],
  specialtyItems: [
    {
      name: 'Terapia manualna kręgosłupa',
      description:
        'Praca na stawach i tkankach wokół kręgosłupa, dla osób z bólem pleców.',
      extra: '50 min, 130 zł',
    },
    {
      name: 'Masaż leczniczy',
      description: 'Głęboki masaż tkanek, rozluźnia przeciążone mięśnie.',
      extra: '45 min, 120 zł',
    },
    {
      name: 'Kinesiotaping',
      description: 'Plastrowanie dynamiczne wspierające pracę mięśni i stawów.',
      extra: '15 min, 40 zł',
    },
    {
      name: 'Terapia punktów spustowych',
      description: 'Praca na napiętych punktach w mięśniach, które promieniują bólem.',
      extra: '40 min, 110 zł',
    },
    {
      name: 'Elektroterapia',
      description:
        'Zabieg prądami niskiej częstotliwości, wspomaga regenerację i zmniejsza ból.',
      extra: '20 min, 60 zł',
    },
    {
      name: 'Zajęcia grupowe rehabilitacyjne',
      description: 'Ćwiczenia w grupach do sześciu osób, pod okiem fizjoterapeuty.',
      extra: '55 min, 45 zł',
    },
  ],
}
