import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const INTERVAL_MS = 5500;

export function CollectionTreeBannerSlider({ slides, className }) {
  const [index, setIndex] = useState(0);

  const goTo = useCallback(
    (next) => {
      setIndex((next + slides.length) % slides.length);
    },
    [slides.length],
  );

  useEffect(() => {
    if (slides.length <= 1) return undefined;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  if (!slides.length) return null;

  return (
    <div
      className={cn(
        'flex h-full min-h-[260px] w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-light-border bg-[#f6f7f9] shadow-sm',
        className,
      )}
    >
      <div className="relative flex min-h-0 flex-1 items-center justify-center p-3 sm:p-4 md:p-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={slides[index].id}
            src={slides[index].src}
            alt={slides[index].alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-full max-w-full object-contain"
            draggable={false}
          />
        </AnimatePresence>
      </div>

      {slides.length > 1 && (
        <div className="flex shrink-0 items-center justify-center gap-2 border-t border-light-border bg-white px-4 py-2.5">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Show banner ${i + 1}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => goTo(i)}
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                i === index ? 'w-8 bg-accent-blue' : 'w-2 bg-light-border hover:bg-accent-blue/40',
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}