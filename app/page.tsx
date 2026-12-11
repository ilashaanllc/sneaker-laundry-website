import { HomeHero } from '@/components/home/hero'
import { Services } from '@/components/home/services'
import { BeforeAfterPreview } from '@/components/home/before-after-preview'
import { Materials } from '@/components/home/materials'
import { ClosingCta } from '@/components/closing-cta'
import { Marquee } from '@/components/marquee'
import { PressStrip } from '@/components/press-cards'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Marquee />
      <PressStrip />
      <Services />
      <Materials />
      <BeforeAfterPreview />
      <ClosingCta />
    </>
  )
}
