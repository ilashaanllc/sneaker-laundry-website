// Source: Smart Zhet price list (all prices in USD).

export type PriceItem = { name: string; price: string; body?: string; popular?: boolean }

export const packages: PriceItem[] = [
  {
    name: 'Classic Wash',
    price: '$7.50',
    body: 'Basic clean of the upper and midsole, laces and a basic undersole clean.',
  },
  {
    name: 'Smartzhet Premium',
    price: '$10',
    body: 'Our most popular package. Meticulous attention to detail: deep clean of upper, midsole, undersole, laces, insole and lining, plus deodoriser.',
    popular: true,
  },
  {
    name: 'Suede Treatment',
    price: '$20',
    body: 'Specialist cleaning and care for suede.',
  },
]

export const extras: PriceItem[] = [
  { name: 'Leather treatment', price: '$10' },
  { name: 'Canvas repaint', price: '$10' },
  { name: 'Cap clean', price: '$5' },
  { name: 'Sole whitening treatment', price: '$5' },
  { name: 'Re-glue', price: '$10' },
  { name: 'Midsole repaint', price: '$10' },
  { name: 'Re-sew', price: '$8' },
]

export const concierge: PriceItem = {
  name: 'Concierge (house visit)',
  price: '$150',
  body: 'We come to your home and clean 10 pairs on site.',
}

export const turnaround: PriceItem[] = [
  { name: 'Standard', price: 'Included', body: '2 to 3 days' },
  { name: 'Next day', price: '+$5' },
  { name: 'Same day', price: '+$10' },
]

export const luxury: PriceItem = {
  name: 'Luggage, handbags & duffle bags',
  price: 'From $100',
}

export const products: PriceItem[] = [
  { name: 'Sole Whitening Cream', price: '$10', body: '100 ml' },
  { name: 'Foot Deodoriser', price: '$10' },
  { name: 'Suede Cleaner', price: '$5', body: '100 ml' },
  { name: 'Suede Cleaner', price: '$5', body: '200 ml' },
  { name: 'Suede Renovator Spray', price: '$10' },
  { name: 'Suede Dry Kit', price: '$10', body: 'Suede rubber, wire brush and microfibre towel' },
  { name: 'Laces', price: '$5' },
]

export const priceNotes = [
  'Full payment is required before the service.',
  'Prices may change depending on the level of service required.',
  'Turnaround for repair services is 4 to 5 days, depending on the extent of the repair.',
]
