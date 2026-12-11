import type { Metadata } from 'next'
import { MessageCircle } from 'lucide-react'
import { PageHero, PhotoPlaceholder, Sticker } from '@/components/brand'
import { whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Products',
  description: 'Smart Zhet sneaker care products are coming soon: cleaner, protector spray, brush kit and deodoriser.',
}

const products = [
  { name: 'Cleaner', body: 'The everyday solution behind the clean.' },
  { name: 'Protector Spray', body: 'Keep fresh pairs fresher, longer.' },
  { name: 'Brush Kit', body: 'The right bristle for every material.' },
  { name: 'Deodoriser', body: 'Fresh on the inside too.' },
]

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Coming Soon"
        title={
          <>
            Smart Zhet
            <br />
            <span className="bg-primary px-2">at home</span>
          </>
        }
        intro="Our own sneaker care range is on the way. Get notified on WhatsApp when it drops."
      />

      <section aria-label="Upcoming products" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <li
              key={p.name}
              className="group flex flex-col gap-4 rounded-xl border-2 border-foreground bg-card p-4 transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_0_var(--foreground)]"
            >
              <div className="relative">
                <PhotoPlaceholder label={`${p.name} product shot`} tone="dark" className="aspect-[3/4]" />
                <Sticker className="absolute top-3 left-3 rotate-[-4deg]">Coming soon</Sticker>
              </div>
              <h2 className="font-display text-3xl uppercase">{p.name}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              <a
                href={whatsappLink(`Hi Smart Zhet! Please notify me when the ${p.name} is available.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Notify me on WhatsApp
                <span className="sr-only">about the {p.name} (opens WhatsApp)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
