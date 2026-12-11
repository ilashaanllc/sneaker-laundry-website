import type { Metadata } from 'next'
import Link from 'next/link'
import { Home, Info } from 'lucide-react'
import { CtaLink, PageHero, SectionHeading, Sticker } from '@/components/brand'
import { concierge, extras, luxury, packages, priceNotes, turnaround, type PriceItem } from '@/lib/prices'

export const metadata: Metadata = {
  title: 'Prices',
  description:
    'Smart Zhet sneaker cleaning prices in Harare: Classic Wash $7.50, Smartzhet Premium $10, Suede Treatment $20, plus repairs, extras and home visits.',
}

export default function PricesPage() {
  return (
    <>
      <PageHero
        eyebrow="Price List"
        title={
          <>
            Clean kicks,
            <br />
            <span className="bg-primary px-2">clear prices</span>
          </>
        }
        intro="All prices in US dollars. Send us photos on WhatsApp and we confirm the final quote for your pair."
      />

      <section aria-labelledby="packages-heading" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <SectionHeading eyebrow="Cleaning" title={<span id="packages-heading">Packages</span>} />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {packages.map((p) => (
            <li
              key={p.name}
              className={
                p.popular
                  ? 'relative flex flex-col gap-4 rounded-2xl border-2 border-foreground bg-primary p-6 text-primary-foreground shadow-[8px_8px_0_0_var(--foreground)]'
                  : 'flex flex-col gap-4 rounded-2xl border-2 border-foreground bg-card p-6'
              }
            >
              {p.popular && (
                <Sticker tone="ink" className="absolute -top-3 right-4 rotate-[3deg]">
                  Most popular
                </Sticker>
              )}
              <span className="font-display text-6xl leading-none">{p.price}</span>
              <h3 className="font-display text-3xl uppercase">{p.name}</h3>
              <p className="text-sm leading-relaxed opacity-80">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Extras, turnaround and more" className="border-y-2 border-foreground bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-2">
          <PriceTable title="Extras & repairs" items={extras} />
          <div className="flex flex-col gap-12">
            <PriceTable title="Turnaround" items={turnaround} />
            <PriceTable title="Luxury goods" items={[luxury]} />
          </div>
        </div>
      </section>

      <section aria-labelledby="concierge-heading" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <div className="grid gap-8 rounded-2xl border-2 border-foreground bg-card p-6 md:p-10 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-4 lg:col-span-8">
            <Sticker className="self-start">
              <Home className="size-3.5" aria-hidden="true" /> Home visit
            </Sticker>
            <h2 id="concierge-heading" className="font-display text-5xl uppercase leading-[0.9] md:text-6xl">
              {concierge.name}
            </h2>
            <p className="max-w-xl leading-relaxed text-muted-foreground">{concierge.body}</p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <span className="font-display text-7xl leading-none">
              {concierge.price}
              <span className="text-2xl text-muted-foreground"> / 10 pairs</span>
            </span>
            <CtaLink href="/request">Book a home visit</CtaLink>
          </div>
        </div>

        <ul className="mt-10 flex flex-col gap-3">
          {priceNotes.map((n) => (
            <li key={n} className="flex gap-3 text-sm text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {n}
            </li>
          ))}
          <li className="flex gap-3 text-sm text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              Looking for cleaning products? See our{' '}
              <Link href="/products" className="font-medium text-foreground underline underline-offset-4">
                products
              </Link>
              .
            </span>
          </li>
        </ul>
      </section>
    </>
  )
}

function PriceTable({ title, items }: { title: string; items: PriceItem[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-display text-4xl uppercase text-primary">{title}</h2>
      <dl className="flex flex-col">
        {items.map((i) => (
          <div key={i.name} className="flex items-baseline justify-between gap-4 border-b border-ink-foreground/15 py-3">
            <dt className="flex flex-col">
              <span className="font-semibold">{i.name}</span>
              {i.body && <span className="text-sm text-ink-foreground/65">{i.body}</span>}
            </dt>
            <dd className="shrink-0 font-display text-2xl">{i.price}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
