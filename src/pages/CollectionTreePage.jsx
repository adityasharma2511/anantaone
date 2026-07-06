import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { getShopifyAppBySlug } from '@/data/products';
import { ROUTES } from '@/constants/routes';
import collectionTreeImg from '@/assets/images/collection-tree.png';

export function CollectionTreePage() {
  const app = getShopifyAppBySlug('collectiontree');

  return (
    <section className="section-padding section-light min-h-[calc(100dvh-5rem)] pt-28 lg:pt-32">
      <Container>
        <nav className="mb-8 text-sm text-light-muted" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to={ROUTES.home} className="transition-colors hover:text-accent-blue">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to={ROUTES.shopify} className="transition-colors hover:text-accent-blue">
                Shopify Apps
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-light-heading">Collection Tree</li>
          </ol>
        </nav>

        <div className="mx-auto max-w-3xl text-center">
          <img
            src={collectionTreeImg}
            alt="Collection Tree"
            className="mx-auto h-32 w-32 object-contain"
          />
          <h1 className="mt-6 font-heading text-3xl font-bold tracking-tight text-light-heading sm:text-4xl">
            Collection Tree
          </h1>
          <p className="mt-4 text-base leading-relaxed text-light-muted sm:text-lg">
            {app?.description}
          </p>
          <p className="mt-6 rounded-xl border border-light-border bg-white px-5 py-4 text-sm text-light-muted">
            Full app landing page coming soon. Explore features, pricing, and screenshots here.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {app?.appStoreUrl && (
              <a href={app.appStoreUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="gradient" size="lg">
                  View on Shopify App Store
                </Button>
              </a>
            )}
            <Link to={ROUTES.shopify}>
              <Button variant="outlineDark" size="lg">
                All Shopify Apps
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
