export default {
  name: 'SocialLab',
  phone: '+48 600 000 006',
  email: 'hej@sociallab.example',
  address: 'ul. Piotrkowska 88, Łódź',
  hours: { 'pon-pt': '9:00-18:00', sob: '10:00-14:00', nd: 'nieczynne' },
  colors: {
    primary: '#5E4B8A',
    accent: '#E8B4C8',
    background: '#FAF7FC',
    text: '#2A2A2A',
  },
  fonts: {
    headings: '"Fredoka", "Segoe UI Rounded", "Segoe UI", system-ui, sans-serif',
    body: '"Nunito Sans", "Segoe UI", system-ui, sans-serif',
  },
  specialty: 'Kampanie',
  formKey: 'PODMIEN-MNIE',
  demo: true,
  blog: false,
  gallery: false,
  template: 'social-lab',
  tagline: 'Treści, które zatrzymują scroll',
  subtitle:
    'Tworzymy posty, Reelsy i kampanie social media, które budują markę i przynoszą konkretne efekty.',
  pageDescription:
    'SocialLab — agencja contentu social media. Posty, Reelsy, kampanie i strategia dla marek, które chcą się wyróżnić.',
  about:
    'Jesteśmy playgroundem dla marek. Od 2019 roku pomagamy firmom mówić głosem, który brzmi autentycznie w Instagramie, TikToku i LinkedInie. Nie kopiujemy trendów na ślepo — testujemy, mierzymy i zostawiamy tylko to, co działa. Mały zespół, dużo energii, zero korporacyjnej ociężałości.',
  heroImage: 'studio-kreatywne.jpg',
  aboutImage: 'zespol-social.jpg',
  servicePhotos: [
    'strategia-content.jpg',
    'studio-kreatywne.jpg',
    'produkcja-reels.jpg',
    'kampanie-ads.jpg',
  ],
  campaignPhotos: [
    'case-beauty.jpg',
    'case-rower.jpg',
    'case-biznes.jpg',
    'case-fitness.jpg',
  ],
  services: [
    {
      name: 'Strategia contentowa',
      description:
        'Głos marki, filary treści i plan publikacji na 3 miesiące — wszystko spięte z celami biznesowymi.',
      price: 'od 2 400 zł',
    },
    {
      name: 'Produkcja postów',
      description:
        'Grafiki, copy i karuzele gotowe do wrzucenia. Dostosowane do Instagramu, Facebooka i LinkedIna.',
      price: 'od 1 800 zł / mc',
    },
    {
      name: 'Reels i shorty',
      description:
        'Krótkie filmy, które zatrzymują kciuk. Scenariusz, nagranie lub montaż z Twoich materiałów.',
      price: 'od 2 200 zł / mc',
    },
    {
      name: 'Kampanie płatne',
      description:
        'Meta Ads i TikTok Ads z kreatywami, targetingiem i cotygodniową optymalizacją budżetu.',
      price: 'od 1 500 zł / mc',
    },
  ],
  reviews: [
    {
      text: 'Po trzech miesiącach z SocialLab zasięgi organiczne skoczyły o 240%. Wreszcie mamy content, z którego nie wstydzimy się.',
      author: 'Ania, founderka marki kosmetycznej',
    },
    {
      text: 'Szybko, kreatywnie i bez ściemy. Kampania Reelsów przyniosła nam więcej leadów niż pół roku klasycznych reklam.',
      author: 'Tomek, marketing manager e-commerce',
    },
    {
      text: 'Czują branżę. Nie dostaliśmy generycznych postów — dostaliśmy głos, który brzmi jak my, tylko lepiej.',
      author: 'Kasia, właścicielka studia fitness',
    },
  ],
  specialtyItems: [
    {
      name: 'Glow Beauty — launch serum',
      description:
        'Seria 12 Reelsów i karuzeli pod premierę produktu. +180% engagement w 6 tygodni.',
      extra: 'Instagram · Reels',
    },
    {
      name: 'VeloCity — sezon rowerowy',
      description:
        'Kampania Meta Ads + UGC shorty. CAC niższy o 34% względem poprzedniego roku.',
      extra: 'Meta Ads · TikTok',
    },
    {
      name: 'LexPro — thought leadership',
      description:
        'LinkedIn content dla kancelarii: karuzele eksperckie i newsletter w socialu.',
      extra: 'LinkedIn',
    },
    {
      name: 'FitHouse — community boost',
      description:
        'Codzienny content Stories + wyzwanie 21 dni. +2 100 followersów organicznie.',
      extra: 'Instagram · Stories',
    },
  ],
}
