import { EXTERNAL_LINKS } from '@/constants/links';
import { ROUTES } from '@/constants/routes';
import collectionTreeImg from '@/assets/images/collection-tree.png';
import storeRadarImg from '@/assets/images/store-radar.png';

export const shopifyApps = [
  {
    id: 'collection-tree',
    slug: 'collection-tree',
    name: 'Collection Tree',
    description:
      'Shopify app for nested subcategories, Search Within Collections, visual widgets, and dynamic breadcrumbs for stores that outgrow flat collections.',
    image: collectionTreeImg,
    appStoreUrl: EXTERNAL_LINKS.shopifyAppStore.collectionTree,
    detailPath: ROUTES.collectionTree,
    showOnHome: true,
    published: true,
    useAppStoreBadge: true,
  },
  {
    id: 'store-radar',
    slug: 'store-radar',
    name: 'Store Radar',
    description:
      'Real-time store monitoring and analytics dashboard. Track performance metrics, identify issues, and optimize your Shopify store with actionable insights.',
    image: storeRadarImg,
    appStoreUrl: EXTERNAL_LINKS.shopifyAppStore.storeRadar,
    detailPath: null,
    showOnHome: false,
    published: false,
  },
];

export const homeProducts = shopifyApps.filter((app) => app.showOnHome);

export const publishedShopifyApps = shopifyApps.filter((app) => app.published);

export function getShopifyAppBySlug(slug) {
  return shopifyApps.find((app) => app.slug === slug);
}
