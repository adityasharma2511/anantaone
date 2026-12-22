import shopifyAppStoreBadge from '@/assets/images/app-store.png';
import { cn } from '@/lib/utils';

export function ShopifyAppStoreBadgeLink({ href, className }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex shrink-0 rounded-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/50',
        className,
      )}
    >
      <img
        src={shopifyAppStoreBadge}
        alt="Find it on the Shopify App Store"
        className="h-10 w-auto sm:h-11"
      />
    </a>
  );
}