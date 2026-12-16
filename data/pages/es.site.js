// The two Spanish pages with no English source: the legal notice and the 404 page. The recipes, the recipe hub, the terms,
// the privacy policy and the page under construction are translated from the English ones since 16 December 2026
// (content-pages.es.js, recipes-index.es.js).
import { footerContentEs } from '../site';
import { localeChrome } from '../locale-chrome';

const { navigation } = localeChrome('es');

const base = {
  locale: 'es-ES',
  currentLanguage: 'ES',
  logoHref: '/es/',
  navigation,
  footer: footerContentEs,
};

function page({ title, description, heroTitle, heroText, image, sections, cta }) {
  return {
    ...base,
    seo: {
      title,
      description,
      image: image || '/wp-content/uploads/2025/09/VERYAQUAFABA_RESOURCES_COVER.webp',
    },
    hero: {
      eyebrow: 'VERY AQUAFABA',
      title: heroTitle,
      text: heroText,
      image: image ? { src: image, alt: heroTitle } : undefined,
    },
    sections,
    cta,
  };
}

export const legalNoticeEs = page({
  title: 'Aviso legal | VERY AQUAFABA',
  description: 'Información legal de Maison Médelys.',
  heroTitle: 'Aviso legal',
  heroText: 'Información corporativa de Maison Médelys.',
  sections: [
    { type: 'rich-text', html: '<p><strong>Maison Médelys SASU</strong><br>Bât. F5C, PLA, CP 50169, 9 avenue de Normandie, 94150 Rungis | FRANCE<br>R.C.S. Créteil 389 433 566<br>TVA FR21389433566<br>APE 46.39B</p><p>Contacto: <a href="mailto:orders@theveryfood.co">orders@theveryfood.co</a></p>' },
  ],
});

export const notFoundEs = page({
  title: 'Página no encontrada | VERY AQUAFABA',
  description: 'La página solicitada no está disponible.',
  heroTitle: 'Página no encontrada',
  heroText: 'La dirección que busca no está disponible o ha cambiado.',
  sections: [],
  cta: { title: 'Volver a VERY AQUAFABA', href: '/es/', label: 'Ir al inicio' },
});

export const spanishNativePages = {
  '/es/aviso-legal/': legalNoticeEs,
  '/es/404-error/': notFoundEs,
};
