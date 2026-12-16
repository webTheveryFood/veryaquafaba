import { pageRegistry, getTranslations } from '../../lib/page-registry';
import { contentPages } from '../pages/content-pages';
import { localeChrome } from '../locale-chrome';
import facts from './facts.json';
import { dated } from '../updated';
import copyEn from './copy.en.json';
import copyDe from './copy.de.json';
import copyFr from './copy.fr.json';
import copyNl from './copy.nl.json';
import copyEs from './copy.es.json';
import { APPLICATION_KEYS, APPLICATION_LOCALES, APPLICATION_ROOTS, RESOURCES_ROOTS, applicationRoute, childRoute } from './routes';
import {
  LOCALE_TAGS, TITLES, APP_PHRASE, APP_NAMES, ANSWER, YIELD_UNITS, UNIT_WORDS, ROW_LABELS,
  PACK_LABELS, STORAGE_LABELS, RECONSTITUTION_LABELS, FORMAT_LABELS, RANGE_WORDS, ENQUIRY_FORM, UI, WHERE_TO_BUY, RECIPE_TO_APPLICATION, CTA_MODAL, CTA_COUNTRIES,
} from './ui';
import { purchaseHref, purchaseGoal, PURCHASE_REL } from './tracking';
import { COUNTRY_SHOPS } from './country-shops.js';
import { GUIDES } from './guides';
import { RES_UI } from '../resources/ui';
import { hasChild } from '../resources/texts/index.js';
import { bakeryRoute } from '../resources/bakeries-routes.js';
import bakeriesEn from '../resources/texts/bakeries.en.js';
import bakeriesFr from '../resources/texts/bakeries.fr.js';
import bakeriesDe from '../resources/texts/bakeries.de.js';
import bakeriesNl from '../resources/texts/bakeries.nl.js';
import bakeriesEs from '../resources/texts/bakeries.es.js';

// The powder page of each application (bakery expansion): the guide links it in Go further (November 2026).
const POWDER_PAGES = { meringue: 'p_meringue', 'chocolate-mousse': 'p_mousse', mayonnaise: 'p_mayonnaise', macarons: 'p_macarons', baking: 'p_baking' };
const BAKERY_TEXTS = { en: bakeriesEn, fr: bakeriesFr, de: bakeriesDe, nl: bakeriesNl, es: bakeriesEs };
import { sectionLinks, cocktailCards } from '../resources/section-links.js';

// Composes the 24 application decision pages (6 applications x 4 locales).
// Figures come from facts.json only; guide text from guides.js (copy.<locale>.json now only
// supplies the meta description and the recipe link label);
// derived figures (powder equivalent, batches per pack) are computed here from
// the Products-page ratio: 30 g liquid = 1 egg white = 2 g powder.

const SITE = 'https://veryaquafaba.com';
// Hero + og:image fallback for applications whose related page has no photo (baking
// guide): the recipes hub's pavlova photo (no text baked into the image).
export const DEFAULT_IMAGE = '/wp-content/uploads/2025/09/RESOURCES_AND_RECIPES_HEROIMAGE_PAVLOVA.webp';
const COPY = { en: copyEn, de: copyDe, fr: copyFr, nl: copyNl, es: copyEs };
const { ratio } = facts.shared;
const POWDER_PER_LIQUID_G = ratio.egg_white_powder_g / ratio.egg_white_liquid_g;
const APP_TO_RECIPE_KEY = Object.fromEntries(Object.entries(RECIPE_TO_APPLICATION).map(([k, v]) => [v, k]));

export const fmt = (locale, n, digits = 1) => Number(n).toLocaleString(LOCALE_TAGS[locale], { maximumFractionDigits: digits });
export const fmtValue = (locale, value) => {
  if (Array.isArray(value)) return value.map((v) => fmt(locale, v)).join(` ${RANGE_WORDS[locale]} `);
  return typeof value === 'number' ? fmt(locale, value) : String(value);
};
export const withUnit = (locale, value, unit) => (unit ? `${fmtValue(locale, value)} ${UNIT_WORDS[locale][unit] || unit}` : fmtValue(locale, value));
export const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_, k) => String(vars[k]));

export const findRoute = (locale, type, translationKey) =>
  pageRegistry.find((p) => p.locale === locale && p.type === type && (!translationKey || p.translationKey === translationKey))?.route || null;

export function derived(f) {
  if (!f.dose_g) return null;
  // Egg-white equivalence only when it is a whole number (never a rounded figure).
  const exact = f.dose_g % ratio.egg_white_liquid_g === 0 ? f.dose_g / ratio.egg_white_liquid_g : null;
  const powderG = f.dose_g * POWDER_PER_LIQUID_G;
  return {
    eggWhites: f.egg_whites ?? exact,
    powderG,
    batches1l: Math.floor(1000 / f.dose_g),
    batches200g: Math.floor(200 / powderG),
  };
}

export function yieldText(locale, y) {
  const u = YIELD_UNITS[locale];
  return `${y.approx ? `${u.approx} ` : ''}${fmt(locale, y.count, 0)} ${u[y.unit]}`;
}

export function answerSentence(locale, key, f = facts.applications[key]) {
  const t = ANSWER[locale];
  if (!f.dose_g) {
    return fill(t.equivalence, {
      egg: fmt(locale, ratio.egg_liquid_g),
      white: fmt(locale, ratio.egg_white_liquid_g),
      powderWhite: fmt(locale, ratio.egg_white_powder_g),
    });
  }
  const d = derived(f);
  return fill(d.eggWhites ? t.withDose : t.withDoseNoEggs, {
    phrase: APP_PHRASE[locale][key],
    dose: fmt(locale, f.dose_g),
    yield: yieldText(locale, f.yield),
    eggs: d.eggWhites == null ? '' : fmt(locale, d.eggWhites, 0),
    powder: fmt(locale, d.powderG),
  });
}

// Key figures, separated by format (client, 2026-09-16): a liquid block, a powder block
// with the reconstitution, and the shared process parameters of the recipe.
export function figureRows(locale, f, key) {
  const L = ROW_LABELS[locale];
  const F = FORMAT_LABELS[locale];
  const R = RECONSTITUTION_LABELS[locale];
  const rec = facts.shared.powder_reconstitution;
  const d = derived(f);
  const liquid = [];
  const powder = [];
  if (d) {
    liquid.push([L.liquid_dose, withUnit(locale, f.dose_g, f.dose_unit || 'g')]);
    if (d.eggWhites != null) liquid.push([L.egg_whites, fmt(locale, d.eggWhites, 0)]);
    liquid.push([L.batches_1l, fmt(locale, d.batches1l, 0)]);
    powder.push([L.powder_dose, withUnit(locale, d.powderG, 'g')]);
    powder.push([L.batches_200g, fmt(locale, d.batches200g, 0)]);
  } else {
    liquid.push([L.egg_liquid, withUnit(locale, ratio.egg_liquid_g, 'g')]);
    liquid.push([L.white_liquid, withUnit(locale, ratio.egg_white_liquid_g, 'g')]);
    liquid.push([L.eggs_1l, fmt(locale, Math.floor(1000 / ratio.egg_liquid_g), 0)]);
    powder.push([L.white_powder, withUnit(locale, ratio.egg_white_powder_g, 'g')]);
    powder.push([L.whites_200g, fmt(locale, Math.floor(200 / ratio.egg_white_powder_g), 0)]);
  }
  // Per batch the powder is dosed by egg white count (client, 2026-09-21): water in the
  // proportion of the per egg white rule, 30 ml for every 2 g of powder.
  if (rec?.publicar && d) powder.push([L.water_batch, fill(R.water, { water: fmt(locale, d.powderG * (rec.egg_white_water_ml / rec.egg_white_powder_g), 0) })]);
  const note = rec?.publicar ? fill(R.note, { powder: fmt(locale, rec.egg_white_powder_g), water: fmt(locale, rec.egg_white_water_ml), total: fmt(locale, rec.egg_white_total_g) }) : null;
  const process = (f.process || []).filter((p) => p.value != null).map((p) => [L[p.key] || p.key, withUnit(locale, p.value, p.unit)]);
  const rows = (list) => list.map(([label, value]) => ({ label, value }));
  return [
    { key: 'liquid', title: F.liquid, rows: rows(liquid) },
    { key: 'powder', title: F.powder, rows: rows(powder), note },
    ...(process.length ? [{ key: 'process', title: F.process, rows: rows(process) }] : []),
  ];
}

// Source line under each table. The recorded source URL is the EN page; the link goes to
// the same page in the reader's language when a translation exists (same-locale interlink).
export function localizedHref(locale, url) {
  if (!url) return null;
  const route = url.replace(SITE, '');
  const page = pageRegistry.find((p) => p.route === route);
  return (page && getTranslations(page)[locale]) || route;
}

export function source(locale, s) {
  const href = localizedHref(locale, s.fuente_url);
  // The linked page's own title in the reader's language when it is a site page (recipe,
  // guide); otherwise the first sentence of the record (the rest is the data note).
  const title = href && (contentPages[href]?.hero?.title || localeChrome(locale).navigation.find((n) => n.href === href)?.label);
  return {
    label: UI[locale].sourceLabel,
    text: (s.fuente_text && typeof s.fuente_text === 'object' ? s.fuente_text[locale] || s.fuente_text.en : s.fuente_text) || (title ? `VERY AQUAFABA, ${title}` : s.fuente.split('. ')[0]),
    href,
    // Month and year in words (client, 2026-09-21: no dashes, so never "2026-09").
    period: s.periodo ? new Date(`${s.periodo}-01T12:00:00Z`).toLocaleDateString(LOCALE_TAGS[locale], { month: 'long', year: 'numeric' }) : null,
  };
}

export function packItems(locale) {
  const P = PACK_LABELS[locale];
  const F = FORMAT_LABELS[locale];
  const group = (format) => ({
    key: format,
    title: F[format],
    rows: facts.shared.packs.filter((p) => p.format === format).map((p) => ({
      label: P[p.id],
      value: p.egg_whites ? P.eggWhites.replace('{n}', fmt(locale, p.egg_whites, 0)) : P.onRequest,
    })),
  });
  return [group('liquid'), group('powder')];
}

// Storage and shelf life, separated by format: the liquid is chilled and dated once opened
// and may be frozen in portions; the opened powder keeps dry and closed until its best-before date.
export function storageRows(locale) {
  const s = facts.shared.shelf_life;
  const fr = facts.shared.freezing;
  const L = ROW_LABELS[locale];
  const S = STORAGE_LABELS[locale];
  const F = FORMAT_LABELS[locale];
  const liquid = [];
  const powder = [];
  if (s.unopened_months) {
    const unopened = S.unopenedValue.replace('{months}', fmt(locale, s.unopened_months, 0));
    liquid.push({ label: L.unopened, value: unopened, wrap: true });
    powder.push({ label: L.unopened, value: unopened, wrap: true });
  }
  if (s.liquid_opened_days) liquid.push({ label: L.opened, value: S.liquidOpenedValue.replace('{days}', withUnit(locale, s.liquid_opened_days, 'days')).replace('{temp}', fmtValue(locale, s.liquid_opened_temp_c)) });
  if (fr) liquid.push({ label: L.frozen, value: S.frozenValue.replace('{months}', fmt(locale, fr.months, 0)).replace('{temp}', fmt(locale, fr.temp_c, 0)).replace('{a}', fmt(locale, fr.portion_g[0], 0)).replace('{b}', fmt(locale, fr.portion_g[1], 0)), wrap: true });
  if (s.powder_opened === 'keeps') powder.push({ label: L.opened, value: S.powderKeeps, wrap: true });
  return {
    title: S.title,
    groups: [{ key: 'liquid', title: F.liquid, rows: liquid }, { key: 'powder', title: F.powder, rows: powder }],
    source: source(locale, s._fuente),
  };
}

// Purchase block: one primary CTA that opens the dialog (user, 13 October 2026). The dialog
// carries the country's shop with its click goal and tracking parameters (or the contact form
// where there is none), the B2B enquiry form data (source page = this route) and the general contact.
// `label` names the application on pages that are not one guide (set-2 topics: "Pastry and bakery").
export function whereToBuy(locale, key, contact, route, label) {
  const w = WHERE_TO_BUY[locale];
  const ui = UI[locale];
  const href = (key && w.overrides?.[key]) || w.buy;
  const also = key && w.also?.[key];
  return {
    locale,
    title: ui.buyTitle,
    buy: href && ui.buyCta ? { href: purchaseHref(href), label: ui.buyCta, goal: purchaseGoal(href), rel: PURCHASE_REL } : null,
    also: also ? { label: also.label, links: also.links.map((l) => ({ ...l, goal: purchaseGoal(l.href), rel: PURCHASE_REL })) } : null,
    sheetCta: ui.sheetCta,
    cta: ctaDialog(locale, { key, label, route }),
    contact,
    enquiry: {
      proLabel: ui.enquiryProLabel, proLink: ui.enquiryProLink, genLabel: ui.enquiryGenLabel, genLink: ui.enquiryGenLink,
      form: ENQUIRY_FORM[locale], locale: LOCALE_TAGS[locale], application: key ? APP_NAMES[locale][key] : label, sourcePath: route,
    },
  };
}

// The CTA dialog (Esteban to Arnaud, 13 October 2026): one button, the same on the guides, the
// recipes and the new pages, opens a window with two choices. For home: the shop of the visitor's
// country (detected), from COUNTRY_SHOPS: Amazon US, Amazon Germany (Austria too), Siradis in
// Switzerland, InstantChef in France (whisky.fr too on the cocktail pages), Qualifirst in Canada,
// the contact form elsewhere (Arnaud, 28 August and 15 October 2026). For a business: the
// enquiry form, plus pro.medelys.fr for France. `country` is the fallback when the
// visitor's country cannot be read. In Spanish it opens on the two forms only, never on a shop (Esteban, 10 December
// 2026: Arnaud answers from the form), on every Spanish page since Spanish became a full language (16 December).
export function ctaDialog(locale, { key = null, label = '', route }) {
  const m = CTA_MODAL[locale];
  const spanish = locale === 'es';
  if (!m) return null;
  const shop = (href, name) => ({ href: purchaseHref(href), name, label: m.buy.replace('{shop}', name), goal: purchaseGoal(href), rel: PURCHASE_REL });
  const cocktails = key === 'cocktails';
  const [liquid, powder] = WHERE_TO_BUY.fr.also.cocktails.links;
  const link = (href, text) => ({ href, label: text, goal: purchaseGoal(href), rel: PURCHASE_REL });
  return {
    modal: { ...m, contact: UI[locale].enquiryGenLink },
    contactOnly: spanish,
    countries: CTA_COUNTRIES[locale],
    country: { en: 'US', de: 'DE', fr: 'FR', nl: 'NL' }[locale],
    shops: spanish ? {} : Object.fromEntries(Object.entries(COUNTRY_SHOPS).map(([c, s]) => [c, shop((c === 'US' && cocktails && WHERE_TO_BUY.en.overrides.cocktails) || s.href, s.name)])),
    whisky: cocktails && !spanish ? { label: m.whisky.label, links: [link(liquid.href, m.whisky.liquid), link(powder.href, m.whisky.powder)] } : null,
    medelys: spanish ? null : link('https://pro.medelys.fr/', m.medelys),
    contact: `${findRoute(locale, 'buy')}#contact`,
    enquiry: { form: ENQUIRY_FORM[locale], locale: LOCALE_TAGS[locale], application: key ? APP_NAMES[locale][key] : label, sourcePath: route },
  };
}

// Tokens for the hand-written guides (guides.js): every product figure comes from facts.
export function guideTokens(locale, f, recipeRoute, contact) {
  const d = derived(f); // null when the application has no fixed dose (baking)
  const s = facts.shared.shelf_life;
  const fr = facts.shared.freezing;
  const rec = facts.shared.powder_reconstitution;
  const proc = Object.fromEntries((f.process || []).filter((p) => p.value != null).map((p) => [p.key, fmtValue(locale, p.value)]));
  const perBatch = d ? {
    dose: fmt(locale, f.dose_g),
    eggs: d.eggWhites == null ? null : fmt(locale, d.eggWhites, 0),
    yield: f.yield ? yieldText(locale, f.yield) : null,
    batches_1l: fmt(locale, d.batches1l, 0),
    batches_200g: fmt(locale, d.batches200g, 0),
    powder_dose: fmt(locale, d.powderG),
    water_dose: fmt(locale, d.powderG * (rec.egg_white_water_ml / rec.egg_white_powder_g), 0),
  } : {};
  return {
    ...proc,
    ...perBatch,
    egg_liquid: fmt(locale, ratio.egg_liquid_g),
    white_liquid: fmt(locale, ratio.egg_white_liquid_g),
    white_powder: fmt(locale, ratio.egg_white_powder_g),
    white_water: fmt(locale, rec.egg_white_water_ml),
    eggs_1l: fmt(locale, Math.floor(1000 / ratio.egg_liquid_g), 0),
    whites_1l: fmt(locale, Math.floor(1000 / ratio.egg_white_liquid_g), 0),
    whites_200g: fmt(locale, Math.floor(200 / ratio.egg_white_powder_g), 0),
    white_total: fmt(locale, rec.egg_white_total_g),
    opened_days: fmtValue(locale, s.liquid_opened_days),
    opened_temp: fmtValue(locale, s.liquid_opened_temp_c),
    opened_temp_max: fmt(locale, s.liquid_opened_temp_c[1]),
    unopened_months: fmt(locale, s.unopened_months),
    freeze_temp: fmt(locale, fr.temp_c, 0),
    freeze_months: fmt(locale, fr.months, 0),
    portion: fmtValue(locale, fr.portion_g),
    recipe_href: recipeRoute,
    contact_href: contact,
  };
}

// Strict fill: an unknown or empty token fails the build instead of printing "undefined".
export function fillStrict(tpl, vars, where) {
  return tpl.replace(/\{(\w+)\}/g, (_, k) => {
    if (vars[k] == null || vars[k] === '') throw new Error(`guides.js ${where}: no value for {${k}}`);
    return String(vars[k]);
  });
}

// FAQ answers may carry one [label](href) link: plain text for JSON-LD, a link on the page.
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const faqItems = (g, list) => list.map((x) => {
  const filled = g(x.a);
  return filled.includes('](') // not LINK.test(): a global regex keeps state between calls
    ? { q: g(x.q), a: filled.replace(LINK, '$1'), aHtml: esc(filled).replace(LINK, '<a href="$2">$1</a>') }
    : { q: g(x.q), a: filled };
});

function buildPage(locale, key) {
  const route = applicationRoute(locale, key);
  const f = facts.applications[key];
  const copy = COPY[locale][key] || {};
  const ui = UI[locale];
  const t = TITLES[locale][key];
  const recipeRoute = findRoute(locale, 'recipe', APP_TO_RECIPE_KEY[key]);
  const recipe = (recipeRoute && contentPages[recipeRoute]) || {};
  const hub = findRoute(locale, 'recipe-index');
  const products = findRoute(locale, 'buy');
  const home = localeChrome(locale).logoHref;
  const contact = `${products}#contact`;
  const answer = answerSentence(locale, key, f);
  const heroImage = recipe.heroImage || null;
  const guide = GUIDES[locale]?.[key];
  if (!guide) throw new Error(`guides.js: no guide for ${locale}/${key}`);
  const vars = guideTokens(locale, f, recipeRoute, contact);
  const g = (tpl) => fillStrict(tpl, vars, `${locale}/${key}`);
  return {
    locale,
    route,
    type: 'application',
    appKey: key,
    keyword: t.keyword,
    ...dated(locale),
    // A hand-written description in TITLES (with tokens) wins over the generated one.
    seo: { title: g(t.title), description: t.description ? g(t.description) : copy.seo?.description || answer, image: heroImage || DEFAULT_IMAGE },
    heroImage,
    hero: {
      eyebrow: ui.eyebrow,
      title: t.h1,
      text: g(guide.lead),
      image: heroImage ? { src: heroImage, alt: t.h1 } : undefined,
    },
    figures: { title: ui.figuresTitle, groups: figureRows(locale, f, key), source: source(locale, f._fuente) },
    packs: { title: ui.packsTitle, groups: packItems(locale), source: source(locale, facts.shared.packs_fuente) },
    storage: storageRows(locale),
    glance: {
      note: guide.glance.note ? g(guide.glance.note) : null,
      groups: guide.glance.groups.map((grp) => ({ title: grp.title, items: grp.items.map((t) => ({ value: g(t.value), label: g(t.label) })) })),
    },
    sections: guide.sections.map((s) => ({ type: 'rich-text', id: s.id, title: s.title, html: g(s.html) })),
    faq: { title: ui.faqTitle, items: faqItems(g, guide.faq) },
    whereToBuy: whereToBuy(locale, key, contact, route),
    cocktailCards: key === 'cocktails' ? cocktailCards(locale) : null,
    related: {
      title: ui.relatedTitle,
      items: [
        recipeRoute ? { href: recipeRoute, label: copy.relatedLabel || ui.recipeLink } : null,
        // Set-2 children of this guide, only where their text exists.
        hasChild(locale, key, 'calculator') ? { href: childRoute(locale, key, 'calculator'), label: RES_UI[locale].calculatorLink } : null,
        hasChild(locale, key, 'process') ? { href: childRoute(locale, key, 'process'), label: RES_UI[locale].processLink } : null,
        POWDER_PAGES[key] ? { href: bakeryRoute(locale, POWDER_PAGES[key]), label: BAKERY_TEXTS[locale][POWDER_PAGES[key]].crumb } : null,
        ...sectionLinks(locale, key),
        { href: APPLICATION_ROOTS[locale], label: RES_UI[locale].applicationsLink },
        { href: RESOURCES_ROOTS[locale], label: ui.resourcesLink },
        hub ? { href: hub, label: ui.hubLink } : null,
        products ? { href: products, label: ui.productsLink } : null,
      ].filter(Boolean),
    },
    breadcrumbs: [
      { name: ui.home, href: home },
      { name: ui.resourcesName, href: RESOURCES_ROOTS[locale] },
      { name: RES_UI[locale].applicationsName, href: APPLICATION_ROOTS[locale] },
      { name: APP_NAMES[locale][key], href: route },
    ].filter(Boolean),
  };
}

// English house style (client 2026-09-17, as on the Products page: "200g pouch", "1L
// Tetrapak", "1T IBC"): grams, litres and the IBC tonne are written without a space.
// Applied once to every visible string of the EN pages so intro, tiles, text and tables
// agree; links and "g/ml" are left alone. Other locales keep the space, which their
// typography requires.
const SKIP_KEYS = new Set(['href', 'route', 'image', 'src', 'sourcePath', 'heroImage', 'updated']); // aHtml is styled too: its href has no digit+unit
export function gramStyle(value, key) {
  if (SKIP_KEYS.has(key)) return value;
  // kg added with the 3 kg pouch (2026-09-21), same house style as the Products page ("3kg POUCH").
  if (typeof value === 'string') return value.replace(/(\d) (kg|g|L)\b(?!\/)/g, '$1$2').replace(/(\d) T IBC/g, '$1T IBC');
  if (Array.isArray(value)) return value.map((v) => gramStyle(v));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, gramStyle(v, k)]));
  return value;
}

export const applicationPages = Object.fromEntries(
  APPLICATION_LOCALES.flatMap((locale) => APPLICATION_KEYS.map((key) => {
    const page = buildPage(locale, key);
    return [page.route, locale === 'en' ? gramStyle(page) : page];
  }))
);

// Recipe page -> its application guide (rendered at the end of the recipe).
export function applicationForRecipe(translationKey, locale) {
  const key = RECIPE_TO_APPLICATION[translationKey];
  if (!key || !APPLICATION_LOCALES.includes(locale)) return null;
  return { href: applicationRoute(locale, key), label: UI[locale].recipeToApp };
}

// Recipe hub -> resources hub, as one more entry of its "Guides & how-to" list.
export function resourcesGuideLink(locale) {
  return APPLICATION_LOCALES.includes(locale) ? { href: RESOURCES_ROOTS[locale], label: UI[locale].guidesLink } : null;
}

