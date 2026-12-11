import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero, SectionHeading, Sticker } from '@/components/brand'
import { Marquee } from '@/components/marquee'
import { ClosingCta } from '@/components/closing-cta'

export const metadata: Metadata = {
  title: 'Who We Are',
  description:
    'Smart Zhet was founded in 2018 by Tonderai Leonard Adam, known as O.G Scabo, a sneakerhead from Glen Norah who turned his cleaning craft into a business.',
}

const values = [
  { title: 'Craft', body: 'Hand-cleaned, material by material. No shortcuts on the pairs you love.' },
  { title: 'Honesty', body: 'We tell you what is realistic before we start, including what may not come out.' },
  { title: 'Culture', body: 'Built by a sneakerhead, for the people who live in their kicks.' },
  { title: 'Community', body: 'Rooted in Glen Norah and proud to grow sneaker culture in Zimbabwe.' },
]

export default function WhoWeArePage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title={
          <>
            From sneakerhead
            <br />
            to <span className="bg-primary px-2">renovator</span>
          </>
        }
      />

      <section aria-labelledby="story-heading" className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border-2 border-foreground">
            <Image
              src="/founder.jpg"
              alt="Tonderai 'Scabo' Adam, founder of Smart Zhet"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
          <Sticker tone="ink" className="absolute -bottom-3 left-4 rotate-[-3deg]">
            Founder
          </Sticker>
        </div>
        <div className="flex flex-col gap-6 lg:col-span-7 lg:pt-8">
          <p className="font-script text-3xl md:text-4xl">Meet Scabo.</p>
          <h2 id="story-heading" className="font-display text-5xl uppercase leading-[0.9] md:text-6xl">
            Tonderai Leonard Adam
          </h2>
          <div className="flex max-w-xl flex-col gap-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              Before Smart Zhet was a business, it was a habit. Tonderai Leonard Adam, known to most as{' '}
              <strong className="font-semibold text-foreground">O.G Scabo</strong>, learned sneaker care young. Growing up,
              you kept the one pair you had clean, because the next pair might only come on Christmas day.
            </p>
            <p>
              With his friend Ndabenkulu Khumalo he worked out a dry-wash technique to stay fresh on the streets, and over
              the years they kept refining their methods. In 2018 he turned that craft into Smart Zhet Sneaker Laundry,
              starting from a workshop in{' '}
              <strong className="font-semibold text-foreground">Glen Norah</strong>, with friends and family as the first
              customers.
            </p>
            <p>
              The idea was simple: shoes deserve better than a one-size-fits-all scrub with harsh detergents and abrasive
              tools. Every pair is cleaned for its material, from canvas and leather to suede, nubuck, mesh and Flyknit, and
              dried by air, never in direct sunlight, which yellows and shrinks materials.
            </p>
            <p>
              Today Smart Zhet has cleaned more than 20,000 pieces of footwear and is known as Zimbabwe&apos;s leading
              sneaker laundry and shoe care service. The mission has not changed: save your sole today.
            </p>
          </div>
        </div>
      </section>

      <Marquee />

      <section aria-labelledby="values-heading" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <SectionHeading eyebrow="What we stand for" title={<span id="values-heading">Our values</span>} />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border-2 border-foreground bg-foreground sm:grid-cols-2">
          {values.map((v) => (
            <li key={v.title} className="flex flex-col gap-3 bg-background p-6 transition-colors hover:bg-primary md:p-10">
              <h3 className="font-display text-4xl uppercase">{v.title}</h3>
              <p className="max-w-sm leading-relaxed">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <ClosingCta />
    </>
  )
}
