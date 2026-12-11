import type { Metadata } from 'next'
import { Sticker } from '@/components/brand'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Draft terms of service for Smart Zhet Sneaker Laundry.',
  robots: { index: false },
}

const sections: { id: string; title: string; points: string[] }[] = [
  {
    id: 'quotes',
    title: 'Quotes',
    points: [
      'Quotes are based on the photos and details you send and are given on WhatsApp.',
      'The final price may change after we inspect the item in person [TO CONFIRM].',
      'Quotes are valid for [TO CONFIRM] days.',
      'Prices may change depending on the level of service required.',
    ],
  },
  {
    id: 'payment',
    title: 'Payment',
    points: [
      'Accepted payment methods: [TO CONFIRM].',
      'Full payment is required before the service.',
      'Prices are quoted in US dollars (USD).',
    ],
  },
  {
    id: 'turnaround',
    title: 'Turnaround',
    points: [
      'Standard turnaround time is 2 to 3 days. Next-day (+$5) and same-day (+$10) service is available.',
      'Repair services take 4 to 5 days, depending on the extent of the repair.',
      'Restorations and difficult items may take longer. We will let you know the expected time with your quote.',
    ],
  },
  {
    id: 'pickup',
    title: 'Drop-off, biker pickup & home visits',
    points: [
      'Drop-off: we send you the drop-off location on WhatsApp when you request a clean.',
      'Biker pickup and return is available in [TO CONFIRM: areas]. Pickup fees: [TO CONFIRM].',
      'Home visits (concierge cleaning at your home) are available in [TO CONFIRM: areas]. The concierge service is $150 for 10 pairs.',
      'Someone must be available at the address at the agreed time [TO CONFIRM].',
    ],
  },
  {
    id: 'pre-existing',
    title: 'Pre-existing damage',
    points: [
      'We inspect and may photograph items on arrival to record their condition.',
      'We are not responsible for pre-existing wear, tears, sole separation, discolouration or weak materials [TO CONFIRM].',
    ],
  },
  {
    id: 'risks',
    title: 'Risks of cleaning & restoration',
    points: [
      'Some stains, yellowing or damage may not be fully removable. We will be honest about expected results.',
      'Older, worn or delicate materials (e.g. suede, nubuck, glued soles) carry a higher risk during cleaning or restoration.',
      'By approving the work, you accept these risks [TO CONFIRM].',
    ],
  },
  {
    id: 'liability',
    title: 'Loss or damage liability',
    points: [
      'If an item is lost or damaged due to our negligence, our liability is limited to [TO CONFIRM].',
      'Claims must be raised within [TO CONFIRM] of collection or delivery.',
    ],
  },
  {
    id: 'uncollected',
    title: 'Uncollected items',
    points: [
      'Items not collected within [TO CONFIRM] days of completion may incur a storage fee of [TO CONFIRM].',
      'Items not collected after [TO CONFIRM] may be [TO CONFIRM: donated / disposed of], after reasonable attempts to contact you.',
    ],
  },
  {
    id: 'photos',
    title: 'Photo use',
    points: [
      'We may take before and after photos of your item.',
      'We will only share photos of your item on our website or social media with your permission.',
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy',
    points: [
      'We use your name, phone number and address only to quote, process and deliver your order.',
      'We do not sell your personal information. Data is kept for [TO CONFIRM].',
    ],
  },
]

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 pb-20 md:px-6 md:pt-20">
      <div className="flex flex-col gap-5 border-b border-border pb-10">
        <Sticker tone="ink" className="self-start">Draft</Sticker>
        <h1 className="font-display text-6xl uppercase leading-[0.85] md:text-8xl">Terms of Service</h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          This is a draft. Items marked <mark className="rounded bg-primary px-1 font-semibold text-primary-foreground">[TO CONFIRM]</mark>{' '}
          still need to be set by Smart Zhet. Last updated: [TO CONFIRM].
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <nav aria-label="Terms sections" className="lg:col-span-4">
          <ul className="flex flex-wrap gap-2 lg:sticky lg:top-28 lg:flex-col lg:gap-0">
            {[...sections, { id: 'contact', title: 'Contact' }].map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-sm hover:border-foreground lg:rounded-none lg:border-0 lg:px-0 lg:hover:text-muted-foreground">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-10 lg:col-span-8">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28">
              <h2 id={`${s.id}-h`} className="font-display text-3xl uppercase">
                {i + 1}. {s.title}
              </h2>
              <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 leading-relaxed text-muted-foreground marker:text-foreground">
                {s.points.map((p) => (
                  <li key={p}>{highlight(p)}</li>
                ))}
              </ul>
            </section>
          ))}
          <section id="contact" aria-labelledby="contact-h" className="scroll-mt-28">
            <h2 id="contact-h" className="font-display text-3xl uppercase">
              {sections.length + 1}. Contact
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Questions about these terms? WhatsApp {site.phoneDisplay} or email{' '}
              <a href={`mailto:${site.email}`} className="font-medium text-foreground underline underline-offset-4">
                {site.email}
              </a>
              . {site.name}, {site.location}.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

function highlight(text: string) {
  return text.split(/(\[TO CONFIRM[^\]]*\])/g).map((part, i) =>
    part.startsWith('[TO CONFIRM') ? (
      <mark key={i} className="rounded bg-primary px-1 font-semibold text-primary-foreground">
        {part}
      </mark>
    ) : (
      part
    ),
  )
}
