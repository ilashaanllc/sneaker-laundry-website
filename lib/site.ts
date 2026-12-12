export const site = {
  name: 'Smart Zhet Sneaker Laundry',
  shortName: 'Smart Zhet',
  tagline: 'Save Your Sole Today',
  line: 'Premium Sneaker Care',
  claim: "Zimbabwe's Leading Sneaker Laundry & Shoe Care Service.",
  stat: '20,000+',
  statLabel: 'footwear cleaned',
  phoneDisplay: '+263 71 956 0356',
  whatsappNumber: '263719560356',
  // Switch to 'adamtonderai@smartzhet.com' once the smartzhet.com mailbox is live.
  email: 'smartzhet@gmail.com',
  instagramHandle: '@smartzhet_sneaker_laundry',
  instagramUrl: 'https://www.instagram.com/smartzhet_sneaker_laundry/',
  location: 'Harare CBD, Zimbabwe',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Smart+Zhet+Sneaker+Laundry+Harare',
  url: 'https://smartzhet.com',
}

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/our-work', label: 'Our Work' },
  { href: '/who-we-are', label: 'Who We Are' },
  { href: '/community', label: 'Community' },
  { href: '/prices', label: 'Prices' },
  { href: '/products', label: 'Products' },
]

export const press = [
  {
    outlet: 'The Herald',
    title: 'Smart Zhet: From sneakerhead to renovator',
    href: 'https://www.heraldonline.co.zw/smart-zhet-from-sneakerhead-to-renovator/',
  },
  {
    outlet: '263Culture',
    title: 'Smart Zhet…exploring the local sneaker culture',
    href: 'https://263culture.co.zw/smart-zhetexploring-the-local-sneaker-culture/',
  },
]

export const work = {
  suedeNylon: {
    label: 'Nylon & suede pair, deep clean',
    before: '/work/suede-nylon-before.webp',
    after: '/work/suede-nylon-after.webp',
  },
  whiteLeather: {
    label: 'White leather high-tops, full clean',
    before: '/work/white-leather-before.webp',
    after: '/work/white-leather-after.webp',
  },
  canvasLowTop: {
    label: 'Canvas low-tops, full revival',
    before: '/work/canvas-lowtop-before.webp',
    after: '/work/canvas-lowtop-after.webp',
  },
  leatherLowTop: {
    label: 'White leather sneaker, stain removal & full clean',
    before: '/work/leather-lowtop-before.webp',
    after: '/work/leather-lowtop-after.webp',
  },
}

export const photos = {
  cap: { src: '/work/corduroy-cap-after.webp', label: 'Corduroy trucker cap, clean' },
  whiteCap: { src: '/work/white-cap-after.webp', label: 'White twill cap' },
  boots: { src: '/work/nubuck-boots-after.webp', label: 'Nubuck work boots, clean' },
  monkShoes: { src: '/work/leather-monk-shoes-after.webp', label: 'Leather monk-strap shoes, clean & condition' },
  runner: { src: '/work/runner-after.webp', label: 'Mesh & leather runner, clean' },
  suedeLowTop: { src: '/work/suede-lowtop-before-after.webp', label: 'Suede low-tops, restored (top) vs before (bottom)' },
}

// Instagram reels shown on Our Work (IDs from the reel URLs).
export const reels = ['DH3F60voQde', 'DFzokQkIHZr', 'DG2bm_ZIzXh', 'C0Q6mbDoYa7']

export const materials = ['Canvas', 'Leather', 'Suede', 'Nubuck', 'Mesh', 'Flyknit', 'And more']
