export default {
  name: 'Przyklad',
  phone: '+48 600 000 000',
  email: 'kontakt@przyklad.example',
  address: 'ul. Testowa 1, Kraków',
  hours: { 'pon-pt': '9:00-17:00', sob: '10:00-14:00', nd: 'zamkniete' },
  colors: {
    primary: '#2F4F4F',
    accent: '#C9A227',
    background: '#FBFAF7',
    text: '#1A1A1A',
  },
  fonts: { headings: 'Georgia, serif', body: 'system-ui, sans-serif' },
  specialty: 'grafik',
  formKey: 'PODMIEN-MNIE',
  demo: true,
  about: 'Dzialamy od piecu lat, pomagajac mieszkancom dzielnicy wrocic do formy.',
  services: [
    {
      name: 'Zajecia indywidualne',
      description: 'Godzina pracy jeden na jeden.',
      price: '150 zl',
    },
    {
      name: 'Zajecia grupowe',
      description: 'Male grupy, wspolna motywacja.',
      price: '60 zl',
    },
    { name: 'Konsultacja', description: 'Rozmowa o celach i planie.', price: '80 zl' },
  ],
  reviews: [
    { text: 'Bardzo profesjonalne podejscie, polecam.', author: 'Anna K.' },
    { text: 'Widac efekty juz po miesiacu.', author: 'Marek W.' },
  ],
  photos: [],
  specialtyItems: [
    { name: 'Poniedzialek', description: 'Zajecia poranne', extra: '8:00-9:00' },
    { name: 'Sroda', description: 'Zajecia wieczorne', extra: '18:00-19:00' },
    { name: 'Piatek', description: 'Zajecia poludniowe', extra: '12:00-13:00' },
  ],
}
