import { useEffect } from 'react';
import { PAGE_SEO } from '@/constants/seo';

const PAGE_JSON_LD_ID = 'page-json-ld';

function upsertMeta(attribute, key, content) {
  if (!content) return;

  const selector =
    attribute === 'property'
      ? `meta[property="${key}"]`
      : `meta[name="${key}"]`;

  let element = document.querySelector(selector);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function upsertCanonical(href) {
  let element = document.querySelector('link[rel="canonical"]');

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }

  element.setAttribute('href', href);
}

function upsertJsonLd(data) {
  let element = document.getElementById(PAGE_JSON_LD_ID);

  if (!data) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement('script');
    element.type = 'application/ld+json';
    element.id = PAGE_JSON_LD_ID;
    document.head.appendChild(element);
  }

  element.textContent = JSON.stringify(data);
}

export function PageSeo({ page }) {
  const config = PAGE_SEO[page];

  useEffect(() => {
    if (!config) return undefined;

    document.title = config.title;

    upsertMeta('name', 'description', config.description);
    upsertMeta('name', 'keywords', config.keywords);
    upsertMeta('name', 'robots', 'index, follow');
    upsertCanonical(config.canonical);

    upsertMeta('property', 'og:type', config.ogType || 'website');
    upsertMeta('property', 'og:site_name', 'Ananta One');
    upsertMeta('property', 'og:title', config.title);
    upsertMeta('property', 'og:description', config.description);
    upsertMeta('property', 'og:url', config.canonical);
    upsertMeta('property', 'og:image', config.image);
    upsertMeta('property', 'og:image:alt', config.imageAlt);
    upsertMeta('property', 'og:locale', 'en_IN');

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:site', '@anantaone');
    upsertMeta('name', 'twitter:title', config.title);
    upsertMeta('name', 'twitter:description', config.description);
    upsertMeta('name', 'twitter:image', config.image);

    upsertJsonLd(config.jsonLd);

    return () => {
      document.getElementById(PAGE_JSON_LD_ID)?.remove();
    };
  }, [config, page]);

  return null;
}
