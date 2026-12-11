import Image from 'next/image'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  if (site.logoSrc) {
    return (
      <span className={cn('relative inline-flex size-10 shrink-0 overflow-hidden rounded-full', className)}>
        <Image src={site.logoSrc} alt="" fill sizes="56px" className="object-contain" priority />
      </span>
    )
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-card font-display text-2xl leading-none text-foreground',
        className,
      )}
    >
      Z
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg uppercase tracking-wide">Smart Zhet</span>
        <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Sneaker Laundry</span>
      </span>
    </span>
  )
}
