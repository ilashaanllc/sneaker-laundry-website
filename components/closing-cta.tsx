import { CtaLink } from '@/components/brand'

export function ClosingCta() {
  return (
    <section className="border-t-2 border-foreground bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-20 md:flex-row md:items-end md:justify-between md:px-6">
        <h2 className="text-balance font-display text-6xl uppercase leading-[0.85] md:text-8xl">
          Snap it. Send it.
          <br />
          Get a quote.
        </h2>
        <CtaLink href="/request" variant="ink" className="self-start md:self-auto">
          Request a Clean
        </CtaLink>
      </div>
    </section>
  )
}
