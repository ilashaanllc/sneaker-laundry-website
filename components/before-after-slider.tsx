"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function BeforeAfterSlider({
  label,
  className,
  before,
  after,
}: {
  label: string;
  className?: string;
  before?: string;
  after?: string;
}) {
  const [position, setPosition] = useState(50);
  const id = useId();

  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl border-2 border-foreground select-none">
        {after ? (
          <Image
            src={after}
            alt={`After: ${label}`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`After photo placeholder: ${label}`}
            className="placeholder-stripes absolute inset-0 flex items-center justify-end bg-card p-4 text-foreground"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.18em] opacity-70">
              After photo
            </span>
          </div>
        )}
        {before ? (
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image
              src={before}
              alt={`Before: ${label}`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ) : (
          <div
            role="img"
            aria-label={`Before photo placeholder: ${label}`}
            className="placeholder-stripes absolute inset-0 flex items-center bg-ink p-4 text-ink-foreground"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.18em] opacity-70">
              Before photo
            </span>
          </div>
        )}

        <span className="absolute top-3 left-3 rounded-full border-2 border-foreground bg-card px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-foreground">
          Before
        </span>
        <span className="absolute top-3 right-3 rounded-full border-2 border-foreground bg-primary px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
          After
        </span>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary"
          style={{ left: `${position}%` }}
        >
          <span className="absolute top-1/2 left-1/2 inline-flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-foreground bg-primary text-primary-foreground">
            <ChevronsLeftRight className="size-5" />
          </span>
        </div>

        <label htmlFor={id} className="sr-only">
          Compare before and after: {label}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="text-sm font-medium">{label}</figcaption>
    </figure>
  );
}
