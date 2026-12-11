import { MessageCircle } from 'lucide-react'
import { site, whatsappLink } from '@/lib/site'

export function WhatsappFab() {
  return (
    <a
      href={whatsappLink("Hi Smart Zhet! I'd like to ask about a clean.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with us on WhatsApp, ${site.phoneDisplay}`}
      className="fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full border-2 border-foreground bg-primary text-primary-foreground shadow-[4px_4px_0_0_var(--foreground)] transition-transform hover:-translate-y-0.5 md:right-6 md:bottom-6"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </a>
  )
}
