import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { ShopifyAppStoreBadgeLink } from '@/components/ui/ShopifyAppStoreBadgeLink';
import { cn } from '@/lib/utils';

export function ProductCard({
  name,
  description,
  image,
  appStoreUrl,
  learnMoreUrl,
  useAppStoreBadge = false,
  index = 0,
  className,
}) {
  const navigate = useNavigate();

  const handleCardClick = (event) => {
    if (!learnMoreUrl) return;
    if (event.target.closest('a')) return;
    navigate(learnMoreUrl);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      role={learnMoreUrl ? 'link' : undefined}
      tabIndex={learnMoreUrl ? 0 : undefined}
      onClick={handleCardClick}
      onKeyDown={(event) => {
        if (!learnMoreUrl) return;
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          navigate(learnMoreUrl);
        }
      }}
      className={cn(
        'flex flex-col gap-6 rounded-2xl border border-light-border bg-light-card p-6 shadow-sm sm:flex-row sm:items-center lg:p-8',
        learnMoreUrl &&
          'cursor-pointer transition-shadow hover:border-primary/20 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark/40',
        className,
      )}
    >
      <div className="flex shrink-0 items-center justify-center sm:w-40">
        <img
          src={image}
          alt={name}
          className="h-28 w-28 object-contain sm:h-32 sm:w-32"
        />
      </div>

      <div className="flex-1">
        <h3 className="font-heading text-xl font-semibold text-light-heading sm:text-2xl">
          {name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-light-muted sm:text-base">
          {description}
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          {useAppStoreBadge ? (
            <ShopifyAppStoreBadgeLink href={appStoreUrl} />
          ) : (
            <a
              href={appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-light-border bg-white px-5 text-sm font-medium text-light-heading transition-all duration-200 hover:border-accent-blue/40 hover:text-accent-blue"
            >
              View on App Store
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {learnMoreUrl && (
            <Link
              to={learnMoreUrl}
              className="btn-gradient inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium text-white"
            >
              Learn More
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}
