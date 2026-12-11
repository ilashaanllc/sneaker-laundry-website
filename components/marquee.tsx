import { cn } from '@/lib/utils'

const phrases = ['Save Your Sole Today', 'Another Sole Saved']

export function Marquee({ className }: { className?: string }) {
  const items = Array.from({ length: 6 }, (_, i) => phrases[i % 2])
  return (
    <div className={cn('overflow-hidden border-y-2 border-foreground bg-primary py-3 text-primary-foreground', className)}>
      <p className="sr-only">Save your sole today. Another sole saved.</p>
      <div aria-hidden="true" className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((text, i) => (
              <span key={i} className="flex items-center font-display text-2xl uppercase tracking-wide md:text-3xl">
                <span className="px-5">{text}</span>
                <span className="text-lg">{'•'}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
