import { CollectionTreeHero } from '@/components/apps/collection-tree/CollectionTreeHero';
import { CollectionTreeFeatures } from '@/components/apps/collection-tree/CollectionTreeFeatures';
import { CollectionTreeShowcase } from '@/components/apps/collection-tree/CollectionTreeShowcase';
import { CollectionTreeReviews } from '@/components/apps/collection-tree/CollectionTreeReviews';
import { CollectionTreePricing } from '@/components/apps/collection-tree/CollectionTreePricing';
import { PageSeo } from '@/components/seo/PageSeo';

export function CollectionTreePage() {
  return (
    <div className="bg-light">
      <PageSeo page="collectionTree" />
      <CollectionTreeHero />
      <CollectionTreeFeatures />
      {/* <CollectionTreeShowcase /> */}
      <CollectionTreeReviews />
      <CollectionTreePricing />
    </div>
  );
}
