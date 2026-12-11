import { PhotoPlaceholder, SectionHeading } from '@/components/brand'

const services = [
  { title: 'Sneaker Cleaning', body: 'Deep clean for uppers, midsoles, outsoles and laces. Done by hand, material by material.' },
  { title: 'Restoration', body: 'Whitening, touch-ups and revival work for pairs that look past saving.' },
  { title: 'Boots & Leather', body: 'Careful cleaning and conditioning for boots, formal shoes and leather pieces.' },
  { title: 'Caps & Clothing', body: 'Caps, jackets and streetwear pieces cleaned with the same attention as the kicks.' },
]

export function Services() {
  return (
    <section aria-labelledby="services-heading" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
      <SectionHeading
        eyebrow="What we do"
        title={<span id="services-heading">Care for every pair</span>}
        intro="Every item gets inspected, quoted and cleaned by hand. Final scope and pricing are confirmed with you on WhatsApp."
      />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <li
            key={s.title}
            className="group flex flex-col gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-1 hover:border-foreground"
          >
            <PhotoPlaceholder label={s.title} className="aspect-square" />
            <h3 className="font-display text-2xl uppercase">{s.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
