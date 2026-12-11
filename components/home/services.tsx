import { Bike, Home, Store } from 'lucide-react'
import Image from 'next/image'
import { CtaLink, PhotoPlaceholder, SectionHeading } from '@/components/brand'
import { photos, work } from '@/lib/site'

const services: { title: string; body: string; img?: string; alt?: string; pos?: string }[] = [
  { title: 'Sneaker Cleaning', img: work.canvasLowTop.after, alt: 'Clean black canvas low-tops', body: 'Deep clean for uppers, midsoles, outsoles and laces. Done by hand, material by material.' },
  { title: 'Restoration', img: photos.suedeLowTop.src, alt: 'Suede low-tops: restored pair above, before below', body: 'Whitening, touch-ups and revival work for pairs that look past saving.' },
  { title: 'Boots & Leather', img: photos.boots.src, alt: 'Clean nubuck work boots', body: 'Careful cleaning and conditioning for boots, formal shoes and leather pieces.' },
  { title: 'Caps & Clothing', img: photos.cap.src, alt: 'Clean corduroy trucker cap', pos: 'object-bottom', body: 'Caps, jackets and streetwear pieces cleaned with the same attention as the kicks.' },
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
            {s.img ? (
              <div className="relative aspect-square overflow-hidden rounded-xl border border-border">
                <Image src={s.img} alt={s.alt ?? s.title} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className={`object-cover ${s.pos ?? ''}`} />
              </div>
            ) : (
              <PhotoPlaceholder label={s.title} className="aspect-square" />
            )}
            <h3 className="font-display text-2xl uppercase">{s.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </li>
        ))}
      </ul>

      <div className="mt-12 grid gap-6 rounded-2xl border-2 border-foreground bg-ink p-6 text-ink-foreground md:p-10 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-3 lg:col-span-5">
          <h3 className="font-display text-4xl uppercase leading-none text-primary md:text-5xl">Your way</h3>
          <p className="text-sm leading-relaxed text-ink-foreground/75">
            Drop off, get picked up, or let us come to you. Choose when you request a clean.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
          {[
            { icon: Store, title: 'Drop-off', body: 'Bring it to our drop-off zone.' },
            { icon: Bike, title: 'Biker pickup', body: 'We collect and return to your door.' },
            { icon: Home, title: 'Home visit', body: 'Concierge: we clean at your home.' },
          ].map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-2 rounded-xl border border-ink-foreground/20 p-4">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <span className="font-display text-2xl uppercase">{title}</span>
              <span className="text-sm text-ink-foreground/70">{body}</span>
            </li>
          ))}
        </ul>
        <CtaLink href="/request" className="justify-self-start lg:col-span-12">
          Request a Clean
        </CtaLink>
      </div>
    </section>
  )
}
