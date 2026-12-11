import { materials } from '@/lib/site'

export function Materials() {
  return (
    <section aria-labelledby="materials-heading" className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 md:px-6 md:py-24">
        <div className="flex flex-col gap-3">
          <p className="font-script text-3xl text-primary">Every material. Handled right.</p>
          <h2 id="materials-heading" className="font-display text-5xl uppercase leading-[0.9] md:text-7xl">
            What we clean
          </h2>
        </div>
        <ul className="flex flex-wrap gap-3">
          {materials.map((m, i) => (
            <li
              key={m}
              className={
                i === materials.length - 1
                  ? 'rounded-full border-2 border-primary bg-primary px-5 py-2 font-display text-2xl uppercase text-primary-foreground md:text-4xl'
                  : 'rounded-full border-2 border-ink-foreground/30 px-5 py-2 font-display text-2xl uppercase transition-colors hover:border-primary hover:text-primary md:text-4xl'
              }
            >
              {m}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
