const img = (name) => `/images/${name}.webp`

export const CATEGORIES = [
  { id: 'all', label: 'Everything' },
  { id: 'owambe', label: 'Owambe' },
  { id: 'concert', label: 'Concerts' },
  { id: 'party', label: 'Parties' },
  { id: 'comedy', label: 'Comedy' },
  { id: 'brunch', label: 'Brunch' },
]

export const PEOPLE = {
  kunle: { name: 'Kunle Ajayi', role: 'Host', image: img('host-mc') },
  tobi: { name: 'Tobi Adeyemi', role: 'Live band', image: img('artist-tobi') },
  ade: { name: 'Ade Bankole', role: 'Singer', image: img('artist-ade') },
  temi: { name: 'DJ Temi Rae', role: 'DJ', image: img('vinyl-palmwine') },
}

// Dress codes are content, so their swatches live with the data, not the theme.
const DRESS = {
  emerald: { name: 'Emerald & gold', swatches: ['#2F5D3A', '#C9A13B'] },
  ivory: { name: 'Ivory & gold', swatches: ['#EFE6D2', '#C9A13B'] },
  red: { name: 'Red gele, black lace', swatches: ['#B3202A', '#151515'] },
  sequin: { name: 'Bronze & sequins', swatches: ['#6B4226', '#B98A5A'] },
  white: { name: 'All white', swatches: ['#F4F1EA', '#DAD5CB'] },
  free: { name: 'Come as you are', swatches: [] },
}

export const events = [
  {
    id: 'the-gele-ball',
    title: 'The Gele Ball',
    category: 'owambe',
    date: '2026-12-26T19:00+01:00',
    venue: 'Harbour Hall',
    area: 'Victoria Island',
    image: img('gele-ball'),
    tagline: 'Boxing Day, done properly.',
    description:
      'A full owambe for the day after Christmas: live band, small chops on the hour, jollof at midnight and a dance floor that does not empty. Tables seat families and friends together, and the best-dressed gele of the night wins a weekend at the beach.',
    dressCode: DRESS.emerald,
    lineup: [PEOPLE.kunle, PEOPLE.tobi, PEOPLE.temi],
    hasTables: true,
    featured: true,
    tickets: [
      { id: 'regular', name: 'Regular', price: 25000, perks: 'Entry, small chops, standing room', left: 140 },
      { id: 'vip', name: 'VIP', price: 60000, perks: 'Seated, VIP bar, souvenir gele pin', left: 18 },
    ],
  },
  {
    id: 'asoebi-sunday-brunch',
    title: 'Asoebi Sunday Brunch',
    category: 'brunch',
    date: '2026-12-20T12:00+01:00',
    venue: 'The Garden Terrace',
    area: 'Ikoyi',
    image: img('asoebi-brunch'),
    tagline: 'Bottomless zobo mimosas and a live highlife set.',
    description:
      'A slow Sunday in your best aso-ebi. Long tables in the garden, a three-course brunch menu of plantain waffles, suya eggs and ofada, and a highlife band from 2pm.',
    dressCode: DRESS.ivory,
    lineup: [PEOPLE.ade],
    hasTables: true,
    tickets: [{ id: 'seat', name: 'Brunch seat', price: 35000, perks: 'Three courses, two drinks', left: 44 }],
  },
  {
    id: 'detty-live',
    title: 'Detty Live',
    category: 'concert',
    date: '2026-12-19T20:00+01:00',
    venue: 'Oniru Beachfront Arena',
    area: 'Lekki',
    image: img('afrobeats-night'),
    tagline: 'Afrobeats on the beach until the sun comes up.',
    description:
      'Eight hours of Afrobeats, amapiano and fuji-house on a beachfront stage. Food village, art market and a silent-disco tent for when your ears need a rest.',
    dressCode: DRESS.free,
    lineup: [PEOPLE.ade, PEOPLE.temi],
    hasTables: false,
    tickets: [
      { id: 'early', name: 'Early bird', price: 15000, perks: 'General entry', left: 0 },
      { id: 'regular', name: 'Regular', price: 22000, perks: 'General entry', left: 320 },
      { id: 'vip', name: 'VIP deck', price: 75000, perks: 'Raised deck, private bar, fast lane', left: 9 },
    ],
  },
  {
    id: 'confetti',
    title: 'Confetti',
    category: 'concert',
    date: '2026-12-31T21:00+01:00',
    venue: 'Harbour Hall Arena',
    area: 'Victoria Island',
    image: img('confetti-nights'),
    tagline: 'The countdown, the drop, the confetti.',
    description:
      'New Year’s Eve in the arena. Three headline sets, a midnight countdown with two tonnes of confetti, and fireworks over the lagoon.',
    dressCode: DRESS.sequin,
    lineup: [PEOPLE.kunle, PEOPLE.ade, PEOPLE.tobi],
    hasTables: false,
    tickets: [
      { id: 'regular', name: 'Regular', price: 40000, perks: 'General entry', left: 210 },
      { id: 'vip', name: 'VIP', price: 120000, perks: 'Front pit, champagne at midnight', left: 24 },
    ],
  },
  {
    id: 'laugh-out-lagos',
    title: 'Laugh Out Lagos',
    category: 'comedy',
    date: '2026-12-22T19:30+01:00',
    venue: 'The Velvet Room',
    area: 'Lekki Phase 1',
    image: img('laugh-out-lagos'),
    tagline: 'Six comedians. One hour each. No mercy for latecomers.',
    description:
      'Lagos’ sharpest stand-ups on traffic, in-laws and December “japa” plans. Small room, close seats, and the front row is fair game.',
    dressCode: DRESS.free,
    lineup: [PEOPLE.kunle],
    hasTables: false,
    tickets: [
      { id: 'regular', name: 'Regular', price: 12000, perks: 'Seated', left: 60 },
      { id: 'front', name: 'Front row', price: 25000, perks: 'You will be part of the show', left: 4 },
    ],
  },
  {
    id: 'vinyl-and-palm-wine',
    title: 'Vinyl & Palm Wine',
    category: 'party',
    date: '2026-12-18T21:00+01:00',
    venue: 'Yaba Social House',
    area: 'Yaba',
    image: img('vinyl-palmwine'),
    tagline: 'Old records, fresh palm wine.',
    description:
      'An all-vinyl night of 70s Afro-funk, highlife and juju, mixed live by DJ Temi Rae. Palm wine is tapped that morning in Badagry.',
    dressCode: DRESS.free,
    lineup: [PEOPLE.temi],
    hasTables: false,
    tickets: [{ id: 'regular', name: 'Entry', price: 8000, perks: 'One cup of palm wine included', left: 90 }],
  },
  {
    id: 'rooftop-owambe',
    title: 'Rooftop Owambe',
    category: 'owambe',
    date: '2026-12-27T18:00+01:00',
    venue: 'Skyline Deck',
    area: 'Victoria Island',
    image: img('rooftop-owambe'),
    tagline: 'An owambe with a view of the lagoon.',
    description:
      'String lights, a live band and the city skyline. Tables surround the dance floor, so nobody is far from the action when the band plays “Ise Oluwa”.',
    dressCode: DRESS.red,
    lineup: [PEOPLE.tobi, PEOPLE.kunle],
    hasTables: true,
    tickets: [{ id: 'regular', name: 'Standing', price: 30000, perks: 'Entry and two drinks', left: 50 }],
  },
  {
    id: 'eko-after-dark',
    title: 'Eko After Dark',
    category: 'party',
    date: '2026-12-24T22:00+01:00',
    venue: 'Warehouse 9',
    area: 'Ikeja',
    image: img('after-dark'),
    tagline: 'Christmas Eve, until Christmas morning.',
    description:
      'A warehouse rave for people who would rather dance than wrap presents. Amapiano upstairs, alté downstairs, suya in the yard.',
    dressCode: DRESS.free,
    lineup: [PEOPLE.temi, PEOPLE.ade],
    hasTables: false,
    tickets: [{ id: 'regular', name: 'Entry', price: 18000, perks: 'General entry', left: 150 }],
  },
  {
    id: 'the-gold-gala',
    title: 'The Gold Gala',
    category: 'owambe',
    date: '2027-01-01T19:00+01:00',
    venue: 'Harbour Hall',
    area: 'Victoria Island',
    image: img('gold-gala'),
    tagline: 'Start the year in gold.',
    description:
      'The last owambe of the season. A seated dinner, a fashion parade of the year’s best gele, and a band that plays until the hall manager begs.',
    dressCode: DRESS.white,
    lineup: [PEOPLE.kunle, PEOPLE.tobi],
    hasTables: true,
    tickets: [{ id: 'regular', name: 'Regular', price: 45000, perks: 'Entry and dinner', left: 30 }],
  },
]

export const LOOKS = [
  { image: img('gele-ball'), name: 'Red gele, coral beads', note: 'The Gele Ball' },
  { image: img('look-agbada-olive'), name: 'Olive agbada & beads', note: 'The Gele Ball' },
  { image: img('look-white-agbada'), name: 'White agbada, striped fila', note: 'Rooftop Owambe' },
  { image: img('look-sequin'), name: 'Bronze sequin kaftan', note: 'Confetti' },
  { image: img('gold-gala'), name: 'Cream aso-oke, feather fan', note: 'The Gold Gala' },
  { image: img('artist-tobi'), name: 'Fila & white kaftan', note: 'Asoebi Sunday Brunch' },
]
