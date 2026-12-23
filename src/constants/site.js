export const SITE = {
  url: 'https://anantaone.in',
  name: 'Ananta One',
  tagline: 'One Problem. Infinite Solutions.',
  email: 'experts@anantaone.in',
  defaultImage: 'https://anantaone.in/og-image.png',
  defaultImageAlt: 'Ananta One software development agency',
  twitter: '@anantaone',
  locale: 'en_IN',
  organizationId: 'https://anantaone.in/#organization',
  websiteId: 'https://anantaone.in/#website',
};

/** Homepage SERP copy — keep in sync with index.html <title> and meta description */
export const HOME_SEO = {
  title: 'Custom Software Development Agency | Ananta One',
  description:
    'Ananta One is a software development agency for custom web apps, API integrations, CRM systems, and WordPress. Shopify ecommerce and in-house products like Collection Tree. Worldwide.',
  keywords:
    'software development agency, custom software development, API integrations, CRM development, WordPress development, Shopify development, ecommerce software, Collection Tree, Ananta One',
};

export function absoluteUrl(path) {
  return `${SITE.url}${path}`;
}
