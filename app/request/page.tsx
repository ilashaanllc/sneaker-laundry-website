import type { Metadata } from 'next'
import { Camera, MessageCircle, Send } from 'lucide-react'
import { Sticker } from '@/components/brand'
import { RequestForm } from '@/components/request-form'

export const metadata: Metadata = {
  title: 'Request a Clean',
  description: 'Snap it. Send it. Get a quote. Request a sneaker clean from Smart Zhet on WhatsApp.',
}

const steps = [
  { icon: Camera, title: 'Snap it', body: 'Take clear photos of your item from a few angles.' },
  { icon: Send, title: 'Send it', body: 'Fill in the form. It opens WhatsApp with your details ready.' },
  { icon: MessageCircle, title: 'Get a quote', body: 'Attach your photos in the chat and we reply with a quote.' },
]

export default function RequestPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 pt-12 pb-20 md:px-6 md:pt-20 lg:grid-cols-12">
      <div className="flex flex-col gap-8 lg:col-span-5">
        <Sticker className="self-start">Request a Clean</Sticker>
        <h1 className="font-display text-6xl uppercase leading-[0.95] md:text-7xl">
          Snap it.
          <br />
          Send it.
          <br />
          <span className="mt-2 inline-block whitespace-nowrap bg-primary px-2 py-1">Get a quote.</span>
        </h1>
        <ol className="flex flex-col gap-4">
          {steps.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-4">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-card">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-2xl uppercase">{title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="lg:col-span-7">
        <RequestForm />
      </div>
    </section>
  )
}
