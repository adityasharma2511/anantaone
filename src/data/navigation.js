import { SECTION_IDS } from '@/constants/theme';
import { ROUTES } from '@/constants/routes';
import { featuredServices } from '@/data/services';

export const navItems = [
  { type: 'scroll', label: 'Home', to: SECTION_IDS.home },
  { type: 'services', label: 'Services', to: SECTION_IDS.services },
  { type: 'products', label: 'Products', to: SECTION_IDS.products },
  { type: 'scroll', label: 'Why Us', to: SECTION_IDS.whyUs },
  { type: 'scroll', label: 'About', to: SECTION_IDS.about },
  { type: 'route', label: 'Contact', to: ROUTES.contact },
];

export const serviceNavItems = featuredServices.map((service) => ({
  id: service.id,
  label: service.title,
  enquiryType: service.enquiryType,
  href: service.href,
  external: service.external,
}));

export const productNavItems = [
  {
    id: 'collection-tree',
    label: 'Collection Tree',
    to: ROUTES.collectionTree,
  },
  {
    id: 'all-products',
    label: 'All Products',
    to: ROUTES.shopify,
  },
];