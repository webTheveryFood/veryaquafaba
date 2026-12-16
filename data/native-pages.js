import { homeEn } from './pages/home.en';
import { homeEs } from './pages/home.es';
import { homeDe } from './pages/home.de';
import { homeFr } from './pages/home.fr';
import { homeNl } from './pages/home.nl';
import { buyEn } from './pages/buy.en';
import { buyDe } from './pages/buy.de';
import { buyFr } from './pages/buy.fr';
import { buyNl } from './pages/buy.nl';
import { buyEs } from './pages/buy.es';
import { recipesIndexEn } from './pages/recipes-index.en';
import { recipesIndexDe } from './pages/recipes-index.de';
import { recipesIndexFr } from './pages/recipes-index.fr';
import { recipesIndexNl } from './pages/recipes-index.nl';
import { recipesIndexEs } from './pages/recipes-index.es';
import { spanishNativePages } from './pages/es.site';
import { contentPages } from './pages/content-pages';
import { applicationPages } from './applications';
import { resourcesPages, toolsPages } from './resources/hub.js';
import { applicationIndexPages } from './resources/application-index';
import { applicationChildPages } from './resources/children';
import { topicPages } from './resources/topics';
import { cocktailPages } from './resources/cocktails';
import { bakeryPages } from './resources/bakeries';
import { novexpPages, addWordLinks } from './resources/novexp';
import { getPageModel, getTranslations } from '../lib/page-registry';
import { SECTION_ROOTS } from './applications/routes';
import { addNovexpLinks } from './resources/novexp-links.js';
import { addInTextLinks } from './resources/in-text-links.js';

// Structured native/programmatic pages live here. Existing frozen WordPress
// routes that do not need bespoke data are still rendered by React through
// SnapshotPageTemplate; data/legacy-routes.json is intentionally empty.

export const nativePages = {
  '/': homeEn,
  '/buy-aquafaba/': buyEn,
  '/de/aquafaba-kaufen/': buyDe,
  '/fr/acheter-aquafaba/': buyFr,
  '/nl/aquafaba-kopen/': buyNl,
  '/es/': homeEs,
  '/es/comprar-aquafaba/': buyEs,
  '/de/was-ist-aquafaba/': homeDe,
  '/fr/qu-est-ce-que-laquafaba/': homeFr,
  '/nl/wat-is-aquafaba/': homeNl,
  '/aquafaba-recipes/': recipesIndexEn,
  '/de/rezepte/': recipesIndexDe,
  '/fr/aquafaba-recettes/': recipesIndexFr,
  '/nl/aquafaba-recepten/': recipesIndexNl,
  '/es/recetas-de-aquafaba/': recipesIndexEs,
  ...spanishNativePages,
  ...contentPages,
  ...applicationPages,
  ...resourcesPages,
  ...toolsPages,
  ...applicationIndexPages,
  ...applicationChildPages,
  ...topicPages,
  ...cocktailPages,
  ...bakeryPages,
  ...novexpPages,
};

// Spanish (16 December 2026): the translated texts keep the English links; each one goes to its Spanish page where there
// is one (the registry pairs them), else it stays on the English page; the buying pages by country, which list shops,
// go to the Spanish ordering page instead (no shop in Spanish, Esteban 10 December 2026). A range after "entre" takes "y" in Spanish
// ("entre 2 y 6 °C"), while RANGE_WORDS.es gives "a" for the others ("3 a 4 días"). The chrome (menu, switcher, footer)
// is the language's own and is left alone. In place: other modules hold these objects (recipe-product-cta.js).
const SPANISH = new Map();
const spanishHref = (href) => {
  if (!SPANISH.has(href)) {
    const [path, hash = ''] = href.split(/(?=#)/);
    const es = getTranslations(getPageModel(path)).es || (path.startsWith(SECTION_ROOTS['where-to-buy'].en) ? SECTION_ROOTS['where-to-buy'].es : path);
    SPANISH.set(href, es + (es === path ? hash : ''));
  }
  return SPANISH.get(href);
};
const CHROME_KEYS = new Set(['languages', 'navigation', 'footer']);
function toSpanish(o) {
  for (const [k, v] of Object.entries(o)) {
    if (CHROME_KEYS.has(k)) continue;
    if (typeof v === 'string') {
      o[k] = k === 'href' && v.startsWith('/')
        ? spanishHref(v)
        : v.replace(/href="(\/[^"]*)"/g, (_, h) => `href="${spanishHref(h)}"`).replace(/\bentre ((?:<b>)?\d+(?:,\d+)?) a (\d)/g, 'entre $1 y $2');
    } else if (v && typeof v === 'object') toSpanish(v);
  }
}
for (const [route, page] of Object.entries(nativePages)) if (route.startsWith('/es/')) toSpanish(page);

// The English pages closest to each November expansion page link it in their Go further list.
addNovexpLinks(nativePages);

// The words that name one of our pages or our network link to it on every page under Resources.
addWordLinks(nativePages);

// Links toward the pages not yet indexed, on words their neighbours already say (in-text-links.js).
addInTextLinks(nativePages);

export function getNativePage(route) {
  return nativePages[route] || null;
}

export function getNativeStaticParams() {
  return Object.keys(nativePages).map((route) => ({
    path: route === '/' ? [] : route.split('/').filter(Boolean),
  }));
}
