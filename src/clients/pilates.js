export default {
  name: 'Rdzeń Studio Pilates',
  phone: '+48 600 000 004',
  email: 'kontakt@rdzenpilates.example',
  address: 'ul. Świętosławska 8, Poznań',
  hours: { 'pon-pt': '7:00-21:00', sob: '9:00-13:00', nd: 'zamkniete' },
  colors: {
    primary: '#1F5C3F',
    accent: '#E3A730',
    background: '#EAF0E3',
    text: '#16241B',
  },
  fonts: {
    headings: '"Instrument Serif", Georgia, serif',
    body: '"Instrument Sans", system-ui, "Segoe UI", sans-serif',
  },
  specialty: 'Grafik zajęć',
  formKey: 'PODMIEN-MNIE',
  demo: true,
  blog: true,
  tagline: 'Znajdź swój rdzeń',
  subtitle:
    'Kameralne zajęcia pilatesu w centrum Poznania — dla każdego ciała i każdego wieku.',
  pageDescription:
    'Kameralne zajęcia pilatesu w centrum Poznania, w grupach do ośmiu osób.',
  about:
    'Rdzeń działa od 2019 roku przy Świętosławskiej, w niewielkiej sali z widokiem na podwórko. Prowadzimy grupy do ośmiu osób, żeby każdy ruch dało się poprawić na bieżąco. Uczymy klasycznego pilatesu na macie i z przyborami — bez pośpiechu i bez rywalizacji.',
  heroImage: 'sala-glowna.jpg',
  aboutImage: 'zespol.jpg',
  services: [
    {
      name: 'Zajęcia próbne',
      description: 'Jedno spotkanie dla nowych osób — zapoznanie z metodą i sprzętem.',
      price: '49 zł',
    },
    {
      name: 'Karnet 4 wejścia',
      description: 'Cztery zajęcia grupowe do wykorzystania w ciągu miesiąca.',
      price: '220 zł',
    },
    {
      name: 'Karnet 8 wejść',
      description: 'Osiem zajęć grupowych, ważny przez sześć tygodni.',
      price: '400 zł',
    },
    {
      name: 'Zajęcia indywidualne',
      description: 'Godzina pracy jeden na jeden, dopasowana do Twojego ciała.',
      price: '160 zł',
    },
  ],
  reviews: [
    {
      text: 'Po dwóch miesiącach przestały mnie boleć plecy po całym dniu przy biurku. Instruktorka pilnuje techniki, nie tempa.',
      author: 'Marta',
    },
    {
      text: 'Nie lubię dużych sal i tłumu na zajęciach. Tutaj jest osiem osób, każdy ma miejsce i uwagę prowadzącej.',
      author: 'Ola K.',
    },
    {
      text: 'Zaczynałam mając 58 lat, bez żadnego doświadczenia. Nikt mnie nie poganiał, a efekty widać.',
      author: 'Krystyna',
    },
  ],
  photos: [
    {
      file: 'galeria-01.jpg',
      description: 'Rozgrzewka w grupie przy ścianie z marmurowym wykończeniem',
    },
    {
      file: 'galeria-02.jpg',
      description: 'Ćwiczenie rozciągające w sali zalanej porannym światłem',
    },
    { file: 'galeria-03.jpg', description: 'Maty do ćwiczeń zwinięte na stojaku' },
    { file: 'galeria-04.jpg', description: 'Przygotowanie maty przed zajęciami' },
    { file: 'galeria-05.jpg', description: 'Chwila odpoczynku po zajęciach' },
    { file: 'galeria-06.jpg', description: 'Ćwiczenie na macie przy drewnianej ścianie' },
  ],
  specialtyItems: [
    {
      name: 'Pilates mat — poranek',
      description: 'Klasyczny pilates na macie, dla wszystkich poziomów.',
      extra: 'Poniedziałek, 7:30',
    },
    {
      name: 'Pilates z przyborami',
      description: 'Praca z piłką i taśmą oporową, wzmacnianie głębokich mięśni.',
      extra: 'Wtorek, 18:00',
    },
    {
      name: 'Pilates dla kręgosłupa',
      description: 'Zajęcia dla osób z bólami pleców, wolniejsze tempo.',
      extra: 'Środa, 9:00',
    },
    {
      name: 'Pilates mat — wieczór',
      description: 'Klasyczny pilates na macie, grupa zaawansowana.',
      extra: 'Czwartek, 19:00',
    },
    {
      name: 'Stretching i oddech',
      description: 'Rozciąganie i praca z oddechem, zajęcia regeneracyjne.',
      extra: 'Piątek, 17:00',
    },
    {
      name: 'Pilates mat — sobota',
      description: 'Klasyczny pilates na macie, dla wszystkich poziomów.',
      extra: 'Sobota, 10:00',
    },
  ],
}
