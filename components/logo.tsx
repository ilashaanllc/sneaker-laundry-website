import Image from 'next/image'
import { cn } from '@/lib/utils'

export function LogoMark({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  return (
    <span className={cn('relative inline-block size-11 shrink-0', className)}>
      <Image
        src={tone === 'light' ? '/logo-mark-light.png' : '/logo-mark.png'}
        alt=""
        fill
        sizes="96px"
        className="object-contain"
        priority
      />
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
