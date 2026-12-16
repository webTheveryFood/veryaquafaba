// Hand-written copy of the set-2 section pages, one module per section and language.
// A page exists only where its text exists: 'index' is the section's pillar page, every
// other key a topic page (data/applications/routes.js TOPIC_SLUGS). Token parity between
// languages is checked by scripts/applications/check-guides.mjs.
import professionalEn from './professional.en.js';
import professionalDe from './professional.de.js';
import professionalFr from './professional.fr.js';
import professionalNl from './professional.nl.js';
import eggSubstitutesEn from './egg-substitutes.en.js';
import eggSubstitutesDe from './egg-substitutes.de.js';
import eggSubstitutesFr from './egg-substitutes.fr.js';
import eggSubstitutesNl from './egg-substitutes.nl.js';
import whereToBuyEn from './where-to-buy.en.js';
import whereToBuyDe from './where-to-buy.de.js';
import whereToBuyFr from './where-to-buy.fr.js';
import whereToBuyNl from './where-to-buy.nl.js';
import referenceEn from './reference.en.js';
import referenceDe from './reference.de.js';
import referenceFr from './reference.fr.js';
import referenceNl from './reference.nl.js';
// Spanish (16 December 2026): no where-to-buy pages, the ordering page and the pages under it replace them.
import professionalEs from './professional.es.js';
import eggSubstitutesEs from './egg-substitutes.es.js';
import referenceEs from './reference.es.js';

export const TOPIC_TEXTS = {
  professional: { en: professionalEn, de: professionalDe, fr: professionalFr, nl: professionalNl, es: professionalEs },
  reference: { en: referenceEn, de: referenceDe, fr: referenceFr, nl: referenceNl, es: referenceEs },
  'egg-substitutes': { en: eggSubstitutesEn, de: eggSubstitutesDe, fr: eggSubstitutesFr, nl: eggSubstitutesNl, es: eggSubstitutesEs },
  'where-to-buy': { en: whereToBuyEn, de: whereToBuyDe, fr: whereToBuyFr, nl: whereToBuyNl },
};
