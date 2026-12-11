'use client'

import Image from 'next/image'
import { useState } from 'react'
import { PhotoPlaceholder } from '@/components/brand'
import { photos, work } from '@/lib/site'
import { cn } from '@/lib/utils'

const categories = ['All', 'Sneakers', 'Boots', 'Caps', 'Clothing'] as const
type Category = (typeof categories)[number]

const items: { category: Exclude<Category, 'All'>; label: string; tall?: boolean; src?: string; wide?: boolean; square?: boolean }[] = [
  { category: 'Sneakers', label: work.suedeNylon.label, tall: true, src: work.suedeNylon.after },
  { category: 'Boots', label: photos.boots.label, src: photos.boots.src, square: true },
  { category: 'Sneakers', label: work.whiteLeather.label, tall: true, src: work.whiteLeather.after },
  { category: 'Sneakers', label: photos.suedeLowTop.label, src: photos.suedeLowTop.src, wide: true },
  { category: 'Caps', label: photos.cap.label, tall: true, src: photos.cap.src },
  { category: 'Clothing', label: 'Clothing 01', tall: true },
  { category: 'Sneakers', label: work.canvasLowTop.label, tall: true, src: work.canvasLowTop.after },
  { category: 'Sneakers', label: work.leatherLowTop.label, tall: true, src: work.leatherLowTop.after },
  { category: 'Boots', label: 'Boot 02', tall: true },
  { category: 'Caps', label: 'Cap 02' },
  { category: 'Sneakers', label: photos.runner.label, tall: true, src: photos.runner.src },
  { category: 'Clothing', label: 'Clothing 02' },
]

export function WorkGallery() {
  const [active, setActive] = useState<Category>('All')
  const filtered = active === 'All' ? items : items.filter((i) => i.category === active)
  // Real photos first, placeholders after.
  const visible = [...filtered.filter((i) => i.src), ...filtered.filter((i) => !i.src)]

  return (
    <div className="flex flex-col gap-8">
      <div role="group" aria-label="Filter gallery" className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            aria-pressed={active === c}
            className={cn(
              'min-h-11 shrink-0 rounded-full border-2 border-foreground px-5 text-sm font-bold uppercase tracking-wide transition-colors',
              active === c ? 'bg-foreground text-background' : 'hover:bg-primary',
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} items{active !== 'All' ? ` in ${active}` : ''}
      </p>

      <ul className="columns-2 gap-4 md:columns-3 [&>li]:mb-4">
        {visible.map((item) => (
          <li key={item.label} className="group relative break-inside-avoid animate-in fade-in duration-300">
            {item.src ? (
              <div className={cn('relative overflow-hidden rounded-xl border border-border', item.wide ? 'aspect-[8/7]' : item.square ? 'aspect-square' : 'aspect-[3/4]')}>
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform group-hover:scale-[1.02]"
                />
              </div>
            ) : (
              <PhotoPlaceholder
                label={`${item.label} (after)`}
                className={cn('transition-transform group-hover:scale-[1.01]', item.tall ? 'aspect-[3/4]' : 'aspect-square')}
              />
            )}
            <span className="absolute bottom-3 left-3 rounded-full border-2 border-foreground bg-card px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
              {item.category}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
