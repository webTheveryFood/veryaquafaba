// January and February seasonal pages (10 December 2026), laid out like the December pages (novexp.js). King cake is one
// page per tradition, each in its own language with its own id (Mardi Gras, galette des rois, Swiss Dreikönigskuchen,
// Flemish driekoningentaart): no translation pairs. Valentine's desserts are one page in four languages (one id).
// Copy recorded in the SEO Programático MCP (events 89081 to 89088), in texts/jan.json, kept apart from the generated
// December files so their import scripts never drop these pages.
const U = '/wp-content/uploads/2026/10/';
const N = '/wp-content/uploads/2026/11/';

export const JAN = {
  'J-101': ['/resources/egg-substitutes/egg-free-king-cake/', 'An egg-free king cake for your Mardi Gras table'],
  'J-201': ['/resources/applications/valentines-day-desserts/', "Four egg-free Valentine's Day desserts to fall for"],
};

export const JAN_I18N = {
  fr: {
    'J-102': ['/fr/ressources/substitut-oeuf/galette-des-rois-sans-oeufs/', 'Une galette des rois sans œufs à partager'],
    'J-201': ['/fr/ressources/applications/desserts-saint-valentin-sans-oeufs/', 'Quatre desserts de Saint-Valentin sans œufs à partager'],
  },
  de: {
    'J-103': ['/de/ressourcen/ei-ersatz/dreikoenigskuchen-ohne-ei/', 'Dreikönigskuchen ohne Ei für den 6. Januar'],
    'J-201': ['/de/ressourcen/anwendungen/valentinstag-desserts-ohne-ei/', 'Vier Desserts ohne Ei zum Verlieben am Valentinstag'],
  },
  nl: {
    'J-104': ['/nl/bronnen/ei-vervanger/driekoningentaart-zonder-ei/', 'Een feestelijke driekoningentaart zonder ei'],
    'J-201': ['/nl/bronnen/toepassingen/valentijnsdesserts-zonder-ei/', 'Vier valentijnsdesserts zonder ei om samen van te genieten'],
  },
};

// The site's own pictures: there is no photo of a king cake yet (a client picture replaces these when there is one).
export const JAN_PHOTOS = {
  'J-101': `${N}christmas-brioche-cinnamon-rolls.webp`,
  'J-102': `${N}christmas-mille-feuille.webp`,
  'J-103': `${N}christmas-brioche-cinnamon-rolls.webp`,
  'J-104': `${N}christmas-mille-feuille.webp`,
  'J-201': `${U}raspberry-macarons.webp`,
};
