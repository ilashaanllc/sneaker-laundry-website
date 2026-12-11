import type { Metadata } from 'next'
import { MessageCircle } from 'lucide-react'
import { PageHero, PhotoPlaceholder, Sticker } from '@/components/brand'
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
        intro="Sneaker care for your own shelf. Order on WhatsApp."
      />

      <section aria-label="Products" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <li
              key={p.name + (p.body ?? '')}
              className="group flex flex-col gap-4 rounded-xl border-2 border-foreground bg-card p-4 transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_0_var(--foreground)]"
            >
              <div className="relative">
                <PhotoPlaceholder label={`${p.name} product shot`} tone="dark" className="aspect-[3/4]" />
                <Sticker className="absolute top-3 left-3 rotate-[-4deg] text-base">{p.price}</Sticker>
              </div>
              <h2 className="font-display text-3xl uppercase">{p.name}</h2>
              {p.body && <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>}
              <a
                href={whatsappLink(`Hi Smart Zhet! I would like to order: ${p.name}${p.body ? ` (${p.body})` : ''}, ${p.price}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Order on WhatsApp
                <span className="sr-only">{p.name} (opens WhatsApp)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
