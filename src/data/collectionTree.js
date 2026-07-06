import {
  GripVertical,
  Layers,
  LayoutGrid,
  Route,
  Sparkles,
} from 'lucide-react';
import { EXTERNAL_LINKS } from '@/constants/links';

export const collectionTreeApp = {
  name: 'Collection Tree',
  fullName: 'Collection Tree — Subcategory',
  tagline:
    'Organize collections with smart subcategories & dynamic breadcrumbs for clean navigation.',
  description:
    'Collection Tree helps Shopify merchants organize collections using nested subcollections and automatically generated breadcrumbs. Build a structured collection hierarchy with parent-child relationships, making it simple for customers to browse and discover products. Perfect for stores with large or complex catalogs.',
  appStoreUrl: EXTERNAL_LINKS.shopifyAppStore.collectionTree,
  rating: 4.5,
  reviewCount: 6,
  pricing: {
    plan: 'Basic',
    price: '$5.99',
    interval: '/ month',
    trial: '7-day free trial',
    features: [
      'Create Unlimited Subcategories',
      'Manage Subcategories With Clean UI',
      'Drag & Drop To Reorder Subcategories',
      'Add Smart Subcategory Widget',
      'Fully Customizable Widget',
      'Built For Merchants',
      'Auto Generated Breadcrumbs',
      'Works With 2.0 Dawn Theme',
    ],
  },
  features: [
    {
      id: 'nested',
      title: 'Unlimited Nested Subcollections',
      description:
        'Create unlimited nested subcollections with simple parent-child mapping for complex catalogs.',
      icon: Layers,
    },
    {
      id: 'drag-drop',
      title: 'Drag & Drop Reordering',
      description:
        'Customize product order in each collection with intuitive drag-and-drop sorting.',
      icon: GripVertical,
    },
    {
      id: 'smart-rules',
      title: 'Smart Collection Rules',
      description:
        'Smart and automated collections with custom rules and instant sync across your store.',
      icon: Sparkles,
    },
    {
      id: 'widget',
      title: 'Subcategory Widget',
      description:
        'Add subcategories directly on collection pages with a fully customizable widget.',
      icon: LayoutGrid,
    },
    {
      id: 'breadcrumbs',
      title: 'Dynamic Breadcrumbs',
      description:
        'Auto-generated breadcrumbs that reflect your nested structure and improve SEO indexing.',
      icon: Route,
    },
  ],
  reviews: [
    {
      id: 'olivy',
      rating: 5,
      date: 'November 9, 2025',
      store: 'www.olivy.ro',
      country: 'Romania',
      usage: '9 days using the app',
      text: 'We use this app on our website. It makes it easy to create subcategories. The rules to have products automatically added to subcategories are straightforward.',
    },
    {
      id: 'ready-desks',
      rating: 5,
      date: 'August 1, 2025',
      store: 'Ready Desks',
      country: 'United States',
      usage: '1 day using the app',
      text: 'App is does exactly what it says. A much easier way to create a hierarchy of collections to make navigation for customers much easier. I had some issues on installation and support was fantastic. Highly recommend this app and developer.',
    },
    {
      id: 'radne',
      rating: 5,
      date: 'August 27, 2025',
      store: 'Radne',
      country: 'Sweden',
      usage: '1 day using the app',
      text: 'This is just what you need to create sub collections. Very good support. I asked for a change and got it within 1 hour.',
      exampleUrl:
        'https://radne.com/collections/karting-motordelar-kringutrustning-rotax-max-125-dd2',
    },
  ],
  highlights: [
    'Works with Shopify Admin',
    'English language support',
    'Launched July 17, 2025',
    'Built by Ananta One',
  ],
};
