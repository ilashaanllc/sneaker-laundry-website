import { ArrowUpRight } from 'lucide-react'
import { press } from '@/lib/site'

export function PressStrip() {
  return (
    <section aria-labelledby="press-heading" className="border-y border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:gap-10 md:px-6">
        <h2 id="press-heading" className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          As featured in
        </h2>
        <ul className="flex flex-col gap-2 md:flex-row md:gap-8">
          {press.map((p) => (
            <li key={p.href}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-2 font-display text-3xl uppercase hover:text-muted-foreground"
              >
                {p.outlet}
                <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function PressCards() {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {press.map((p) => (
        <li key={p.href}>
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col justify-between gap-10 rounded-xl border-2 border-foreground bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_0_var(--foreground)] md:p-8"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{p.outlet}</span>
            <span className="text-balance font-display text-3xl uppercase leading-none md:text-4xl">{p.title}</span>
            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
              Read the article
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              <span className="sr-only">on {p.outlet} (opens in a new tab)</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
