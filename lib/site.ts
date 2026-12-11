export const site = {
  name: 'Smart Zhet Sneaker Laundry',
  shortName: 'Smart Zhet',
  tagline: 'Saving Soles',
  line: 'Premium Sneaker Care',
  claim: "Zimbabwe's Leading Sneaker Laundry & Shoe Care Service.",
  stat: '20,000+',
  statLabel: 'footwear cleaned',
  phoneDisplay: '+263 71 956 0356',
  whatsappNumber: '263719560356',
  email: 'smartzhet@gmail.com',
  instagramHandle: '@smartzhet_sneaker_laundry',
  instagramUrl: 'https://www.instagram.com/smartzhet_sneaker_laundry/',
  location: 'Harare, Zimbabwe',
  url: 'https://smartzhet.co.zw',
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

export const materials = ['Canvas', 'Leather', 'Suede', 'Nubuck', 'Mesh', 'Flyknit', 'And more']
