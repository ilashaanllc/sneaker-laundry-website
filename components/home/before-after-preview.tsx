import { BeforeAfterSlider } from '@/components/before-after-slider'
import { CtaLink, SectionHeading } from '@/components/brand'
import { featuredWork } from '@/lib/site'

export function BeforeAfterPreview() {
  return (
    <section aria-labelledby="ba-heading" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Before / After"
          title={<span id="ba-heading">Drag to see the difference</span>}
        />
        <CtaLink href="/our-work" variant="outline" className="self-start md:self-auto">
          Full gallery
        </CtaLink>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <BeforeAfterSlider {...featuredWork} />
        <BeforeAfterSlider label="Suede pair, restoration" />
      </div>
    </section>
  )
}
