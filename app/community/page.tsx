import type { Metadata } from 'next'
import { Instagram } from '@/components/instagram-icon'
import { CtaLink, PageHero, PhotoPlaceholder, SectionHeading } from '@/components/brand'
import { PressCards } from '@/components/press-cards'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'In the Community',
  description: 'Events, community work and press coverage of Smart Zhet Sneaker Laundry and Harare sneaker culture.',
}

const placeholders = [
  { label: 'Event photo', title: 'Event name [TO ADD]', body: 'Add the event details, location and date once confirmed.' },
  { label: 'Event photo', title: 'Event name [TO ADD]', body: 'Add the event details, location and date once confirmed.' },
  { label: 'Community photo', title: 'Community project [TO ADD]', body: 'Describe the community work and who it supported.' },
]

export default function CommunityPage() {
  return (
    <>
      <PageHero
        eyebrow="In the Community"
        title={
          <>
            Built in the
            <br />
            culture
          </>
        }
        intro="Smart Zhet grew out of Harare's sneaker scene. Here is where we show up, give back and get talked about."
      />

      <section aria-labelledby="events-heading" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <SectionHeading eyebrow="Events & community work" title={<span id="events-heading">Where we show up</span>} />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {placeholders.map((p, i) => (
            <li key={i} className="flex flex-col gap-4">
              <PhotoPlaceholder label={p.label} className="aspect-[4/3]" />
              <h3 className="font-display text-2xl uppercase">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <CtaLink href={site.instagramUrl} external variant="outline">
            <Instagram className="size-4" aria-hidden="true" /> Latest on Instagram
          </CtaLink>
        </div>
      </section>

      <section aria-labelledby="press-cards-heading" className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
          <SectionHeading eyebrow="Press" title={<span id="press-cards-heading">In the news</span>} className="mb-12" />
          <PressCards />
        </div>
      </section>
    </>
  )
}
