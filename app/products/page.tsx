import type { Metadata } from 'next'
import { MessageCircle } from 'lucide-react'
import { PageHero } from '@/components/brand'
import { products } from '@/lib/prices'
import { whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Products',
  description: 'Smart Zhet sneaker care products: sole whitening cream, suede cleaner, suede renovator spray, suede dry kit, foot deodoriser and laces.',
}

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Shop"
        title={
          <>
            Smart Zhet
            <br />
            <span className="bg-primary px-2">at home</span>
          </>
        }
        intro="Sneaker care for your own shelf. All prices in US dollars. Order on WhatsApp."
      />

      <section aria-label="Products" className="mx-auto max-w-4xl px-4 py-16 md:px-6 md:py-24">
        <ul className="overflow-hidden rounded-2xl border-2 border-foreground bg-card">
          {products.map((p) => (
            <li
              key={p.name + (p.body ?? '')}
              className="flex flex-col gap-4 border-b-2 border-foreground p-5 last:border-b-0 sm:flex-row sm:items-center sm:gap-6 md:px-8"
            >
              <div className="flex flex-1 flex-col gap-1">
                <h2 className="font-display text-2xl uppercase leading-none md:text-3xl">{p.name}</h2>
                {p.body && <p className="text-sm text-muted-foreground">{p.body}</p>}
              </div>
              <div className="flex items-center justify-between gap-6 sm:justify-end">
                <span className="font-display text-3xl leading-none md:text-4xl">{p.price}</span>
                <a
                  href={whatsappLink(`Hi Smart Zhet! I would like to order: ${p.name}${p.body ? ` (${p.body})` : ''}, ${p.price}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-foreground bg-primary px-4 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Order
                  <span className="sr-only">
                    {p.name}
                    {p.body ? ` ${p.body}` : ''} on WhatsApp (opens WhatsApp)
                  </span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
