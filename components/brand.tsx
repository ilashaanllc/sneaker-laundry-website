import Link from 'next/link'
import { ArrowRight, Camera } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Sticker({
  children,
  tone = 'yellow',
  className,
}: {
  children: React.ReactNode
  tone?: 'yellow' | 'ink' | 'paper'
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border-2 border-foreground px-3 py-1 text-xs font-bold uppercase tracking-wider',
        tone === 'yellow' && 'bg-primary text-primary-foreground',
        tone === 'ink' && 'bg-ink text-ink-foreground',
        tone === 'paper' && 'bg-card text-card-foreground',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function PhotoPlaceholder({
  label,
  className,
  tone = 'light',
}: {
  label: string
  className?: string
  tone?: 'light' | 'dark'
}) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${label}`}
      className={cn(
        'placeholder-stripes relative flex items-center justify-center overflow-hidden rounded-xl border',
        tone === 'light' ? 'border-border bg-secondary text-foreground' : 'border-ink-foreground/15 bg-ink text-ink-foreground',
        className,
      )}
    >
      <span className="flex max-w-[80%] flex-col items-center gap-2 text-center">
        <Camera className="size-5 opacity-60" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-[0.18em] opacity-70">{label}</span>
      </span>
    </div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
}: {
  eyebrow?: string
  title: React.ReactNode
  intro?: string
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {eyebrow && <Sticker tone="paper" className="self-start">{eyebrow}</Sticker>}
      <h2 className="text-balance font-display text-5xl uppercase leading-[0.9] md:text-7xl">{title}</h2>
      {intro && <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  )
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: React.ReactNode; intro?: string }) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pt-12 pb-14 md:px-6 md:pt-20 md:pb-20">
        <Sticker className="self-start">{eyebrow}</Sticker>
        <h1 className="text-balance font-display text-6xl uppercase leading-[0.88] sm:text-7xl md:text-8xl lg:text-9xl">{title}</h1>
        {intro && <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">{intro}</p>}
      </div>
    </section>
  )
}

export function CtaLink({
  href,
  children,
  variant = 'primary',
  className,
  external,
}: {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'outline' | 'ink'
  className?: string
  external?: boolean
}) {
  const classes = cn(
    'group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-foreground px-6 text-sm font-bold uppercase tracking-wide transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--foreground)]',
    variant === 'primary' && 'bg-primary text-primary-foreground',
    variant === 'outline' && 'bg-transparent text-foreground',
    variant === 'ink' && 'bg-ink text-ink-foreground',
    className,
  )
  const inner = (
    <>
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </>
  )
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    )
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  )
}
