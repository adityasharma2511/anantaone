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
  title: 'Software Development Agency | Custom Apps & Integrations | Ananta One',
  description:
    'Ananta One is a software development agency for custom web apps, API integrations, CRM systems, and WordPress. We also build ecommerce products. Partner with us to design, build, and scale.',
  keywords:
    'software development agency, custom software development, web application development, API integrations, CRM development, WordPress development, custom ecommerce software, Ananta One',
  canonical: absoluteUrl(ROUTES.home),
  image: SITE.defaultImage,
  imageAlt: 'Ananta One software development agency',
  ogType: 'website',
  jsonLd: null,
};

const shopifySeo = {
  title: 'Our Products | Software Built by Ananta One',
  description:
    'Explore software products engineered by Ananta One: in-house apps in production, starting with Collection Tree for Shopify merchants and complex catalogs.',
  keywords:
    'Ananta One software products, custom software company, Collection Tree app, in-house software development, ecommerce software products',
  canonical: absoluteUrl(ROUTES.shopify),
  image: SITE.defaultImage,
  imageAlt: 'Software products by Ananta One',
  ogType: 'website',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': absoluteUrl(`${ROUTES.shopify}#webpage`),
        url: absoluteUrl(ROUTES.shopify),
        name: 'Our Products | Software Built by Ananta One',
        description:
          'In-house software products from Ananta One, including Collection Tree for collection hierarchies, discovery, and storefront navigation.',
        isPartOf: { '@id': SITE.websiteId },
        about: { '@id': SITE.organizationId },
        inLanguage: 'en-IN',
        breadcrumb: { '@id': absoluteUrl(`${ROUTES.shopify}#breadcrumb`) },
      },
      {
        ...breadcrumbList([
          { name: 'Home', path: ROUTES.home },
          { name: 'Products', path: ROUTES.shopify },
        ]),
        '@id': absoluteUrl(`${ROUTES.shopify}#breadcrumb`),
      },
      {
        '@type': 'ItemList',
        '@id': absoluteUrl(`${ROUTES.shopify}#applist`),
        name: 'Software products by Ananta One',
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
  title: 'Collection Tree: Discover | Product by Ananta One',
  description: `${collectionTreeApp.tagline} A software product by Ananta One. ${collectionTreeApp.rating}/5 (${collectionTreeApp.reviewCount} App Store reviews). From $5.99/mo with a 7-day free trial.`,
  keywords:
    'Collection Tree Discover, Ananta One product, nested collections app, search within collection, collection navigation software',
  canonical: absoluteUrl(ROUTES.collectionTree),
  image: SITE.defaultImage,
  imageAlt: 'Collection Tree product by Ananta One software agency',
  ogType: 'website',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': absoluteUrl(`${ROUTES.collectionTree}#webpage`),
        url: absoluteUrl(ROUTES.collectionTree),
        name: 'Collection Tree: Discover | Product by Ananta One',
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
          { name: 'Products', path: ROUTES.shopify },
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

const contactSeo = {
  title: 'Contact & Project Enquiry | Ananta One',
  description:
    'Tell Ananta One about your software project: custom development, integrations, CRM, WordPress, or ecommerce. Submit an enquiry and our team will respond shortly.',
  keywords:
    'contact Ananta One, software development enquiry, project consultation, custom software quote, Ananta One contact',
  canonical: absoluteUrl(ROUTES.contact),
  image: SITE.defaultImage,
  imageAlt: 'Contact Ananta One software development agency',
  ogType: 'website',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': absoluteUrl(`${ROUTES.contact}#webpage`),
    url: absoluteUrl(ROUTES.contact),
    name: 'Contact Ananta One',
    description:
      'Submit a project enquiry to Ananta One for custom software development, API integrations, CRM, WordPress, and ecommerce solutions.',
    isPartOf: { '@id': SITE.websiteId },
    about: { '@id': SITE.organizationId },
    inLanguage: 'en-IN',
  },
};

export const PAGE_SEO = {
  home: homeSeo,
  shopify: shopifySeo,
  collectionTree: collectionTreeSeo,
  contact: contactSeo,
};
