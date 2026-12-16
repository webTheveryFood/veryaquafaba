import { pageRegistry, getTranslations, isPublicPage } from '../lib/page-registry';
import { getNativePage } from '../data/native-pages';
import { UPDATED } from '../data/updated';

// Native sitemap (served at /sitemap.xml): every public page with absolute URLs + hreflang alternates
// (x-default = EN), Spanish included since 16 December 2026; 404 / under-construction utility pages are not listed.
// lastmod is the update date of the page and its JSON-LD dateModified: the day of the deploy (data/updated.js), on every
// page since 16 December 2026 (Esteban: every page dated, so search engines and AI answers see it current).
const SITE = 'https://veryaquafaba.com';
const abs = (route) => `${SITE}${route}`;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export default function sitemap() {
  return pageRegistry
    .filter((page) => isPublicPage(page) && page.type !== 'utility')
    .map((page) => {
      const languages = Object.fromEntries(
        Object.entries(getTranslations(page)).map(([locale, route]) => [locale, abs(route)])
      );
      if (languages.en) languages['x-default'] = languages.en;
      const updated = getNativePage(page.route)?.updated;
      return {
        url: abs(page.route),
        lastModified: ISO_DATE.test(updated || '') ? updated : UPDATED,
        alternates: Object.keys(languages).length > 2 ? { languages } : undefined,
      };
    });
}
