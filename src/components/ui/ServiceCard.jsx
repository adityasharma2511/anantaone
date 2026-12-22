import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEnquiryModal } from '@/hooks/useEnquiryModal';

const motionProps = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  whileHover: { y: -4 },
};

export function ServiceCard({
  title,
  description,
  icon: Icon,
  iconBg,
  iconColor,
  href,
  linkLabel = 'Learn More',
  external = false,
  enquiryType,
  index = 0,
  className,
}) {
  const { openModal } = useEnquiryModal();

  const cardClassName = cn(
    'group block w-full rounded-2xl border border-light-border bg-light-card p-6 text-left shadow-sm transition-shadow duration-300 hover:border-primary/20 hover:shadow-md lg:p-8',
    'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark/40',
    className,
  );

  const linkClassName =
    'mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary-dark transition-colors group-hover:text-secondary';

  const body = (
    <>
      <div
        className={cn(
          'mb-5 inline-flex rounded-xl p-3',
          iconBg || 'bg-primary/10',
        )}
      >
        <Icon className={cn('h-6 w-6', iconColor || 'text-primary-dark')} strokeWidth={1.75} />
      </div>

      <h3 className="font-heading text-lg font-semibold text-light-heading sm:text-xl">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-light-muted sm:text-base">
        {description}
      </p>

      <span className={linkClassName}>
        {linkLabel}
        {external ? (
          <ExternalLink className="h-4 w-4" />
        ) : (
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a
        {...motionProps}
        transition={{ ...motionProps.transition, delay: index * 0.08 }}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={cardClassName}
      >
        {body}
      </motion.a>
    );
  }

  return (
    <motion.button
      {...motionProps}
      transition={{ ...motionProps.transition, delay: index * 0.08 }}
      type="button"
      onClick={() => openModal(enquiryType ? { enquiryType } : undefined)}
      className={cardClassName}
    >
      {body}
    </motion.button>
  );
}