import { Link as RouterLink } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

export function NavDropdown({
  label,
  isActive,
  lightHeader,
  showSolidHeader,
  isHome,
  sectionId,
  scrollProps,
  items,
  onServiceClick,
  linkClassName,
}) {
  const triggerClass = cn(linkClassName, 'inline-flex items-center gap-1');

  const Trigger = isHome ? (
    <ScrollLink to={sectionId} {...scrollProps} className={triggerClass}>
      {label}
      <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:rotate-180" />
    </ScrollLink>
  ) : (
    <RouterLink to={`/#${sectionId}`} className={triggerClass}>
      {label}
      <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:rotate-180" />
    </RouterLink>
  );

  return (
    <li className="group relative">
      {Trigger}
      {isActive && (
        <span className="nav-indicator" />
      )}

      <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <ul
          className={cn(
            'min-w-[15.5rem] overflow-hidden rounded-xl border py-1.5 shadow-xl',
            lightHeader
              ? 'border-light-border bg-white shadow-black/10'
              : cn(
                  'shadow-black/30',
                  showSolidHeader
                    ? 'border-white/10 bg-[#0b1220]'
                    : 'border-white/10 bg-[#0b1220]/95 backdrop-blur-xl',
                ),
          )}
        >
          {items.map((item) => {
            if (item.href) {
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'flex items-center justify-between gap-2 px-4 py-2.5 text-sm transition-colors',
                      lightHeader
                        ? 'text-light-muted hover:bg-light-heading/5 hover:text-light-heading'
                        : 'text-muted hover:bg-white/5 hover:text-white',
                    )}
                  >
                    {item.label}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60" />
                  </a>
                </li>
              );
            }

            if (item.to) {
              return (
                <li key={item.id}>
                  <RouterLink
                    to={item.to}
                    className={cn(
                      'block px-4 py-2.5 text-sm transition-colors',
                      lightHeader
                        ? 'text-light-muted hover:bg-light-heading/5 hover:text-light-heading'
                        : 'text-muted hover:bg-white/5 hover:text-white',
                    )}
                  >
                    {item.label}
                  </RouterLink>
                </li>
              );
            }

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onServiceClick?.(item.enquiryType)}
                  className={cn(
                    'w-full px-4 py-2.5 text-left text-sm transition-colors',
                    lightHeader
                      ? 'text-light-muted hover:bg-light-heading/5 hover:text-light-heading'
                      : 'text-muted hover:bg-white/5 hover:text-white',
                  )}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}