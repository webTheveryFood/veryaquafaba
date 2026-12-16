import { bakeryRoute } from './bakeries-routes.js';
import { APPLICATION_AUDIENCE, SECTION_ROOTS, COCKTAIL_SLUGS, COCKTAIL_TOPIC_SLUGS, FOAM_SLUGS, topicRoute, cocktailRoute, cocktailTopicRoute, foamRoute } from '../applications/routes';
import { TOPIC_TEXTS } from './texts/topics.js';
import facts from '../applications/facts.json';
import COCKTAILS_EN from './texts/cocktails.en.js';
import COCKTAILS_DE from './texts/cocktails.de.js';
import COCKTAILS_FR from './texts/cocktails.fr.js';
import COCKTAILS_NL from './texts/cocktails.nl.js';
import COCKTAILS_ES from './texts/cocktails.es.js';
import { COCKTAIL_PHOTOS } from './cocktail-photos.js';
import FOAM_EN from './texts/foam.en.js';
import FOAM_DE from './texts/foam.de.js';
import FOAM_FR from './texts/foam.fr.js';
import FOAM_NL from './texts/foam.nl.js';
import FOAM_ES from './texts/foam.es.js';

const FOAM_TEXTS = { en: FOAM_EN, de: FOAM_DE, fr: FOAM_FR, nl: FOAM_NL, es: FOAM_ES };

// Every foam page of a language, the foamer hub first. The cocktails
// guide and the bars page link to all of them, so none is more than one click from either.
export function foamLinks(locale) {
  const T = FOAM_TEXTS[locale];
  if (!T) return [];
  return Object.keys(FOAM_SLUGS).filter((k) => FOAM_SLUGS[k][locale] && T.pages[k]).map((k) => ({ href: foamRoute(locale, k), label: T.pages[k].h1 }));
}

const COCKTAIL_TEXTS = { en: COCKTAILS_EN, de: COCKTAILS_DE, fr: COCKTAILS_FR, nl: COCKTAILS_NL, es: COCKTAILS_ES };

// The cocktail expansion pages (data/resources/cocktails.js) of a language, linked from the
// cocktails guide and its children. Built from the routes and the texts only, so this module
// never imports the page builders (they import data/applications/index.js, which imports this).
export function cocktailLinks(locale) {
  const T = COCKTAIL_TEXTS[locale];
  if (!T) return [];
  return [
    ...Object.keys(COCKTAIL_SLUGS).filter((k) => COCKTAIL_SLUGS[k][locale] && T.guides[k]).map((k) => ({ href: cocktailRoute(locale, k), label: T.guides[k].h1 })),
    ...Object.keys(COCKTAIL_TOPIC_SLUGS).filter((k) => COCKTAIL_TOPIC_SLUGS[k][locale] && T.topics[k]).map((k) => ({ href: cocktailTopicRoute(locale, k), label: T.topics[k].h1 })),
  ];
}

// The question pages of the cocktail expansion (where to buy, powder, how to make, pre-batching).
export function cocktailTopicLinks(locale) {
  const T = COCKTAIL_TEXTS[locale];
  if (!T) return [];
  return Object.keys(COCKTAIL_TOPIC_SLUGS).filter((k) => COCKTAIL_TOPIC_SLUGS[k][locale] && T.topics[k]).map((k) => ({ href: cocktailTopicRoute(locale, k), label: T.topics[k].h1 }));
}

// Photo cards of the cocktails of a language, except the one the page is about.
export function cocktailCards(locale, except) {
  const T = COCKTAIL_TEXTS[locale];
  if (!T) return null;
  const items = Object.keys(COCKTAIL_SLUGS)
    .filter((k) => k !== except && COCKTAIL_SLUGS[k][locale] && T.guides[k])
    .map((k) => {
      const name = facts.cocktail_recipes[k].name;
      return { href: cocktailRoute(locale, k), title: name, text: T.guides[k].card, image: COCKTAIL_PHOTOS[k], alt: T.labels.cardAlt.replace('{name}', name) };
    });
  return items.length ? { title: T.labels.moreCocktails, items } : null;
}

// A Go further list keeps one link per destination.
export const uniqueLinks = (links) => links.filter((l, i, all) => l && all.findIndex((o) => o?.href === l.href) === i);

// The Compare alternatives section of the egg substitutes hub; every comparison page links back to it.
const COMPARE_LABEL = { en: 'Compare alternatives, for pastry and for bars', de: 'Alternativen vergleichen, für Konditorei und Bar', fr: 'Comparer les alternatives, en pâtisserie et au bar', nl: 'Alternatieven vergelijken, voor banketbakkerij en bar', es: 'Comparar alternativas, en pastelería y en la barra' };
export const compareLink = (locale) => ({ href: `${SECTION_ROOTS['egg-substitutes'][locale]}#compare`, label: COMPARE_LABEL[locale] });

// Links from the application guides and their children to the set-2 sections: the
// application's professional audience and the powder reconstitution page, each only where
// its text exists in that language; the cocktails guide adds its cocktail pages.
export function sectionLinks(locale, key) {
  const pro = TOPIC_TEXTS.professional?.[locale] || {};
  const ref = TOPIC_TEXTS.reference?.[locale] || {};
  const aud = APPLICATION_AUDIENCE[key];
  return [
    ...(key === 'cocktails' ? [...foamLinks(locale), ...cocktailTopicLinks(locale)] : []),
    ...(key === 'macarons' ? [{ href: bakeryRoute(locale, 'raspberry'), label: { en: 'Raspberry macarons with reduced aquafaba', fr: 'Macarons à la framboise avec aquafaba réduit', de: 'Himbeer-Macarons mit reduziertem Aquafaba', nl: 'Frambozenmacarons met ingekookte aquafaba', es: 'Macarons de frambuesa con aquafaba reducida' }[locale] }] : []),
    aud && pro[aud] ? { href: topicRoute(locale, 'professional', aud), label: pro[aud].crumb } : null,
    ref.reconstitution ? { href: topicRoute(locale, 'reference', 'reconstitution'), label: ref.reconstitution.crumb } : null,
  ].filter(Boolean);
}
