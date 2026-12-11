import type { Metadata } from 'next'
import { Instagram } from '@/components/instagram-icon'
import { CtaLink, PageHero, SectionHeading } from '@/components/brand'
import { PressCards } from '@/components/press-cards'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'In the Community',
  description: 'Press coverage of Smart Zhet Sneaker Laundry and Harare sneaker culture, plus where to follow us on Instagram.',
}

export default function CommunityPage() {
  return (
    <>
      <PageHero
        eyebrow="In the Community"
        title={
          <>
            Built in the
            <br />
            <span className="bg-primary px-2">culture</span>
          </>
        }
        intro="Smart Zhet grew out of Harare's sneaker scene. Read what's been written about us and follow along on Instagram."
      />

      <section aria-labelledby="press-cards-heading" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <SectionHeading eyebrow="Press" title={<span id="press-cards-heading">In the news</span>} className="mb-12" />
        <PressCards />
      </section>

      <section aria-labelledby="instagram-heading" className="bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 md:flex-row md:items-end md:justify-between md:px-6 md:py-24">
          <div className="flex flex-col gap-5">
            <Instagram className="size-10 text-primary" aria-hidden="true" />
            <h2 id="instagram-heading" className="font-display text-5xl uppercase leading-[0.9] md:text-7xl">
              Fresh pairs,
              <br />
              every day
            </h2>
            <p className="max-w-md leading-relaxed text-ink-foreground/75">
              Before and afters, restorations and what&apos;s happening in the scene. Follow{' '}
              <span className="font-semibold text-ink-foreground">{site.instagramHandle}</span>.
            </p>
          </div>
          <CtaLink href={site.instagramUrl} external className="self-start md:self-auto">
            Follow on Instagram
          </CtaLink>
        </div>
      </section>
    </>
  )
}
