import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { StarRating } from '@/components/apps/collection-tree/StarRating';
import { ROUTES } from '@/constants/routes';
import { collectionTreeApp } from '@/data/collectionTree';
import collectionTreeImg from '@/assets/images/collection-tree.png';

export function CollectionTreeHero() {
  return (
    <section className="relative overflow-hidden bg-[#07091a] pb-16 pt-40 sm:pb-20 sm:pt-44 lg:pb-24 lg:pt-48">
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-accent-purple/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-accent-blue/15 blur-[100px]" />

      <Container>
      <nav className="relative mb-10 text-sm text-muted" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to={ROUTES.home} className="transition-colors hover:text-white">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to={ROUTES.shopify} className="transition-colors hover:text-white">
              Shopify Apps
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-white">Collection Tree</li>
        </ol>
      </nav>

      <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            Shopify App Store
          </span>

          <div className="mt-6 flex items-center gap-4">
            <img
              src={collectionTreeImg}
              alt=""
              className="h-16 w-16 rounded-2xl border border-white/10 bg-white object-contain p-1.5 shadow-lg sm:h-20 sm:w-20"
            />
            <div>
              <h1 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                {collectionTreeApp.name}
              </h1>
              <p className="mt-1 text-sm text-muted sm:text-base">by Ananta One</p>
            </div>
          </div>

          <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-white/90">
            {collectionTreeApp.tagline}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {collectionTreeApp.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <StarRating rating={collectionTreeApp.rating} />
            <span className="text-sm font-semibold text-white">
              {collectionTreeApp.rating}{' '}
              <span className="font-normal text-muted">
                ({collectionTreeApp.reviewCount} reviews on Shopify)
              </span>
            </span>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={collectionTreeApp.appStoreUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="gradient" size="lg" className="w-full sm:w-auto">
                Install on Shopify
                <ExternalLink className="h-4 w-4" />
              </Button>
            </a>
            <a href={collectionTreeApp.appStoreUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View App Store Listing
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </div>

          <p className="mt-4 text-sm text-muted">
            {collectionTreeApp.pricing.price}
            {collectionTreeApp.pricing.interval} · {collectionTreeApp.pricing.trial}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] p-3 shadow-2xl shadow-black/40 sm:p-4">
            <div className="mb-3 flex items-center gap-2 border-b border-white/10 pb-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 text-xs text-muted">Collection Tree — Admin Preview</span>
            </div>
            <img
              src={collectionTreeImg}
              alt="Collection Tree app interface showing nested subcategories"
              className="w-full rounded-xl object-contain"
            />
          </div>
        </motion.div>
      </div>
      </Container>
    </section>
  );
}
