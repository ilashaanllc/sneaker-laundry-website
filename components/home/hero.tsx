import Image from 'next/image'
import { CtaLink, Sticker } from '@/components/brand'
import { photos, site } from '@/lib/site'

export function HomeHero() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 pb-14 md:px-6 md:pt-16 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-20">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <Sticker>{site.line}</Sticker>
            <Sticker tone="paper">Harare, ZW</Sticker>
          </div>

          <h1 className="relative font-display uppercase leading-[0.85] animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="block text-7xl sm:text-8xl md:text-9xl">Smart Zhet</span>
            <span className="block text-5xl text-muted-foreground sm:text-6xl md:text-7xl">Sneaker Laundry</span>
            <span className="mt-2 block -rotate-3 font-script text-5xl normal-case text-foreground sm:text-6xl md:text-7xl">
              <span className="bg-primary px-3 leading-tight">{site.tagline}</span>
            </span>
          </h1>

          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground animate-in fade-in duration-1000">
            {site.claim} Snap your pair, send it on WhatsApp and get a quote.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row animate-in fade-in duration-1000">
            <CtaLink href="/request">Request a Clean</CtaLink>
            <CtaLink href="/our-work" variant="outline">
              See Our Work
            </CtaLink>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border-2 border-foreground">
            <Image src={photos.runner.src} alt="Freshly cleaned runner sneaker" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 -left-2 flex rotate-[-4deg] flex-col rounded-2xl border-2 border-foreground bg-ink px-5 py-4 text-ink-foreground shadow-[6px_6px_0_0_var(--primary)] sm:-left-6">
            <span className="font-display text-5xl leading-none text-primary md:text-6xl">{site.stat}</span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">{site.statLabel}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
