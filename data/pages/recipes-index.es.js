// Recipe hub (/es/recetas-de-aquafaba/): Spanish (full language, 16 December 2026). Written by seo/es-tr/import.mjs from the translated pieces;
// fix a sentence in seo/es-tr/local/ or fixed.json and run the import again, never here.
import { localeChrome } from '../locale-chrome';
import { recipeLanguages } from '../recipe-languages';

const { languages, navigation, footer } = localeChrome('es');

export const recipesIndexEs = {
  ...{
  "page": {
    "elementorPageId": "87",
    "currentLanguage": "ES",
    "logoHref": "/es/",
    "headerIds": {
      "root": "bfa9b42",
      "logoContainer": "1f922e4",
      "logoWidget": "3512872",
      "rightContainer": "1efe4c6",
      "navContainer": "538046f",
      "navWidget": "4672801",
      "languageContainer": "e7e16be",
      "languageWidget": "3a4e9d3"
    }
  },
  "seo": {
    "title": "Recursos y recetas de aquafaba | VERY AQUAFABA",
    "description": "Descubra recetas probadas e ideas de VERY AQUAFABA. Use nuestros formatos líquido y en polvo a granel para crear platos de alto rendimiento",
    "image": "/wp-content/uploads/2025/09/VERYAQUAFABA_RECIPES_COVER.webp"
  },
  "hero": {
    "desktopTitleImage": "/wp-content/uploads/2025/09/AQUAFABA_TITLE_RESOURCES-AND-RECIPES-1.svg",
    "desktopTitleAlt": "RECURSOS Y RECETAS DE AQUAFABA",
    "mobileTitleImage": "/wp-content/uploads/2025/09/AQUAFABA_TITLE_RESOURCES-AND-RECIPES.svg",
    "mobileTitleAlt": "Título RECURSOS Y RECETAS",
    "title": "Aprenda, cocine y cree con aquafaba"
  },
  "intro": {
    "leadHtml": "Bienvenido a nuestras recetas con aquafaba, su recurso profesional para dominar este ingrediente versátil.<br />La aquafaba es <strong>el líquido de los garbanzos cocidos</strong>, apreciado por sus <strong>propiedades para montar, ligar y emulsionar</strong>. Se usa en la pastelería moderna, la panadería, las salsas e incluso los cócteles como <strong>sustituto funcional del huevo</strong>.",
    "splitHtml": "Aquí encontrará dos secciones:</p><p><strong>• GUÍAS Y PASO A PASO:</strong> para entender qué es la aquafaba y cómo trabajarla<br /><strong>• RECETAS:</strong> para aplicarla directamente en preparaciones dulces, saladas y bebidas"
  },
  "guides": {
    "title": "Guías y paso a paso",
    "items": [
      {
        "href": "/aquafaba-recipes/aquafaba-101/",
        "label": "aquafaba 101: la guía completa"
      },
      {
        "href": "/aquafaba-recipes/how-to-make-aquafaba/",
        "label": "Cómo hacer aquafaba en casa"
      },
      {
        "href": "/aquafaba-recipes/how-to-use-aquafaba-in-baking/",
        "label": "cómo usar la aquafaba en repostería"
      },
      {
        "href": "/aquafaba-recipes/egg-ratio/",
        "label": "cuánta aquafaba equivale a un huevo"
      },
      {
        "href": "/aquafaba-recipes/how-to-store-and-freeze-aquafaba/",
        "label": "cómo conservar y congelar la aquafaba"
      }
    ]
  },
  "recipes": {
    "title": "recetas",
    "subtitle": "Dé rienda suelta a su creatividad con las recetas con aquafaba",
    "banner": "/wp-content/uploads/2025/09/BANNER_AQUAFABAQUAFABA.svg",
    "items": [
      {
        "title": "merengues\ncon aquafaba",
        "href": "/aquafaba-recipes/meringues/",
        "image": "/wp-content/uploads/2025/09/AQUAFABA_RECIPES_MINI_LEMON-PIE.webp",
        "alt": "Foto de merengues horneados con aquafaba"
      },
      {
        "title": "macarons\ncon aquafaba",
        "href": "/aquafaba-recipes/macarons/",
        "image": "/wp-content/uploads/2025/09/AQUAFABA_RECIPES_MINI_MACARON.webp",
        "alt": "Foto de macarons horneados con aquafaba"
      },
      {
        "title": "mayonesa\ncon aquafaba",
        "href": "/aquafaba-recipes/mayonnaise/",
        "image": "/wp-content/uploads/2025/09/AQUAFABA_RECIPES_MINI_MAYONNAISE.webp",
        "alt": "Foto de mayonesa hecha con aquafaba"
      },
      {
        "title": "cócteles\ncon aquafaba",
        "href": "/aquafaba-recipes/whiskey-sour/",
        "image": "/wp-content/uploads/2025/09/VERYAQUAFABA_RECIPES_MINI_PISCOSOUR.webp",
        "alt": "Foto de un cóctel sour hecho con aquafaba"
      },
      {
        "title": "bizcochos\ncon aquafaba",
        "href": "/aquafaba-recipes/chocolate-mousse/",
        "image": "/wp-content/uploads/2025/09/AQUAFABA_RECIPES_MINI_CHOCOLATE.webp",
        "alt": "Foto de mousse de chocolate hecha con aquafaba"
      },
      {
        "title": "Pavlova\ncon aquafaba",
        "href": "/aquafaba-recipes/pavlova/",
        "image": "/wp-content/uploads/2025/09/VERYAQUAFABA_RECIPES_MINI_PAVLOVA.webp",
        "alt": "Foto de pavlova hecha con aquafaba"
      }
    ]
  },
  "productCta": {
    "title": "deje las latas, pásese a lo profesional",
    "subtitle": "Pásese a VERY AQUAFABA, la solución profesional lista para usar",
    "products": [
      {
        "key": "powder",
        "titleImage": "/wp-content/uploads/2025/09/AQUAFABA_TITLE_POWDER-1.svg",
        "packImage": "/wp-content/uploads/2025/09/VERYAQUAFABA_PACKS_POWDER.webp",
        "packSrcSet": "/wp-content/uploads/2025/09/VERYAQUAFABA_PACKS_POWDER.webp 717w, /wp-content/uploads/2025/09/VERYAQUAFABA_PACKS_POWDER-280x300.webp 280w",
        "alt": "Proveedor de aquafaba en polvo: envases para uso individual y a granel para cocinas profesionales",
        "text": "Fácil de almacenar y de dosificar, muy práctica para fábricas, panaderías y cocinas profesionales."
      },
      {
        "key": "liquid",
        "titleImage": "/wp-content/uploads/2025/09/AQUAFABA_TITLE_LIQUID-1.svg",
        "packImage": "/wp-content/uploads/2025/09/VERYAQUAFABA_PACKS-LIQUIDE.webp",
        "packSrcSet": "/wp-content/uploads/2025/09/VERYAQUAFABA_PACKS-LIQUIDE.webp 717w, /wp-content/uploads/2025/09/VERYAQUAFABA_PACKS-LIQUIDE-280x300.webp 280w",
        "alt": "Proveedor de aquafaba líquida: envases para uso individual y a granel para cocinas profesionales",
        "text": "Lista para verter y usar, pensada para panaderías, bares y cocinas."
      }
    ],
    "action": {
      "label": "ver los productos",
      "href": "/buy-aquafaba/"
    }
  }
},
  languages: recipeLanguages, navigation, footer,
};
