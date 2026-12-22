import { Star } from 'lucide-react';
import { heroMarqueeServices } from '@/data/marqueeServices';
import { SECTION_IDS } from '@/constants/theme';

function MarqueeRow({ items, ariaHidden = false }) {
  return (
    <div
      className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
      aria-hidden={ariaHidden || undefined}
    >
      {items.map((label) => (
        <div
          key={label}
          className="flex shrink-0 items-center gap-10 sm:gap-14"
        >
          <span className="whitespace-nowrap font-heading text-sm font-semibold tracking-tight text-light-heading sm:text-base">
            {label}
          </span>
          <Star
            className="h-3.5 w-3.5 shrink-0 fill-primary-dark text-primary-dark sm:h-4 sm:w-4"
            strokeWidth={0}
            aria-hidden
          />
        </div>
      ))}
    </div>
  );
}

export function ServicesMarquee() {
  return (
    <section
      id={SECTION_IDS.stats}
      aria-label="Services we build"
      className="relative overflow-hidden border-y border-light-border bg-white py-4 sm:py-5"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-primary/[0.07] to-transparent"
        aria-hidden
      />

      <div className="marquee-edge-fade relative">
        <div className="marquee-track flex w-max items-center">
          <MarqueeRow items={heroMarqueeServices} />
          <MarqueeRow items={heroMarqueeServices} ariaHidden />
        </div>
      </div>
    </section>
  );
}