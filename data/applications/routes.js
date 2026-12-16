// Single source of truth for the application decision pages' URLs.
// Imported by lib/page-registry.js (type + translation grouping) and by
// data/applications/index.js (page composition); keep it dependency-free.
// Resources hub per locale; the application pages live under it.
export const RESOURCES_ROOTS = {
  en: '/resources/',
  de: '/de/ressourcen/',
  fr: '/fr/ressources/',
  nl: '/nl/bronnen/',
  // Spanish, full language (Esteban, 16 December 2026): the pilot hub became the Spanish Resources.
  es: '/es/recursos/',
};

const APPLICATION_SEGMENT = { en: 'applications', de: 'anwendungen', fr: 'applications', nl: 'toepassingen', es: 'aplicaciones' };

// Tools tab of Resources: the calculators and process sheets of every application, listed.
const TOOLS_SEGMENT = { en: 'tools', de: 'werkzeuge', fr: 'outils', nl: 'hulpmiddelen', es: 'herramientas' };
export const TOOLS_ROOTS = Object.fromEntries(
  Object.entries(RESOURCES_ROOTS).map(([locale, root]) => [locale, `${root}${TOOLS_SEGMENT[locale]}/`])
);

export const APPLICATION_ROOTS = Object.fromEntries(
  Object.entries(RESOURCES_ROOTS).map(([locale, root]) => [locale, `${root}${APPLICATION_SEGMENT[locale]}/`])
);

// Pre-2026-09-16 URLs (/applications/... at the site root) -> permanent redirects.
export const LEGACY_APPLICATION_ROOTS = { en: '/applications/', de: '/de/anwendungen/', fr: '/fr/applications/', nl: '/nl/toepassingen/' };

export const APPLICATION_SLUGS = {
  meringue: { en: 'meringue', de: 'baiser', fr: 'meringue', nl: 'meringue', es: 'merengue' },
  'chocolate-mousse': { en: 'chocolate-mousse', de: 'schokoladenmousse', fr: 'mousse-au-chocolat', nl: 'chocolademousse', es: 'mousse-de-chocolate' },
  mayonnaise: { en: 'mayonnaise', de: 'mayonnaise', fr: 'mayonnaise', nl: 'mayonaise', es: 'mayonesa' },
  baking: { en: 'baking', de: 'backen', fr: 'patisserie', nl: 'bakken', es: 'reposteria' },
  cocktails: { en: 'cocktails', de: 'cocktails', fr: 'cocktails', nl: 'cocktails', es: 'cocteles' },
  macarons: { en: 'macarons', de: 'macarons', fr: 'macarons', nl: 'macarons', es: 'macarons' },
};

export const APPLICATION_KEYS = Object.keys(APPLICATION_SLUGS);
export const APPLICATION_LOCALES = Object.keys(APPLICATION_ROOTS);

// Localized slug -> canonical key (baiser -> meringue), so hreflang and the
// language switcher group the four translations of one application.
export const APPLICATION_ALIASES = Object.fromEntries(
  Object.entries(APPLICATION_SLUGS).flatMap(([key, bySlug]) => Object.values(bySlug).map((slug) => [slug, key]))
);

export const applicationRoute = (locale, key) => `${APPLICATION_ROOTS[locale]}${APPLICATION_SLUGS[key][locale]}/`;

// Set-2 (2026-09-22). The applications index lives at APPLICATION_ROOTS[locale] itself
// (/resources/applications/). Each guide has two children nested under its own route,
// so a new application or a new child type only adds leaves; no published URL moves.
export const CHILD_SLUGS = {
  calculator: { en: 'quantity-calculator', de: 'mengenrechner', fr: 'calculateur-quantites', nl: 'hoeveelheden-berekenen', es: 'calculadora-cantidades' },
  process: { en: 'process-and-checks', de: 'prozess-und-kontrolle', fr: 'procede-et-controles', nl: 'proces-en-controles', es: 'proceso-y-controles' },
};
export const CHILD_KEYS = Object.keys(CHILD_SLUGS);
export const CHILD_ALIASES = Object.fromEntries(
  Object.entries(CHILD_SLUGS).flatMap(([key, bySlug]) => Object.values(bySlug).map((slug) => [slug, key]))
);
export const childRoute = (locale, key, child) => `${applicationRoute(locale, key)}${CHILD_SLUGS[child][locale]}/`;

export const legacyApplicationRedirects = () =>
  APPLICATION_LOCALES.filter((locale) => LEGACY_APPLICATION_ROOTS[locale]).flatMap((locale) => APPLICATION_KEYS.map((key) => ({
    source: `${LEGACY_APPLICATION_ROOTS[locale]}${APPLICATION_SLUGS[key][locale]}/`,
    destination: applicationRoute(locale, key),
    permanent: true,
  })));

// Set-2 sections under Resources (professionals, reference, egg substitutes, where to buy).
// A section root is its pillar page; leaves sit one segment below. Slugs are the native
// search terms of each language. Fixed from set-2 on: later leaves are added, never moved.
export const SECTION_ROOTS = {
  professional: { en: '/resources/professional/', de: '/de/ressourcen/profis/', fr: '/fr/ressources/professionnels/', nl: '/nl/bronnen/professionals/', es: '/es/recursos/profesionales/' },
  reference: { en: '/resources/reference/', de: '/de/ressourcen/wissen/', fr: '/fr/ressources/reference/', nl: '/nl/bronnen/kennis/', es: '/es/recursos/referencia/' },
  'egg-substitutes': { en: '/resources/egg-substitutes/', de: '/de/ressourcen/ei-ersatz/', fr: '/fr/ressources/substitut-oeuf/', nl: '/nl/bronnen/ei-vervanger/', es: '/es/recursos/sustituto-huevo/' },
  // Spanish has no shops: its ordering page (como-pedir, es-routes.js) is the root of the branch and its buying pages sit under it.
  'where-to-buy': { en: '/resources/where-to-buy/', de: '/de/ressourcen/wo-kaufen/', fr: '/fr/ressources/ou-acheter/', nl: '/nl/bronnen/waar-kopen/', es: '/es/recursos/como-pedir/' },
};
// The professional section of a language: its index and every page under it (the award logo sits higher there).
export const isProfessionalRoute = (locale, route = '') => Boolean(SECTION_ROOTS.professional[locale] && route.startsWith(SECTION_ROOTS.professional[locale]));
export const TOPIC_SLUGS = {
  professional: {
    pastry: { en: 'pastry-bakery', de: 'konditorei-baeckerei', fr: 'patisserie-boulangerie', nl: 'banketbakkerij', es: 'pasteleria-panaderia' },
    bars: { en: 'bars-cocktails', de: 'bars-cocktails', fr: 'bars-cocktails', nl: 'bars-cocktails', es: 'bares-cocteleria' },
    foodservice: { en: 'foodservice', de: 'gemeinschaftsverpflegung', fr: 'restauration-collective', nl: 'foodservice', es: 'restauracion-colectiva' },
    industry: { en: 'food-manufacturing', de: 'lebensmittelindustrie', fr: 'industrie-agroalimentaire', nl: 'voedingsindustrie', es: 'industria-alimentaria' },
  },
  reference: {
    reconstitution: { en: 'powder-reconstitution', de: 'pulver-anruehren', fr: 'reconstitution-poudre', nl: 'poeder-aanmaken', es: 'reconstituir-polvo' },
  },
  'egg-substitutes': {
    'egg-white': { en: 'egg-white', de: 'eiweiss', fr: 'blanc-oeuf', nl: 'eiwit', es: 'clara-de-huevo' },
    'liquid-egg-white': { en: 'liquid-egg-white', de: 'fluessiges-eiweiss', fr: 'blanc-oeuf-liquide', nl: 'vloeibaar-eiwit', es: 'clara-de-huevo-liquida' },
    'egg-white-powder': { en: 'egg-white-powder', de: 'eiklarpulver', fr: 'blanc-oeuf-poudre', nl: 'eiwitpoeder', es: 'clara-de-huevo-en-polvo' },
  },
  // where-to-buy leaves are countries, each in the four languages (user, 24 September
  // 2026). A directory links each country in the reader's language; the other three versions
  // are reached through hreflang and the language switcher.
  // Channels per country: data/resources/stockists.js.
  'where-to-buy': {
    'united-states': { en: 'united-states', de: 'usa', fr: 'etats-unis', nl: 'verenigde-staten' },
    'united-kingdom': { en: 'united-kingdom', de: 'vereinigtes-koenigreich', fr: 'royaume-uni', nl: 'verenigd-koninkrijk' },
    france: { en: 'france', de: 'frankreich', fr: 'france', nl: 'frankrijk' },
    belgium: { en: 'belgium', de: 'belgien', fr: 'belgique', nl: 'belgie' },
    germany: { en: 'germany', de: 'deutschland', fr: 'allemagne', nl: 'duitsland' },
    netherlands: { en: 'netherlands', de: 'niederlande', fr: 'pays-bas', nl: 'nederland' },
    // Arnaud, 15 October 2026: Canada on Qualifirst, Switzerland on Siradis, Austria on Amazon Germany.
    canada: { en: 'canada', de: 'kanada', fr: 'canada', nl: 'canada' },
    switzerland: { en: 'switzerland', de: 'schweiz', fr: 'suisse', nl: 'zwitserland' },
    austria: { en: 'austria', de: 'oesterreich', fr: 'autriche', nl: 'oostenrijk' },
  },
};
export const SECTION_KEYS = Object.keys(SECTION_ROOTS);
// Localized leaf slug -> key, per section.
export const TOPIC_ALIASES = Object.fromEntries(SECTION_KEYS.map((section) => [section,
  Object.fromEntries(Object.entries(TOPIC_SLUGS[section]).flatMap(([key, bySlug]) => Object.values(bySlug).map((slug) => [slug, key])))]));
export const topicRoute = (locale, section, key) => (key ? `${SECTION_ROOTS[section][locale]}${TOPIC_SLUGS[section][key][locale]}/` : SECTION_ROOTS[section][locale]);

// Professional audience page of each application guide (set-2 B1 to B3): the guide and its
// children link to it.
export const APPLICATION_AUDIENCE = { meringue: 'pastry', macarons: 'pastry', 'chocolate-mousse': 'pastry', baking: 'pastry', cocktails: 'bars', mayonnaise: 'foodservice' };

// Most probable language of a buyer in each country: the directories link the country there.
// Cocktail expansion (October 2026): pages nested under the live cocktails guide. Each
// cocktail has its guide plus the two children (calculator, process sheet); the question
// pages sit beside them. A language gets a page only when its slug is listed (English first).
// Cocktail names keep one slug in every language; the question pages are localized (their
// where-to-buy slug avoids wo-kaufen/ou-acheter/waar-kopen, which name the stockist section).
const EVERY = (slug) => ({ en: slug, de: slug, fr: slug, nl: slug, es: slug });
export const COCKTAIL_SLUGS = {
  'pisco-sour': EVERY('pisco-sour'),
  'amaretto-sour': EVERY('amaretto-sour'),
  'gin-fizz': EVERY('gin-fizz'),
  'white-lady': EVERY('white-lady'),
  'la-rosee': EVERY('la-rosee'),
  'the-sunset': EVERY('the-sunset'),
};
export const COCKTAIL_TOPIC_SLUGS = {
  'where-to-buy': { en: 'where-to-buy', de: 'aquafaba-fuer-cocktails-kaufen', fr: 'acheter-aquafaba-cocktails', nl: 'aquafaba-voor-cocktails-kopen', es: 'pedir-aquafaba-para-cocteles' },
  powder: { en: 'aquafaba-powder-in-cocktails', de: 'aquafaba-pulver-in-cocktails', fr: 'aquafaba-en-poudre-cocktails', nl: 'aquafabapoeder-in-cocktails', es: 'aquafaba-en-polvo-en-cocteles' },
  'how-to-make': { en: 'how-to-make-cocktails-with-aquafaba', de: 'cocktails-mit-aquafaba-mixen', fr: 'cocktails-avec-aquafaba', nl: 'cocktails-maken-met-aquafaba', es: 'cocteles-con-aquafaba' },
  'pre-batching': { en: 'pre-batching-sours', de: 'sours-vorbereiten', fr: 'sours-en-pre-batch', nl: 'sours-voorbereiden', es: 'sours-preparados-con-antelacion' },
};
// Foam pages (October 2026; DE, FR and NL written natively on 11 October): the cocktail foamer
// hub and its sets (the reference, by the box, side by side), beside the cocktail pages under
// the cocktails guide. Kept out of COCKTAIL_TOPIC_SLUGS so the cocktail pages do not list them;
// the hub links to all of them. Slugs are the words each language types.
export const FOAM_SLUGS = {
  'cocktail-foamer': { en: 'cocktail-foamer', de: 'cocktail-foamer', fr: 'foamer-cocktail', nl: 'cocktail-foamer', es: 'espumante-para-cocteles' },
  'egg-white-alternative': { en: 'egg-white-alternative', de: 'eiweiss-alternative', fr: 'alternative-blanc-oeuf', nl: 'eiwit-alternatief', es: 'alternativa-a-la-clara' },
  'foamer-ingredients': { en: 'foamer-ingredients', de: 'foamer-zutaten', fr: 'ingredients-foamer', nl: 'foamer-ingredienten', es: 'ingredientes-espumante' },
  'aquafaba-vs-chickpea-water': { en: 'aquafaba-vs-chickpea-water', de: 'aquafaba-oder-kichererbsenwasser', fr: 'aquafaba-ou-jus-de-pois-chiche', nl: 'aquafaba-of-kikkererwtenvocht', es: 'aquafaba-o-agua-de-garbanzos' },
  'is-aquafaba-an-allergen': { en: 'is-aquafaba-an-allergen', de: 'ist-aquafaba-ein-allergen', fr: 'aquafaba-allergene', nl: 'is-aquafaba-een-allergeen', es: 'es-la-aquafaba-un-alergeno' },
  'alcohol-free-foamer': { en: 'alcohol-free-foamer', de: 'alkoholfreier-foamer', fr: 'foamer-sans-alcool', nl: 'alcoholvrije-foamer', es: 'espumante-sin-alcohol' },
  'bulk-foamer': { en: 'bulk-foamer', de: 'foamer-grossgebinde', fr: 'foamer-grand-format', nl: 'foamer-grootverpakking', es: 'espumante-gran-formato' },
  'drinks-producers': { en: 'drinks-producers', de: 'getraenkehersteller', fr: 'producteurs-boissons', nl: 'drankproducenten', es: 'productores-de-bebidas' },
  'vegg-white-alternative': { en: 'vegg-white-alternative', de: 'vegg-white-alternative', fr: 'alternative-vegg-white', nl: 'vegg-white-alternatief', es: 'alternativa-vegg-white' },
  'fee-foam-alternative': { en: 'fee-foam-alternative', de: 'fee-foam-alternative', fr: 'alternative-fee-foam', nl: 'fee-foam-alternatief', es: 'alternativa-fee-foam' },
  'ms-betters-alternative': { en: 'ms-betters-alternative', de: 'ms-betters-alternative', fr: 'alternative-ms-betters', nl: 'ms-betters-alternatief', es: 'alternativa-ms-betters' },
  'quillaia-foamers': { en: 'quillaia-foamers', de: 'quillaja-foamer', fr: 'foamers-quillaja', nl: 'quillajafoamers', es: 'espumantes-de-quillay' },
};
export const foamRoute = (locale, key) => `${applicationRoute(locale, 'cocktails')}${FOAM_SLUGS[key][locale]}/`;
export const cocktailsRoot = (locale) => applicationRoute(locale, 'cocktails');
export const cocktailRoute = (locale, key) => `${cocktailsRoot(locale)}${COCKTAIL_SLUGS[key][locale]}/`;
export const cocktailChildRoute = (locale, key, child) => `${cocktailRoute(locale, key)}${CHILD_SLUGS[child][locale]}/`;
export const cocktailTopicRoute = (locale, key) => `${cocktailsRoot(locale)}${COCKTAIL_TOPIC_SLUGS[key][locale]}/`;
export const COCKTAIL_ALIASES = Object.fromEntries(
  [...Object.entries(COCKTAIL_SLUGS), ...Object.entries(COCKTAIL_TOPIC_SLUGS), ...Object.entries(FOAM_SLUGS)].flatMap(([key, bySlug]) => Object.values(bySlug).map((slug) => [slug, key]))
);
