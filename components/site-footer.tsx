import Link from 'next/link'
import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { Instagram } from '@/components/instagram-icon'
import { LogoMark } from '@/components/logo'
import { navLinks, site, whatsappLink } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 pt-16 pb-28 md:px-6 md:pb-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <LogoMark className="size-14 border-ink-foreground bg-ink text-3xl text-ink-foreground" />
            <p className="font-script text-4xl text-primary md:text-5xl">{site.tagline}</p>
            <p className="max-w-sm text-sm leading-relaxed text-ink-foreground/70">{site.claim}</p>
          </div>
          <Link
            href="/request"
            className="inline-flex min-h-12 items-center justify-center self-start rounded-full bg-primary px-6 font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Request a Clean
          </Link>
        </div>

        <div className="grid gap-10 border-t border-ink-foreground/15 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          <nav aria-label="Footer" className="flex flex-col gap-1">
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink-foreground/60">Explore</h2>
            {[...navLinks, { href: '/request', label: 'Request a Clean' }, { href: '/terms', label: 'Terms of Service' }].map(
              (l) => (
                <Link key={l.href} href={l.href} className="py-1.5 text-sm hover:text-primary">
                  {l.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex flex-col gap-3">
            <h2 className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-ink-foreground/60">Contact</h2>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 text-sm hover:text-primary">
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center gap-3 text-sm hover:text-primary">
              <Mail className="size-4" aria-hidden="true" /> {site.email}
            </a>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 break-all text-sm hover:text-primary">
              <Instagram className="size-4 shrink-0" aria-hidden="true" /> {site.instagramHandle}
            </a>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 text-sm hover:text-primary">
              <MapPin className="size-4" aria-hidden="true" /> {site.location}
              <span className="sr-only">(opens Google Maps)</span>
            </a>
          </div>

          <div className="flex flex-col justify-end gap-2 text-xs text-ink-foreground/60">
            <p>
              &copy; {new Date().getFullYear()} {site.name}.
            </p>
            <Link href="/terms" className="underline underline-offset-4 hover:text-primary">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
