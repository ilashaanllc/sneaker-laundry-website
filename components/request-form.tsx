'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Bike, Camera, Home, MessageCircle, Store } from 'lucide-react'
import { packages, turnaround } from '@/lib/prices'
import { whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

const itemTypes = ['Sneakers', 'Boots', 'Formal shoes', 'Sandals / slides', 'Cap', 'Clothing', 'Luggage / handbag', 'Other']
const serviceOptions = [
  ...packages.map((p) => `${p.name} (${p.price})`),
  'Repair / extras (re-glue, repaint, re-sew...)',
  'Not sure, please advise',
]
const turnaroundOptions = turnaround.map((t) => `${t.name}${t.body ? ` (${t.body})` : ` (${t.price})`}`)
type Option = 'Drop-off' | 'Biker pickup' | 'Home visit'

const options = [
  { value: 'Drop-off', icon: Store, hint: 'You bring your item to our drop-off zone. We send you the location on WhatsApp.' },
  { value: 'Biker pickup', icon: Bike, hint: 'Our biker collects from your address and brings it back clean.' },
  { value: 'Home visit', icon: Home, hint: 'Concierge: we come to you and clean at your home. $150 for 10 pairs.' },
] as const

const needsAddress = (o: Option) => o !== 'Drop-off'

const fieldClass =
  'min-h-12 w-full rounded-lg border-2 border-input bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/60'
const labelClass = 'text-sm font-bold uppercase tracking-wide'

export function RequestForm() {
  const [option, setOption] = useState<Option>('Drop-off')
  const [errors, setErrors] = useState<Record<string, string>>({})

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const item = String(data.get('item') ?? '').trim()
    const service = String(data.get('service') ?? '').trim()
    const speed = String(data.get('speed') ?? '').trim()
    const notes = String(data.get('notes') ?? '').trim()
    const address = String(data.get('address') ?? '').trim()
    const when = String(data.get('when') ?? '').trim()

    const next: Record<string, string> = {}
    if (!name) next.name = 'Please enter your name.'
    if (!/^[+\d][\d\s-]{6,}$/.test(phone)) next.phone = 'Please enter a valid phone number.'
    if (!item) next.item = 'Please choose an item type.'
    if (needsAddress(option) && !address)
      next.address = option === 'Home visit' ? 'Please enter the address for the home visit.' : 'Please enter your pickup address.'
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0]
      document.getElementById(`rf-${first}`)?.focus()
      return
    }

    const lines = [
      'Hi Smart Zhet! I would like to request a clean.',
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Item type: ${item}`,
      service ? `Service: ${service}` : null,
      speed ? `Turnaround: ${speed}` : null,
      `Option: ${option}`,
      needsAddress(option) ? `Address: ${address}` : null,
      needsAddress(option) && when ? `Preferred day/time: ${when}` : null,
      option === 'Drop-off' ? 'Please send me the drop-off location.' : null,
      notes ? `Notes: ${notes}` : null,
      '',
      'I will attach photos of my item in this chat.',
    ].filter((l) => l !== null)

    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-6 rounded-2xl border-2 border-foreground bg-card p-5 shadow-[8px_8px_0_0_var(--foreground)] md:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input id="rf-name" name="name" autoComplete="name" maxLength={80} className={fieldClass} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'rf-name-error' : undefined} />
        </Field>
        <Field id="phone" label="Phone" error={errors.phone}>
          <input id="rf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+263..." maxLength={20} className={fieldClass} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'rf-phone-error' : undefined} />
        </Field>
      </div>

      <Field id="item" label="Item type" error={errors.item}>
        <select id="rf-item" name="item" defaultValue="" className={cn(fieldClass, 'appearance-none')} aria-invalid={!!errors.item} aria-describedby={errors.item ? 'rf-item-error' : undefined}>
          <option value="" disabled>
            Choose an item
          </option>
          {itemTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="service" label="Service">
          <select id="rf-service" name="service" defaultValue={serviceOptions[serviceOptions.length - 1]} className={cn(fieldClass, 'appearance-none')}>
            {serviceOptions.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field id="speed" label="Turnaround">
          <select id="rf-speed" name="speed" defaultValue={turnaroundOptions[0]} className={cn(fieldClass, 'appearance-none')}>
            {turnaroundOptions.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>
      <p className="-mt-3 text-sm text-muted-foreground">
        See all prices on our{' '}
        <Link href="/prices" className="underline underline-offset-4">
          price list
        </Link>
        . Final quote confirmed on WhatsApp.
      </p>

      <fieldset className="flex flex-col gap-3">
        <legend className={cn(labelClass, 'mb-2')}>How would you like your clean?</legend>
        <div className="grid gap-3 md:grid-cols-3">
          {options.map(({ value, icon: Icon, hint }) => (
            <label
              key={value}
              className={cn(
                'flex min-h-16 cursor-pointer items-start gap-3 rounded-lg border-2 p-4 transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary/60',
                option === value ? 'border-foreground bg-primary text-primary-foreground' : 'border-input hover:border-foreground',
              )}
            >
              <input
                type="radio"
                name="option"
                value={value}
                checked={option === value}
                onChange={() => setOption(value)}
                className="sr-only"
              />
              <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <span className="flex flex-col gap-0.5">
                <span className="font-bold">{value}</span>
                <span className="text-sm opacity-80">{hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {needsAddress(option) && (
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="address" label={option === 'Home visit' ? 'Home address' : 'Pickup address'} error={errors.address}>
            <textarea id="rf-address" name="address" rows={2} autoComplete="street-address" maxLength={300} placeholder="Street, suburb, Harare" className={fieldClass} aria-invalid={!!errors.address} aria-describedby={errors.address ? 'rf-address-error' : undefined} />
          </Field>
          <Field id="when" label="Preferred day / time (optional)">
            <input id="rf-when" name="when" maxLength={80} placeholder="e.g. Saturday morning" className={fieldClass} />
          </Field>
        </div>
      )}

      <Field id="notes" label="Notes (optional)">
        <textarea id="rf-notes" name="notes" rows={4} maxLength={800} placeholder="Brand, model, stains, anything we should know" className={fieldClass} />
      </Field>

      <div className="flex items-start gap-3 rounded-lg border-2 border-dashed border-foreground bg-secondary p-4">
        <Camera className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <p className="text-sm leading-relaxed">
          <strong>Don&apos;t forget your photos.</strong> WhatsApp will open with your details filled in. Attach clear
          photos of your item in the chat before you hit send.
        </p>
      </div>

      <button
        type="submit"
        className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-foreground bg-primary px-6 font-bold uppercase tracking-wide text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--foreground)]"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        Continue on WhatsApp
      </button>
      <p className="text-center text-xs text-muted-foreground">
        By sending a request you agree to our{' '}
        <Link href="/terms" className="underline underline-offset-4">
          Terms of Service
        </Link>
        .
      </p>
    </form>
  )
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={`rf-${id}`} className={labelClass}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`rf-${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
