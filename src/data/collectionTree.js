import { GripVertical, Layers, LayoutGrid, Route, Search } from 'lucide-react';
import { EXTERNAL_LINKS } from '@/constants/links';

export const collectionTreeApp = {
  name: 'Collection Tree',
  fullName: 'Collection Tree: Discover',
  tagline:
    'Organize collections, simplify product discovery, and help shoppers navigate nested subcategories.',
  description:
    'Collection Tree helps Shopify merchants organize collections and improve product discovery. Create nested collection hierarchies with subcategories, dynamic breadcrumbs, and visual navigation widgets. Let shoppers browse subcategories and search for products within collections using Search Within Collection.',
  appStoreUrl: EXTERNAL_LINKS.shopifyAppStore.collectionTree,
  rating: 4.7,
  reviewCount: 9,
  pricing: {
    plan: 'Basic',
    price: '$5.99',
    interval: '/ month',
    trial: '7-day free trial',
    billingNote: 'All charges are billed in USD every 30 days.',
    features: [
      'Unlimited Subcategories',
      'Search Within Collections',
      'Dynamic Breadcrumb Navigation',
      'Visual Subcategory Widgets',
      'Drag & Drop Subcategory Sorting',
      'Customizable Navigation Widgets',
      'Works with Shopify 2.0 Themes',
    ],
  },
  features: [
    {
      id: 'nested',
      title: 'Unlimited Nested Subcollections',
      description:
        'Create unlimited nested subcollections with simple parent-child mapping for catalogs of any size.',
      icon: Layers,
    },
    {
      id: 'widget',
      title: 'Visual Subcategory Widgets',
      description:
        'Add visual subcategories to collection pages with customizable layouts that match your brand.',
      icon: LayoutGrid,
    },
    {
      id: 'search',
      title: 'Search Within Collections',
      description:
        'Help customers find products faster with search scoped to the collection they are browsing.',
      icon: Search,
    },
    {
      id: 'breadcrumbs',
      title: 'Dynamic Breadcrumb Navigation',
      description:
        'Auto-generated breadcrumbs reflect your nested hierarchy and improve browsing and internal linking.',
      icon: Route,
    },
    {
      id: 'drag-drop',
      title: 'Drag & Drop Subcategory Sorting',
      description:
        'Reorder subcategories visually in admin. No code required.',
      icon: GripVertical,
    },
  ],
  reviews: [
    {
      id: 'audigear',
      rating: 5,
      date: 'August 14, 2026',
      store: 'AudiGear.com',
      country: 'United States',
      usage: '17 days using the app',
      text: 'We installed the app a week ago and are amazed what a difference this makes. Adding subcategories brings a level of professionalism to our store. Customers can now filter their searches and find products so much more quickly. When we asked for support, the staff is fast to respond and make presentation adjustments fast. They are a talented group, and this app has been wonderful.',
    },
    {
      id: 'macht-automotive',
      rating: 5,
      date: 'August 15, 2026',
      store: 'Macht Automotive',
      country: 'Mexico',
      usage: '7 months using the app',
      text: "I really like the app. They helped me design the layout to make my store's website more dynamic and easier for my users to navigate. I highly recommend it.",
    },
    {
      id: 'tracto-partes',
      rating: 5,
      date: 'October 21, 2026',
      store: 'Tracto Partes Martínez',
      country: 'Mexico',
      usage: '8 days using the app',
      text: "I really appreciate the attention Aadarsh has given me; this is the second time he's helped me improve the navigation on our pages. I'm thrilled that he's even helped improve the user experience for my clients. I highly recommend this app.",
    },
  ],
  highlights: [
    'Works with Shopify Admin',
    'English language support',
    'Compatible with Shopify 2.0 themes including Horizon',
    'Launched July 17, 2025',
    'Built by Ananta One · Pune, MH, IN',
  ],
};