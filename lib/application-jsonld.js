// JSON-LD for the application decision pages: WebPage + BreadcrumbList (+ FAQPage
// when the page has FAQ items). Every string mirrors what is rendered in the body.
import { UPDATED } from '../data/updated';

const SITE = 'https://veryaquafaba.com';
const LANG = { en: 'en-GB', de: 'de-DE', fr: 'fr-FR', nl: 'nl-NL', es: 'es-ES' };

// The brand as one entity that every page names as its publisher (16 December 2026, for AI answers and search engines
// that cite a source by its publisher and date). Only facts the site already shows: the header logo, the footer
// socials, the award, the company and the orders address of the footer (data/site.js).
export const ORG_ID = `${SITE}/#organization`;
export const ORGANIZATION = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'VERY AQUAFABA',
  url: SITE,
  logo: `${SITE}/wp-content/uploads/2025/09/THEVERYFOOD_LOGO.svg`,
  sameAs: ['https://www.linkedin.com/company/very-food-company/', 'https://www.instagram.com/theveryfood.co/'],
  award: 'Sirha Europain Awards, Sirha Bake & Snack 2024',
  parentOrganization: { '@type': 'Organization', name: 'Maison Médelys', address: { '@type': 'PostalAddress', addressLocality: 'Rungis', addressCountry: 'FR' } },
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: 'orders@theveryfood.co' },
};
const publisher = { '@id': ORG_ID };

// `type` lets an index page declare itself a CollectionPage (set-2 applications index).
export function applicationJsonLd(content, { type = 'WebPage' } = {}) {
  const url = `${SITE}${content.route}`;
  const graph = [
    {
      '@type': type,
      '@id': url,
      url,
      name: content.seo.title,
      description: content.seo.description,
      inLanguage: LANG[content.locale] || content.locale,
      dateModified: content.updated || UPDATED,
      publisher,
      ...(content.seo.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}${content.seo.image}` } } : {}),
      isPartOf: { '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE, name: 'VERY AQUAFABA' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: content.breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: `${SITE}${b.href}`,
      })),
    },
  ];
  if (content.faq?.items?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: content.faq.items.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

// The pages whose template writes no WebPage of its own (homes, Products, "what is aquafaba", the recipe hubs and
// recipes, the Resources hubs, the tools index): the same dated WebPage, invisible, nothing on the page changes. The
// homes also declare the WebSite. Every page is dated with the day of the deploy, as the visible "Updated" line is.
export function basicPageJsonLd({ route, locale, title, description, image, home = false }) {
  const url = `${SITE}${route}`;
  const graph = [{
    '@type': 'WebPage',
    '@id': url,
    url,
    ...(title ? { name: title } : {}),
    ...(description ? { description } : {}),
    inLanguage: LANG[locale] || locale,
    dateModified: UPDATED,
    publisher,
    ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}${image}` } } : {}),
    isPartOf: { '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE, name: 'VERY AQUAFABA' },
  }];
  if (home) graph.push({ '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE, name: 'VERY AQUAFABA', inLanguage: LANG[locale] || locale, publisher });
  return { '@context': 'https://schema.org', '@graph': graph };
}

// Recipe markup for the original recipes (December 2026), built only from what the page shows: the title,
// the photo, the ingredient list and the numbered method under it. A page without photo or method gets none.
// No dashes (client rule): a range in words ("10 to 15"), any other dash a comma; a bold step name ends with a colon.
const RANGE = { en: 'to', fr: 'à', de: 'bis', nl: 'tot', es: 'a' };
const plainText = (html, locale) => html
  .replace(/^(<li[^>]*>)\s*<strong>([^<]*?[^:.!?\s])\s*<\/strong>(?!\s*[:.!?])/, '$1$2:')
  .replace(/<[^>]+>/g, ' ')
  .replace(/(\d)\s*[\u2013\u2014-]\s*(?=\d)/g, `$1 ${RANGE[locale] || 'to'} `)
  .replace(/\s*[\u2013\u2014]\s*/g, ', ')
  .replace(/\s+/g, ' ').trim();
const listItems = (html, tag, locale) => (html.match(new RegExp(`<${tag}[^>]*>[\\s\\S]*?</${tag}>`))?.[0].match(/<li[^>]*>[\s\S]*?<\/li>/g) || []).map((li) => plainText(li, locale));
export function originalRecipeJsonLd(route, content, description) {
  const sections = content.sections || [];
  const method = sections.findIndex((s) => /<ol/.test(s.html || ''));
  const ingredients = sections[method - 1];
  if (!content.heroImage || method < 1 || !/<ul/.test(ingredients?.html || '')) return null;
  const url = `${SITE}${route}`;
  const recipeYield = ingredients.title?.match(/\(([^)]+)\)/)?.[1];
  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    '@id': `${url}#recipe`,
    name: content.hero.title,
    ...(description ? { description } : {}),
    image: [`${SITE}${content.heroImage}`],
    url,
    inLanguage: LANG[content.locale] || content.locale,
    dateModified: UPDATED,
    publisher,
    mainEntityOfPage: url,
    ...(recipeYield ? { recipeYield } : {}),
    recipeIngredient: listItems(ingredients.html, 'ul', content.locale),
    recipeInstructions: listItems(sections[method].html, 'ol', content.locale).map((text) => ({ '@type': 'HowToStep', text })),
  };
}

// Safe inline serialisation for <script type="application/ld+json">.
export const jsonLdHtml = (data) => JSON.stringify(data).replace(/</g, '\\u003c');
