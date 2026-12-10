// JSON-LD for the application decision pages: WebPage + BreadcrumbList (+ FAQPage
// when the page has FAQ items). Every string mirrors what is rendered in the body.
const SITE = 'https://veryaquafaba.com';
const LANG = { en: 'en-GB', de: 'de-DE', fr: 'fr-FR', nl: 'nl-NL', es: 'es-ES' };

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
      dateModified: content.updated,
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
    mainEntityOfPage: url,
    ...(recipeYield ? { recipeYield } : {}),
    recipeIngredient: listItems(ingredients.html, 'ul', content.locale),
    recipeInstructions: listItems(sections[method].html, 'ol', content.locale).map((text) => ({ '@type': 'HowToStep', text })),
  };
}

// Safe inline serialisation for <script type="application/ld+json">.
export const jsonLdHtml = (data) => JSON.stringify(data).replace(/</g, '\\u003c');
