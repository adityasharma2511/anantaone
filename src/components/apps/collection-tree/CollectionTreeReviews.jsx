import { motion } from 'framer-motion';
import { ExternalLink, MapPin, Store } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StarRating } from '@/components/apps/collection-tree/StarRating';
import { collectionTreeApp } from '@/data/collectionTree';

function ReviewCard({ review, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:border-accent-blue/30 hover:bg-white/[0.07]"
    >
      <StarRating rating={review.rating} />

      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-white/85 sm:text-base">
        &ldquo;{review.text}&rdquo;
      </blockquote>

      {review.exampleUrl && (
        <a
          href={review.exampleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent-blue transition-colors hover:text-primary"
        >
          View live example
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}

      <div className="mt-5 border-t border-white/10 pt-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Store className="h-4 w-4 text-accent-purple" />
          {review.store}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {review.country}
          </span>
          <span>{review.date}</span>
          <span>{review.usage}</span>
        </div>
      </div>
    </motion.article>
  );
}

export function CollectionTreeReviews() {
  return (
    <section className="section-padding relative overflow-hidden bg-[#0a0a1b]">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-accent-purple/15 blur-[100px]" />

      <Container className="relative">
        <SectionHeading
          label="Merchant Reviews"
          title="Trusted by Shopify Merchants Worldwide"
          subtitle={`Rated ${collectionTreeApp.rating} on the Shopify App Store from ${collectionTreeApp.reviewCount} verified reviews.`}
          variant="dark"
        />

        <motion.div
          initial={{ opacity: 0, scaleX: 0.9 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 flex max-w-md flex-col items-center rounded-2xl border border-white/10 bg-white/5 px-6 py-5 text-center backdrop-blur-sm"
        >
          <p className="font-heading text-4xl font-bold text-white">{collectionTreeApp.rating}</p>
          <StarRating rating={collectionTreeApp.rating} className="mt-2" />
          <p className="mt-2 text-sm text-muted">
            Based on {collectionTreeApp.reviewCount} reviews on{' '}
            <a
              href={collectionTreeApp.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent-blue hover:text-primary"
            >
              Shopify App Store
            </a>
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {collectionTreeApp.reviews.map((review, index) => (
            <ReviewCard key={review.id} review={review} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
