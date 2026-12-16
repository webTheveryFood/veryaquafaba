// Spanish-only pages of the pilot (Esteban, 10 December 2026), kept when Spanish became a full language on 16 December
// (the rest is translated from the English pages, seo/es-tr/import.mjs). Plan: https://claude.ai/artifact/6eBtL7jtqB8NGCkaVyJzMD.
// The copy is FULL OPENAI's (texts/es.json, written by seo/es-cluster-fixes.cjs). Every Spanish page ends on the contact
// form and the B2B form: no shop links in Spanish.

// Topic id -> [route, H1]. A page that translates an English page carries that page's id, so the registry pairs them as
// translations (hreflang, switcher); the ordering page and the roscón are Spanish only. The pisco sour (ES-07) gave its route
// to the translation of the English pisco sour guide on 16 December, when Spanish became a full language (cocktails.es.js). The ordering page
// was the Spain page (P4-087) until 15 December: Esteban made it general, for every Spanish speaker, and its direction
// comes later from the countries the enquiries arrive from.
export const ES_I18N = {
  'ES-01': ['/es/recursos/como-pedir/', '¿Cómo pedir VERY AQUAFABA desde su país?'],
  'P4-029': ['/es/recursos/profesionales/probar-y-pedir/', 'Cómo probar y pedir VERY AQUAFABA para su producción'],
  'D-204': ['/es/recursos/sustituto-huevo/claras-de-huevo-veganas/', 'Claras de huevo veganas listas para usar: la aquafaba'],
  'D-214': ['/es/recursos/sustituto-huevo/sustituto-de-huevo-vegetal/', 'Un sustituto del huevo vegetal, hecho de garbanzo'],
  'P4-069': ['/es/recursos/aquafaba-en-polvo/que-es-aquafaba-en-polvo/', '¿Qué es la aquafaba en polvo y cómo se usa?'],
  'P4-006': ['/es/recursos/profesionales/carta-de-cocteles-sin-clara/', 'Cómo sustituir la clara de huevo por aquafaba en su carta de cócteles'],
  'ES-08': ['/es/recursos/sustituto-huevo/roscon-de-reyes-sin-huevo/', 'Roscón de Reyes sin huevo: la aquafaba en la masa y en el pintado'],
  'J-201': ['/es/recursos/aplicaciones/postres-san-valentin-sin-huevo/', 'Postres de San Valentín sin huevo: macarons, mousse y merengues'],
};

// Topic id -> the piece of the batch in texts/es.json (ES-01 to ES-09, MCP events 89101 to 89109).
export const ES_PIECES = {
  'ES-01': 'ES-01', 'P4-029': 'ES-02', 'D-204': 'ES-03', 'D-214': 'ES-04', 'P4-069': 'ES-05',
  'P4-006': 'ES-06', 'ES-07': 'ES-07', 'ES-08': 'ES-08', 'J-201': 'ES-09',
};


// Eyebrow of each branch (no Spanish index page per branch yet, so the breadcrumb parent is the hub).
export const ES_BRANCHES = {
  'como-pedir': 'Cómo pedir',
  profesionales: 'Profesionales',
  'sustituto-huevo': 'Sustitutos del huevo',
  'aquafaba-en-polvo': 'Aquafaba en polvo',
  aplicaciones: 'Aplicaciones',
};
