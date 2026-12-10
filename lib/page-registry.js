import routes from '../data/routes.json';
import { BAKERY_ROUTE_KEYS, BAKERY_CHILD_KEYS } from '../data/resources/bakeries-routes.js';
import { NOVEXP_ROUTE_KEYS } from '../data/resources/novexp-routes.js';
import { spanishRouteSources } from '../data/spanish-routes';
import { ES_HUB, ES_PUBLIC } from '../data/resources/es-routes.js';
import { APPLICATION_ROOTS, APPLICATION_ALIASES, CHILD_ALIASES, RESOURCES_ROOTS, TOOLS_ROOTS, SECTION_ROOTS, TOPIC_ALIASES, COCKTAIL_ALIASES, cocktailsRoot } from '../data/applications/routes';

const RESOURCES_ROUTES = new Set([...Object.values(RESOURCES_ROOTS), ...Object.values(TOOLS_ROOTS)]);

const RECIPE_ROOTS = {
  en: '/aquafaba-recipes/',
  fr: '/fr/aquafaba-recettes/',
  de: '/de/rezepte/',
  nl: '/nl/aquafaba-recepten/',
  es: '/es/recetas-de-aquafaba/',
};

const BUY_ROUTES = new Set([
  '/buy-aquafaba/',
  '/fr/acheter-aquafaba/',
  '/de/aquafaba-kaufen/',
  '/nl/aquafaba-kopen/',
  '/es/comprar-aquafaba/',
]);

const ABOUT_ROUTES = new Set([
  '/fr/qu-est-ce-que-laquafaba/',
  '/de/was-ist-aquafaba/',
  '/nl/wat-is-aquafaba/',
  '/es/',
]);

const LEGAL_HINTS = [
  'privacy',
  'politique-de-confidentialite',
  'datenschutzrichtlinie',
  'privacybeleid',
  'politica-de-privacidad',
  'terms-of-use',
  'terminos-de-uso',
  'mentions-legales',
  'impressum',
  'colofon',
  'aviso-legal',
];

const UTILITY_HINTS = [
  '404-',
  'under-construction',
  'enconstruction',
  'imaufbau',
  'onder-constructie',
  'en-construccion',
];

function localeForRoute(route) {
  if (route.startsWith('/es/')) return 'es';
  if (route.startsWith('/fr/')) return 'fr';
  if (route.startsWith('/de/')) return 'de';
  if (route.startsWith('/nl/')) return 'nl';
  return 'en';
}

function slugForRoute(route) {
  if (route === '/') return 'home';
  return route.split('/').filter(Boolean).at(-1) || 'home';
}

function typeForRoute(route, locale) {
  if (BAKERY_ROUTE_KEYS[route]) return BAKERY_CHILD_KEYS.has(BAKERY_ROUTE_KEYS[route]) ? 'editorial-child' : 'editorial';
  // November expansion (English only): editorial pages too, rendered by the topic template.
  if (NOVEXP_ROUTE_KEYS[route]) return 'editorial';
  if (route === '/') return 'home';
  if (ABOUT_ROUTES.has(route)) return 'about';
  if (BUY_ROUTES.has(route)) return 'buy';
  const recipeRoot = RECIPE_ROOTS[locale];
  if (recipeRoot && route === recipeRoot) return 'recipe-index';
  if (recipeRoot && route.startsWith(recipeRoot)) return 'recipe';
  // The Spanish hub is the Resources hub of the Spanish pilot (es-routes.js).
  if (RESOURCES_ROUTES.has(route) || route === ES_HUB) return 'resources';
  const appRoot = APPLICATION_ROOTS[locale];
  // Cocktail expansion: a cocktail guide or question page under the cocktails guide, and the
  // children of a cocktail guide. Typed before the application rule below, which would read
  // them as children of the cocktails guide; that guide's own children are not in the aliases.
  if (appRoot && route.startsWith(cocktailsRoot(locale))) {
    const rest = route.slice(cocktailsRoot(locale).length).split('/').filter(Boolean);
    if (rest.length && COCKTAIL_ALIASES[rest[0]]) return rest.length > 1 ? 'cocktail-child' : 'cocktail';
  }
  // /resources/applications/ is the index; one segment below it a guide; two, a child
  // (quantity calculator, process sheet) of that guide.
  if (appRoot && route === appRoot) return 'application-index';
  if (appRoot && route.startsWith(appRoot)) return route.slice(appRoot.length).split('/').filter(Boolean).length > 1 ? 'application-child' : 'application';
  // Set-2 sections (professionals, reference, egg substitutes, where to buy): the root is
  // the section's pillar page, one segment below it a topic page.
  for (const roots of Object.values(SECTION_ROOTS)) {
    const root = roots[locale];
    if (root && route === root) return 'topic-index';
    if (root && route.startsWith(root)) return 'topic';
  }
  if (LEGAL_HINTS.some((hint) => route.includes(hint))) return 'legal';
  if (UTILITY_HINTS.some((hint) => route.includes(hint))) return 'utility';
  return 'generic';
}

function legalTranslationKey(route) {
  const slug = slugForRoute(route);
  const privacy = new Set([
    'privacy-policy',
    'politique-de-confidentialite',
    'datenschutzrichtlinie',
    'privacybeleid',
    'politica-de-privacidad',
  ]);
  const legal = new Set(['terms-of-use', 'mentions-legales', 'impressum', 'colofon', 'terminos-de-uso', 'aviso-legal']);
  if (privacy.has(slug)) return 'legal:privacy';
  if (legal.has(slug)) return 'legal:terms';
  return `legal:${slug}`;
}

function utilityTranslationKey(route) {
  const slug = slugForRoute(route);
  if (slug.startsWith('404-')) return 'utility:404';
  return 'utility:under-construction';
}

function translationKey(route, type) {
  if (NOVEXP_ROUTE_KEYS[route]) return `editorial:novexp:${NOVEXP_ROUTE_KEYS[route]}`;
  if (type === 'editorial' || type === 'editorial-child') return `editorial:bakeries:${BAKERY_ROUTE_KEYS[route]}`;
  if (type === 'home' || type === 'about') return 'about-aquafaba';
  if (type === 'buy') return 'buy-aquafaba';
  if (type === 'recipe-index') return 'recipes-index';
  if (type === 'resources') return Object.values(TOOLS_ROOTS).includes(route) ? 'resources:tools' : 'resources';
  if (type === 'legal') return legalTranslationKey(route);
  if (type === 'utility') return utilityTranslationKey(route);
  // Application guides: localized slug (baiser) -> canonical key (meringue).
  if (type === 'application') {
    const slug = slugForRoute(route);
    return `application:${APPLICATION_ALIASES[slug] || slug}`;
  }
  if (type === 'application-index') return 'application-index';
  if (type === 'topic-index' || type === 'topic') {
    const locale = localeForRoute(route);
    const section = Object.keys(SECTION_ROOTS).find((s) => route.startsWith(SECTION_ROOTS[s][locale]));
    if (type === 'topic-index') return `topic-index:${section}`;
    const slug = slugForRoute(route);
    // Where-to-buy leaves are countries, grouped by country (data/resources/stockists.js sets the slug).
    return `topic:${section}:${TOPIC_ALIASES[section]?.[slug] || slug}`;
  }
  if (type === 'cocktail') return `cocktail:${COCKTAIL_ALIASES[slugForRoute(route)]}`;
  if (type === 'cocktail-child') {
    const [cocktail, child] = route.split('/').filter(Boolean).slice(-2);
    return `cocktail-child:${COCKTAIL_ALIASES[cocktail]}:${CHILD_ALIASES[child] || child}`;
  }
  if (type === 'application-child') {
    const [app, child] = route.split('/').filter(Boolean).slice(-2);
    return `application-child:${APPLICATION_ALIASES[app] || app}:${CHILD_ALIASES[child] || child}`;
  }
  if (type !== 'recipe') return `${type}:${slugForRoute(route)}`;

  const slug = slugForRoute(route);
  const aliases = {
    mayonaise: 'mayonnaise',
    mayonesa: 'mayonnaise',
    'mousse-au-chocolat': 'chocolate-mousse',
    chocolademousse: 'chocolate-mousse',
    schokoladenmousse: 'chocolate-mousse',
    'mousse-de-chocolate': 'chocolate-mousse',
    'aquafaba-meringues': 'meringues',
    baiser: 'meringues',
    'ratio-aquafaba-oeuf': 'egg-ratio',
    'hoeveel-staat-gelijk-aan-een-ei': 'egg-ratio',
    'wieviel-entspricht-einem-ei': 'egg-ratio',
    'proporcion-aquafaba-huevo': 'egg-ratio',
    'comment-faire-de-laquafaba': 'how-to-make-aquafaba',
    'hoe-maak-je-aquafaba': 'how-to-make-aquafaba',
    'aquafaba-selber-machen': 'how-to-make-aquafaba',
    'como-hacer-aquafaba': 'how-to-make-aquafaba',
    'comment-conserver-congeler-laquafaba': 'how-to-store-and-freeze-aquafaba',
    'aquafaba-bewaren-invriezen': 'how-to-store-and-freeze-aquafaba',
    'aquafaba-lagern-einfrieren': 'how-to-store-and-freeze-aquafaba',
    'como-conservar-y-congelar-aquafaba': 'how-to-store-and-freeze-aquafaba',
    'comment-utiliser-laquafaba-en-patisserie-et-boulangerie': 'how-to-use-aquafaba-in-baking',
    'hoe-aquafaba-in-het-bakken-gebruiken': 'how-to-use-aquafaba-in-baking',
    'wie-man-aquafaba-beim-backen-verwendet': 'how-to-use-aquafaba-in-baking',
    'como-usar-aquafaba-en-reposteria-y-panaderia': 'how-to-use-aquafaba-in-baking',
    'laquafaba-de-a-a-z': 'aquafaba-101',
    'aquafaba-van-a-tot-z': 'aquafaba-101',
    'aquafaba-von-a-bis-z': 'aquafaba-101',
    'aquafaba-de-la-a-a-la-z': 'aquafaba-101',
  };

  return `recipe:${aliases[slug] || slug}`;
}

export const PROGRAMMATIC_PAGE_TYPES = ['home', 'about', 'buy', 'recipe-index', 'recipe', 'application', 'application-index', 'application-child', 'topic-index', 'topic', 'resources', 'cocktail', 'cocktail-child', 'editorial', 'editorial-child'];

const allRoutes = routes.filter((route, index, array) => array.indexOf(route) === index);

export const pageRegistry = allRoutes.map((route) => {
  const locale = localeForRoute(route);
  const type = typeForRoute(route, locale);
  return {
    route,
    locale,
    type,
    slug: slugForRoute(route),
    sourceRoute: spanishRouteSources[route] || null,
    translationKey: translationKey(route, type),
    isProgrammatic: PROGRAMMATIC_PAGE_TYPES.includes(type),
  };
});

const byRoute = new Map(pageRegistry.map((page) => [page.route, page]));

export function normalizeRoute(pathname = '/') {
  if (pathname === '/') return '/';
  return `/${pathname.split('/').filter(Boolean).join('/')}/`;
}

export function getPageModel(pathname) {
  return byRoute.get(normalizeRoute(pathname)) || null;
}

// A page search engines and the switcher may see: every page but the hidden Spanish originals. The Spanish pilot
// (/es/recursos/, December 2026) is public; the 14 Spanish pages of the WordPress site stay hidden.
export const isPublicPage = (page) => page.locale !== 'es' || ES_PUBLIC.has(page.route);

export function getTranslations(page) {
  if (!page) return {};
  return Object.fromEntries(
    pageRegistry
      .filter((candidate) => candidate.translationKey === page.translationKey && isPublicPage(candidate))
      .map((candidate) => [candidate.locale, candidate.route])
  );
}

export function getStaticRouteParams() {
  return pageRegistry.map(({ route }) => ({
    path: route === '/' ? [] : route.split('/').filter(Boolean),
  }));
}
