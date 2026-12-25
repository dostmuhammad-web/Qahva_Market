export const categories = [
  { id: 'all', label: 'Barchasi' },
  { id: 'qahva', label: 'Qahva' },
  { id: 'choy', label: 'Choy' },
  { id: 'shirinlik', label: 'Shirinlik' },
]

export const menuItems = [
  {
    id: 1,
    name: 'Espresso',
    description: 'Qorong‘i qovurilgan arabika, qalin va boy ta’m',
    price: 18000,
    category: 'qahva',
    volume: '30 ml',
    badge: 'Klassik',
  },
  {
    id: 2,
    name: 'Kapuchino',
    description: 'Espresso va baxmal kabi yumshoq sut ko‘pigi',
    price: 24000,
    category: 'qahva',
    volume: '180 ml',
    badge: 'Eng sevimli',
  },
  {
    id: 3,
    name: 'Latte',
    description: 'Yengil qahva, issiq sut va nozik kakao izi',
    price: 26000,
    category: 'qahva',
    volume: '250 ml',
  },
  {
    id: 4,
    name: 'Flat White',
    description: 'Ikki qism espresso, mikroko‘pik va muvozanat',
    price: 25000,
    category: 'qahva',
    volume: '160 ml',
  },
  {
    id: 5,
    name: 'Sovuq Brew',
    description: '18 soat davomida sovuq ekstraksiya qilingan qahva',
    price: 29000,
    category: 'qahva',
    volume: '300 ml',
    badge: 'Yangi',
  },
  {
    id: 6,
    name: 'Yashil Choy',
    description: 'Yapon sencha, yengil va tetiklantiruvchi',
    price: 20000,
    category: 'choy',
    volume: '300 ml',
  },
  {
    id: 7,
    name: 'Masala Chai',
    description: 'Dorchin, kardamon va zanjabil bilan sutli choy',
    price: 23000,
    category: 'choy',
    volume: '250 ml',
    badge: 'Iliq',
  },
  {
    id: 8,
    name: 'Kruvasan',
    description: 'Sariyog‘da pishirilgan, tashqaridan qarsildoq',
    price: 19000,
    category: 'shirinlik',
    volume: '85 g',
  },
  {
    id: 9,
    name: 'Cheesecake',
    description: 'Kremli pishloq va qulupnay sousi bilan',
    price: 32000,
    category: 'shirinlik',
    volume: '120 g',
    badge: 'Shog‘ir',
  },
]

export const formatPrice = (value) =>
  `${value.toLocaleString('uz-UZ').replace(/,/g, ' ')} so‘m`
