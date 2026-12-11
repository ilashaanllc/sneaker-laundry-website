import type { Metadata } from 'next'
import { Play } from 'lucide-react'
import { Instagram } from '@/components/instagram-icon'
import { CtaLink, PageHero, PhotoPlaceholder, SectionHeading, Sticker } from '@/components/brand'
import { WorkGallery } from '@/components/work-gallery'
import { BeforeAfterSlider } from '@/components/before-after-slider'
import { Marquee } from '@/components/marquee'
import { ClosingCta } from '@/components/closing-cta'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Our Work',
  description: 'Before and after sneaker cleaning and restoration work by Smart Zhet Sneaker Laundry in Harare.',
}

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title={
          <>
            Another sole
            <br />
            saved.
          </>
        }
        intro="Sneakers, boots, caps and clothing. Filter the gallery, drag the sliders and see the work up close."
      />

      <section aria-labelledby="gallery-heading" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <h2 id="gallery-heading" className="sr-only">
          Gallery
        </h2>
        <WorkGallery />
      </section>

      <section aria-labelledby="sliders-heading" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
          <SectionHeading eyebrow="Before / After" title={<span id="sliders-heading">The transformation</span>} />
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <BeforeAfterSlider label="Canvas sneaker, deep clean" />
            <BeforeAfterSlider label="Leather boot, clean & condition" />
            <BeforeAfterSlider label="Mesh runner, full clean" />
          </div>
        </div>
      </section>

      <section aria-labelledby="impossible-heading" className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <Sticker className="self-start">Feature</Sticker>
            <h2 id="impossible-heading" className="text-balance font-display text-6xl uppercase leading-[0.85] md:text-8xl">
              The so-called <span className="text-primary">impossible</span>
            </h2>
            <p className="max-w-md text-pretty leading-relaxed text-ink-foreground/75">
              The pairs other people gave up on. Heavy stains, yellowed soles, tired suede. Send us your toughest
              restoration and we will tell you honestly what is possible before we start.
            </p>
            <CtaLink href="/request" className="self-start">
              Send us your toughest pair
            </CtaLink>
          </div>
          <BeforeAfterSlider label="Tough restoration case" className="[&_figcaption]:text-ink-foreground" />
        </div>
      </section>

      <Marquee />

      <section aria-labelledby="reels-heading" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Reels" title={<span id="reels-heading">Watch the process</span>} />
          <CtaLink href={site.instagramUrl} external variant="outline" className="self-start md:self-auto">
            <Instagram className="size-4" aria-hidden="true" /> Follow on Instagram
          </CtaLink>
        </div>
        <ul className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-4 md:overflow-visible">
          {['Reel: clean timelapse', 'Reel: sole whitening', 'Reel: suede revival', 'Reel: drop-off day'].map((label) => (
            <li key={label} className="relative w-[70%] shrink-0 snap-start md:w-auto">
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="group block">
                <PhotoPlaceholder label={label} tone="dark" className="aspect-[9/16]" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-110">
                    <Play className="size-6" aria-hidden="true" />
                  </span>
                </span>
                <span className="sr-only">Watch on Instagram (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <ClosingCta />
    </>
  )
}
