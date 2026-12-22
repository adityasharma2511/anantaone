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

export function absoluteUrl(path) {
  return `${SITE.url}${path}`;
}
