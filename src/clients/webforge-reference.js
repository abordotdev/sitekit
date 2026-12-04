export default {
  name: 'NeonByte Studio',
  phone: '+48 600 000 007',
  email: 'hello@webforge.example',
  address: 'ul. Dąbrowskiego 12, Warszawa',
  hours: { 'pon-pt': '9:00-18:00', sob: 'nieczynne', nd: 'nieczynne' },
  colors: {
    primary: '#7B2CBF',
    accent: '#00F5D4',
    background: '#0B0C10',
    text: '#F7F7F7',
  },
  fonts: {
    headings: '"Space Grotesk", "Segoe UI", system-ui, sans-serif',
    body: 'system-ui, "Segoe UI", sans-serif',
  },
  specialty: 'Realizacje',
  formKey: 'PODMIEN-MNIE',
  demo: true,
  blog: false,
  gallery: false,
  template: 'code-studio-reference',
  tagline: 'Strony, które sprzedają',
  subtitle:
    'Projektujemy i wdrażamy nowoczesne strony internetowe dla firm, które chcą się wyróżnić.',
  pageDescription:
    'NeonByte Studio — studio projektujące i wdrażające nowoczesne strony internetowe.',
  about:
    'Jesteśmy małym studiem z Warszawy. Tworzymy strony od 2018 roku — najpierw rozmowa, potem projekt, potem kod i testy. Nie sprzedajemy gotowych szablonów. Każda strona jest szyta na miarę, żeby oddawała charakter firmy i przyciągała klientów.',
  services: [
    {
      name: 'Strona wizytówka',
      description:
        'Elegancka strona firmowa z opisem usług, realizacjami i formularzem kontaktowym.',
      price: 'od 3 900 zł',
    },
    {
      name: 'Landing page',
      description:
        'Jedna strona pod konkretną kampanię lub produkt — zaprojektowana do konwersji.',
      price: 'od 2 400 zł',
    },
    {
      name: 'Sklep internetowy',
      description:
        'Nowoczesny sklep z koszykiem, płatnościami i panelami do samodzielnej obsługi.',
      price: 'od 8 900 zł',
    },
    {
      name: 'Redesign strony',
      description:
        'Odświeżenie istniejącej strony — nowy wygląd, szybkość i lepsze wyniki w wyszukiwarce.',
      price: 'od 4 500 zł',
    },
  ],
  reviews: [
    {
      text: 'Studio NeonByte zrobiło stronę, która przynosi nam zapytania. Po trzech miesiącach mieliśmy więcej leadów niż przez cały poprzedni rok.',
      author: 'Karolina, właścicielka salonu kosmetycznego',
    },
    {
      text: 'Profesjonalne podejście, bez żargonu. Wiedzieliśmy na każdym etapie, co się dzieje i kiedy będzie efekt.',
      author: 'Michał, CEO fintech startupu',
    },
    {
      text: 'Strona działa błyskawicznie i wygląda świetnie na telefonie. Klienci chwalą, że łatwo się po niej poruszać.',
      author: 'Piotr, właściciel firmy budowlanej',
    },
  ],
  specialtyItems: [
    {
      name: 'Salon kosmetyczny Glow',
      description: 'Strona z rezerwacją wizyt i galerią usług.',
      extra: 'strona wizytówka',
    },
    {
      name: 'Fintech PayFlow',
      description: 'Landing page promujący nową aplikację płatniczą.',
      extra: 'landing page',
    },
    {
      name: 'Sklep z rowerami VeloCity',
      description: 'Sklep internetowy z filtrowaniem i płatnościami online.',
      extra: 'e-commerce',
    },
    {
      name: 'Kancelaria prawna LexPro',
      description: 'Redesign strony z blogiem i formularzem kontaktowym.',
      extra: 'redesign',
    },
  ],
}
