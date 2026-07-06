import { motion } from 'framer-motion';
import { Check, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ROUTES } from '@/constants/routes';
import { collectionTreeApp } from '@/data/collectionTree';

export function CollectionTreePricing() {
  const { pricing } = collectionTreeApp;

  return (
    <section className="section-padding section-light">
      <Container>
        <SectionHeading
          label="Pricing"
          title="Simple, Transparent Pricing"
          subtitle="Start with a free trial — no complexity, no hidden fees."
          variant="light"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-lg rounded-2xl border border-light-border bg-light-card p-8 shadow-sm lg:p-10"
        >
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-blue">
              {pricing.plan}
            </p>
            <div className="mt-3 flex items-end justify-center gap-1">
              <span className="font-heading text-5xl font-bold text-light-heading">
                {pricing.price}
              </span>
              <span className="mb-2 text-light-muted">{pricing.interval}</span>
            </div>
            <p className="mt-2 text-sm font-medium text-accent-purple">{pricing.trial}</p>
          </div>

          <ul className="mt-8 space-y-3">
            {pricing.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm text-light-muted">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" strokeWidth={2.5} />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3">
            <a href={collectionTreeApp.appStoreUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="gradient" size="lg" className="w-full">
                Start Free Trial
                <ExternalLink className="h-4 w-4" />
              </Button>
            </a>
            <Link to={ROUTES.shopify}>
              <Button variant="outlineDark" size="lg" className="w-full">
                Browse All Apps
              </Button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {collectionTreeApp.highlights.map((item) => (
            <span
              key={item}
              className="rounded-full border border-light-border bg-white px-4 py-1.5 text-xs font-medium text-light-muted"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
