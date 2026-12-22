import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PageSeo } from '@/components/seo/PageSeo';
import { ShopifyAppStoreBadgeLink } from '@/components/ui/ShopifyAppStoreBadgeLink';
import { publishedShopifyApps } from '@/data/products';
import { ROUTES } from '@/constants/routes';

export function ShopifyAppsPage() {
  return (
    <section className="section-padding section-light min-h-[calc(100dvh-5rem)] !pt-40 sm:!pt-44 lg:!pt-48">
      <PageSeo page="shopify" />
      <Container>
        <SectionHeading
          label="Products"
          title="Software Products by Ananta One"
          subtitle="Production-ready tools we own and support, including Collection Tree for Shopify merchants."
          variant="light"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {publishedShopifyApps.map((app, index) => (
            <motion.article
              key={app.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="flex flex-col rounded-2xl border border-light-border bg-light-card p-6 shadow-sm lg:p-8"
            >
              <div className="flex items-center gap-4">
                <img
                  src={app.image}
                  alt={app.name}
                  className="h-20 w-20 shrink-0 object-contain"
                />
                <h2 className="font-heading text-xl font-semibold text-light-heading sm:text-2xl">
                  {app.name}
                </h2>
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-light-muted sm:text-base">
                {app.description}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {app.useAppStoreBadge ? (
                  <ShopifyAppStoreBadgeLink href={app.appStoreUrl} />
                ) : (
                  <a
                    href={app.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-light-border bg-white px-5 text-sm font-medium text-light-heading transition-all duration-200 hover:border-accent-blue/40 hover:text-accent-blue"
                  >
                    View on App Store
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {app.detailPath && (
                  <Link
                    to={app.detailPath}
                    className="btn-gradient inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium text-white"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-light-muted">
          <Link to={ROUTES.home} className="font-medium text-accent-blue hover:text-accent-purple">
            ← Back to home
          </Link>
        </p>
      </Container>
    </section>
  );
}
