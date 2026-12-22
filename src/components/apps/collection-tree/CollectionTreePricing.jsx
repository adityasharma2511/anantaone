import { motion } from 'framer-motion';
import { Check, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CollectionTreeBannerSlider } from '@/components/apps/collection-tree/CollectionTreeBannerSlider';
import { ROUTES } from '@/constants/routes';
import { collectionTreeApp } from '@/data/collectionTree';
import { collectionTreePricingBanners } from '@/data/collectionTreeBanners';

export function CollectionTreePricing() {
  const { pricing } = collectionTreeApp;

  return (
    <section className="section-padding section-light overflow-hidden">
      <Container>
        <SectionHeading
          label="Pricing"
          title="Simple, Transparent Pricing"
          subtitle="Start with a free trial. No complexity, no hidden fees."
          variant="light"
          align="left"
          className="mb-8 lg:mb-10"
        />

        <div className="grid min-w-0 items-stretch gap-8 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-10 xl:grid-cols-[minmax(0,28rem)_1fr] xl:gap-12">
          <div className="flex min-w-0 flex-col">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-light-border bg-light-card p-8 shadow-sm lg:p-9"
            >
              <div className="text-left">
                <p className="text-sm font-semibold uppercase tracking-wider text-accent-blue">
                  {pricing.plan}
                </p>
                <div className="mt-3 flex items-end gap-1">
                  <span className="font-heading text-5xl font-bold text-light-heading">
                    {pricing.price}
                  </span>
                  <span className="mb-2 text-light-muted">{pricing.interval}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-accent-purple">{pricing.trial}</p>
                {pricing.billingNote && (
                  <p className="mt-2 text-xs text-light-muted">{pricing.billingNote}</p>
                )}
              </div>

              <ul className="mt-8 space-y-3">
                {pricing.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-light-muted">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue"
                      strokeWidth={2.5}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={collectionTreeApp.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="gradient" size="lg" className="w-full">
                    Start Free Trial
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </a>
                <Link to={ROUTES.shopify}>
                  <Button variant="outlineDark" size="lg" className="w-full">
                    Browse All Products
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="mt-6 flex flex-wrap gap-2 lg:hidden"
            >
              {collectionTreeApp.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-light-border bg-white px-3 py-1.5 text-xs font-medium text-light-muted"
                >
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex min-h-[240px] min-w-0 self-stretch sm:min-h-[280px] lg:min-h-0"
          >
            <CollectionTreeBannerSlider slides={collectionTreePricingBanners} className="flex-1" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-8 hidden flex-wrap gap-2 lg:flex"
        >
          {collectionTreeApp.highlights.map((item) => (
            <span
              key={item}
              className="rounded-full border border-light-border bg-white px-3 py-1.5 text-xs font-medium text-light-muted"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}