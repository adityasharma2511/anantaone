import { ROUTES } from '@/constants/routes';
import { EXTERNAL_LINKS } from '@/constants/links';
import { collectionTreeApp } from '@/data/collectionTree';
import { publishedShopifyApps } from '@/data/products';
import { SITE, absoluteUrl } from '@/constants/site';

function breadcrumbList(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function collectionTreeSoftwareApplication() {
  return {
    '@type': 'SoftwareApplication',
    '@id': absoluteUrl(`${ROUTES.collectionTree}#app`),
    name: collectionTreeApp.fullName,
    alternateName: collectionTreeApp.name,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Shopify App',
    operatingSystem: 'Shopify',
    description: collectionTreeApp.description,
    url: absoluteUrl(ROUTES.collectionTree),
    downloadUrl: collectionTreeApp.appStoreUrl,
    installUrl: collectionTreeApp.appStoreUrl,
    screenshot: SITE.defaultImage,
    featureList: collectionTreeApp.pricing.features,
    offers: {
      '@type': 'Offer',
      price: '5.99',
      priceCurrency: 'USD',
      priceValidUntil: '2027-12-31',
      availability: 'https://schema.org/InStock',
      url: collectionTreeApp.appStoreUrl,
      description: collectionTreeApp.pricing.trial,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(collectionTreeApp.rating),
      reviewCount: String(collectionTreeApp.reviewCount),
      bestRating: '5',
      worstRating: '1',
    },
    author: {
      '@type': 'Organization',
      '@id': SITE.organizationId,
      name: SITE.name,
      url: SITE.url,
    },
    publisher: {
      '@type': 'Organization',
      '@id': SITE.organizationId,
      name: SITE.name,
      url: SITE.url,
    },
  };
}

const homeSeo = {
  title: 'Shopify Development & AI Automation Agency | Ananta One',
  description:
    'Ananta One is a Shopify development agency specializing in custom apps, store builds, migrations, and AI automation for ecommerce businesses worldwide.',
  keywords:
    'Shopify development, Shopify agency, custom Shopify apps, AI automation, ecommerce development, Ananta One',
  canonical: absoluteUrl(ROUTES.home),
  image: SITE.defaultImage,
  imageAlt: SITE.defaultImageAlt,
  ogType: 'website',
  jsonLd: null,
};

const shopifySeo = {
  title: 'Shopify Apps by Ananta One | Collection Tree & More',
  description:
    'Explore Shopify apps built by Ananta One — including Collection Tree for nested subcollections, drag-and-drop sorting, smart collection rules, and SEO-friendly breadcrumbs.',
  keywords:
    'Shopify apps, Ananta One apps, Collection Tree Shopify app, Shopify subcategories, Shopify collection management',
  canonical: absoluteUrl(ROUTES.shopify),
  image: SITE.defaultImage,
  imageAlt: 'Ananta One Shopify apps',
  ogType: 'website',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': absoluteUrl(`${ROUTES.shopify}#webpage`),
        url: absoluteUrl(ROUTES.shopify),
        name: 'Shopify Apps by Ananta One',
        description:
          'Explore Shopify apps built by Ananta One for collection management, navigation, and merchant productivity.',
        isPartOf: { '@id': SITE.websiteId },
        about: { '@id': SITE.organizationId },
        inLanguage: 'en-IN',
        breadcrumb: { '@id': absoluteUrl(`${ROUTES.shopify}#breadcrumb`) },
      },
      {
        ...breadcrumbList([
          { name: 'Home', path: ROUTES.home },
          { name: 'Shopify Apps', path: ROUTES.shopify },
        ]),
        '@id': absoluteUrl(`${ROUTES.shopify}#breadcrumb`),
      },
      {
        '@type': 'ItemList',
        '@id': absoluteUrl(`${ROUTES.shopify}#applist`),
        name: 'Shopify Apps by Ananta One',
        numberOfItems: publishedShopifyApps.length,
        itemListElement: publishedShopifyApps.map((app, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: app.detailPath ? absoluteUrl(app.detailPath) : app.appStoreUrl,
          name: app.name,
          item: app.detailPath
            ? { '@id': absoluteUrl(`${app.detailPath}#app`) }
            : {
                '@type': 'SoftwareApplication',
                name: app.name,
                url: app.appStoreUrl,
              },
        })),
      },
      collectionTreeSoftwareApplication(),
    ],
  },
};

const collectionTreeSeo = {
  title: 'Collection Tree — Shopify Subcategory App | Ananta One',
  description: `${collectionTreeApp.tagline} Rated ${collectionTreeApp.rating}/5 on the Shopify App Store. $5.99/month with a 7-day free trial.`,
  keywords:
    'Collection Tree, Shopify subcategories, nested collections Shopify, collection breadcrumbs, Shopify collection hierarchy, subcollection app',
  canonical: absoluteUrl(ROUTES.collectionTree),
  image: SITE.defaultImage,
  imageAlt: 'Collection Tree Shopify app by Ananta One',
  ogType: 'website',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': absoluteUrl(`${ROUTES.collectionTree}#webpage`),
        url: absoluteUrl(ROUTES.collectionTree),
        name: 'Collection Tree — Shopify Subcategory App | Ananta One',
        description: collectionTreeApp.description,
        isPartOf: { '@id': SITE.websiteId },
        about: { '@id': absoluteUrl(`${ROUTES.collectionTree}#app`) },
        inLanguage: 'en-IN',
        breadcrumb: { '@id': absoluteUrl(`${ROUTES.collectionTree}#breadcrumb`) },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: SITE.defaultImage,
        },
      },
      {
        ...breadcrumbList([
          { name: 'Home', path: ROUTES.home },
          { name: 'Shopify Apps', path: ROUTES.shopify },
          { name: collectionTreeApp.name, path: ROUTES.collectionTree },
        ]),
        '@id': absoluteUrl(`${ROUTES.collectionTree}#breadcrumb`),
      },
      collectionTreeSoftwareApplication(),
      {
        '@type': 'Product',
        '@id': absoluteUrl(`${ROUTES.collectionTree}#product`),
        name: collectionTreeApp.fullName,
        description: collectionTreeApp.description,
        brand: {
          '@type': 'Brand',
          name: SITE.name,
        },
        url: absoluteUrl(ROUTES.collectionTree),
        image: SITE.defaultImage,
        offers: {
          '@type': 'Offer',
          price: '5.99',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: EXTERNAL_LINKS.shopifyAppStore.collectionTree,
          seller: {
            '@type': 'Organization',
            '@id': SITE.organizationId,
            name: SITE.name,
          },
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: String(collectionTreeApp.rating),
          reviewCount: String(collectionTreeApp.reviewCount),
          bestRating: '5',
          worstRating: '1',
        },
      },
    ],
  },
};

export const PAGE_SEO = {
  home: homeSeo,
  shopify: shopifySeo,
  collectionTree: collectionTreeSeo,
};
