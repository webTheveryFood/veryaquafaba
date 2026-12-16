// Home (/es/): Spanish (full language, 16 December 2026). Written by seo/es-tr/import.mjs from the translated pieces;
// fix a sentence in seo/es-tr/local/ or fixed.json and run the import again, never here.
import { localeChrome } from '../locale-chrome';

const { languages, navigation, footer } = localeChrome('es');

export const homeEs = {
  ...{
  "seo": {
    "title": "¿Qué es la aquafaba? VERY AQUAFABA sustituye al huevo",
    "description": "Aquafaba: el agua de garbanzo que sustituye la clara. VERY AQUAFABA, sustituto del huevo clean-label y sin alérgenos para cocineros, panaderos y fabricantes.",
    "image": "/wp-content/uploads/2025/09/VERYAQUAFABA_RESOURCES_COVER.webp"
  },
  "hero": {
    "logo": "/wp-content/uploads/2025/09/VERYAQUAFABA_LOGO-3.svg",
    "title": "¡Adiós a las claras!",
    "primaryAction": {
      "label": "descubra la aquafaba",
      "href": "/buy-aquafaba/"
    },
    "secondaryAction": {
      "label": "pida muestras gratis",
      "href": "/buy-aquafaba/#contact"
    }
  },
  "about": {
    "title": "¿Qué es la aquafaba?",
    "leftImage": "/wp-content/uploads/2025/09/AQUAFABA_MACARON_CHICKPEAS_EN.svg",
    "rightImage": "/wp-content/uploads/2025/09/AQUAFABA_MACARON_FLOWER_EN.svg",
    "leftAlt": "Garbanzos",
    "rightAlt": "100% vegetal, sin gluten",
    "paragraphs": [
      "La aquafaba es el agua de cocción de los garbanzos, pero en buenas manos se convierte en un potente sustituto de la clara en una gran variedad de recetas. También puede sustituir al huevo entero en algunas aplicaciones donde intervienen sus propiedades naturales para emulsionar y ligar.",
      "Nuestra solución, VERY AQUAFABA, es una alternativa vegetal al huevo creada para cocinas profesionales y producción industrial, que rinde como la clara sin los alérgenos, los riesgos de suministro ni los problemas de almacenamiento.",
      "A diferencia del agua de garbanzo casera, se procesa con cuidado para eliminar los olores no deseados, asegurar una concentración regular y dar resultados previsibles lote tras lote. Disponible en líquido y en polvo, se monta en espumas estables para merengues, postres y cócteles, y liga de forma fiable en la repostería y en salsas como la mayonesa.",
      "Montar, ligar, emulsionar: VERY AQUAFABA es el sustituto del huevo clean-label que ofrece un resultado regular a cocineros, panaderos, bartenders y fabricantes de Europa, Norteamérica y Australia."
    ],
    "action": {
      "label": "saber más",
      "href": "/buy-aquafaba/"
    }
  },
  "products": {
    "title": "POLVO O LÍQUIDO, USTED ELIGE",
    "subtitle": "Dos versiones, infinitas posibilidades",
    "items": [
      {
        "key": "powder",
        "titleImage": "/wp-content/uploads/2025/09/AQUAFABA_TITLE_POWDER-1.svg",
        "packImage": "/wp-content/uploads/2025/09/VERYAQUAFABA_PACKS_POWDER.webp",
        "packSrcSet": "/wp-content/uploads/2025/09/VERYAQUAFABA_PACKS_POWDER.webp 717w, /wp-content/uploads/2025/09/VERYAQUAFABA_PACKS_POWDER-280x300.webp 280w",
        "packAlt": "Proveedor de aquafaba en polvo: envases para uso individual y a granel para cocinas profesionales",
        "text": "Fácil de almacenar y de dosificar, muy práctica para fábricas, panaderías y cocinas profesionales."
      },
      {
        "key": "liquid",
        "titleImage": "/wp-content/uploads/2025/09/AQUAFABA_TITLE_LIQUID-1.svg",
        "packImage": "/wp-content/uploads/2025/09/VERYAQUAFABA_PACKS-LIQUIDE.webp",
        "packSrcSet": "/wp-content/uploads/2025/09/VERYAQUAFABA_PACKS-LIQUIDE.webp 717w, /wp-content/uploads/2025/09/VERYAQUAFABA_PACKS-LIQUIDE-280x300.webp 280w",
        "packAlt": "Proveedor de aquafaba líquida: envases para uso individual y a granel para cocinas profesionales",
        "text": "Lista para verter y usar, pensada para panaderías, bares y cocinas."
      }
    ],
    "action": {
      "label": "ver los productos",
      "href": "/buy-aquafaba/"
    }
  },
  "benefits": {
    "title": "¿por qué los profesionales eligen very aquafaba?",
    "items": [
      {
        "image": "/wp-content/uploads/2025/09/VERYAQUAFABA_RTB_EN_PERFORMANCE.svg",
        "alt": "Aquafaba, rendimiento fiable",
        "text": "Espumas firmes y emulsiones duraderas"
      },
      {
        "image": "/wp-content/uploads/2025/09/VERYAQUAFABA_RTB_EN_SHELF-LIFE.svg",
        "alt": "Aquafaba, vida útil",
        "text": "Mejora la estabilidad del producto"
      },
      {
        "image": "/wp-content/uploads/2025/09/VERYAQUAFABA_RTB_EN_ALLERGEN-FREE.svg",
        "alt": "Aquafaba SIN ALÉRGENOS",
        "text": "Sin huevo, lácteos, gluten ni soja"
      },
      {
        "image": "/wp-content/uploads/2025/09/VERYAQUAFABA_RTB_EN_EMISSIONS.svg",
        "alt": "Aquafaba, menos emisiones",
        "text": "Menos CO₂ y menos alimentos tirados"
      },
      {
        "image": "/wp-content/uploads/2025/09/VERYAQUAFABA_RTB_EN_PRICE.svg",
        "alt": "Aquafaba, rentable",
        "text": "Ahorra almacenamiento y se tira menos"
      }
    ]
  },
  "recipes": {
    "title": "de los macarons a la mayonesa",
    "subtitle": "La aquafaba no es solo un sustituto, es una herramienta versátil para las cocinas modernas",
    "items": [
      {
        "title": "merengues",
        "image": "/wp-content/uploads/2025/09/AQUAFABA_RECIPES_MINI_LEMON-PIE.webp",
        "alt": "Foto de merengues horneados con aquafaba",
        "text": "Crujientes por fuera, tiernos por dentro"
      },
      {
        "title": "macarons",
        "image": "/wp-content/uploads/2025/09/AQUAFABA_RECIPES_MINI_MACARON.webp",
        "alt": "Foto de macarons horneados con aquafaba",
        "text": "Una estructura impecable sin huevo"
      },
      {
        "title": "mayonesa",
        "image": "/wp-content/uploads/2025/09/AQUAFABA_RECIPES_MINI_MAYONNAISE.webp",
        "alt": "Foto de mayonesa hecha con aquafaba",
        "text": "Emulsiones cremosas y estables"
      },
      {
        "title": "cócteles",
        "image": "/wp-content/uploads/2025/09/VERYAQUAFABA_RECIPES_MINI_PISCOSOUR.webp",
        "alt": "Foto de un cóctel sour hecho con aquafaba",
        "text": "Sours y fizzes con espuma"
      },
      {
        "title": "bizcochos",
        "image": "/wp-content/uploads/2025/09/AQUAFABA_RECIPES_MINI_CHOCOLATE.webp",
        "alt": "Foto de mousse de chocolate hecha con aquafaba",
        "text": "Un subido ligero y estable"
      },
      {
        "title": "Pavlova",
        "image": "/wp-content/uploads/2025/09/VERYAQUAFABA_RECIPES_MINI_PAVLOVA.webp",
        "alt": "Foto de pavlova hecha con aquafaba",
        "text": "Corteza crujiente y centro tierno"
      }
    ]
  },
  "industry": {
    "title": "CONFIANZA EN TODA LA INDUSTRIA ALIMENTARIA",
    "subtitle": "Cocineros, distribuidores y fabricantes confían en nosotros",
    "partners": [
      {
        "label": "Amazon",
        "href": "https://www.amazon.de/-/en/stores/theVERYfoodco/page/1B4E41E4-41CA-407B-9161-184E81D46374?is_byline_deeplink=true&deeplink=1B4E41E4-41CA-407B-9161-184E81D46374&redirect_store_id=1B4E41E4-41CA-407B-9161-184E81D46374&lp_asin=B0FL2TKK34&ref_=ast_bln",
        "image": "/wp-content/uploads/2025/09/Logo_amazon.webp"
      },
      {
        "label": "Ankorstore",
        "href": "https://fr.ankorstore.com/login?previous=/brand/the-very-food-48843/extrait-de-pois-chiche-pour-remplacer-le-blanc-doeuf-very-aquafaba-1l-tba-5429281",
        "image": "/wp-content/uploads/2025/09/Logo_Ankorstore.webp"
      },
      {
        "label": "Instantchef",
        "href": "https://instantchef.com/products/aquafaba-1l",
        "image": "/wp-content/uploads/2025/09/Logo_Instant-Chef.webp"
      },
      {
        "label": "Maison-Medelys",
        "href": "https://pro.medelys.fr/products/aquafaba-1l",
        "image": "/wp-content/uploads/2025/09/Logo_Maison-Medelys_2.webp"
      },
      {
        "label": "The-cocktailist",
        "href": "https://thecocktailist.fr/produits/aquafaba-cocktails/",
        "image": "/wp-content/uploads/2025/09/Logo_The-cocktailist-.webp"
      },
      {
        "label": "JMillet",
        "href": "https://milliet.fr/ProduitRecherche.aspx?Google=44519#",
        "image": "/wp-content/uploads/2025/09/Logo_JMillet_2.webp"
      },
      {
        "label": "Qualifirst",
        "href": "https://www.qualifirst.com/fr_CA/food/preserving_and_balancing_agents/vegan-egg-white-substitute-l-28440?srsltid=AfmBOoqkjbQkuL8frin-nPji0vkm0og6AzX7JiB3XSt-9Pl4d69vNC_A#attr=",
        "image": "/wp-content/uploads/2025/09/Logo_Qualityfirst_2.webp"
      },
      {
        "label": "Horeca-Totaal",
        "href": "https://bestellen.horeca-totaal.be/",
        "image": "/wp-content/uploads/2025/09/Logo_Horeca-Totaal.webp"
      },
      {
        "label": "Baba-Gourmet",
        "href": "https://www.babagourmet.de/Baba-Gourmet",
        "image": "/wp-content/uploads/2025/09/Logo_Baba-gourmet.webp"
      },
      {
        "label": "Chokladhuset",
        "href": "https://www.chokladhusetlimhamn.se/product/aquafaba-1l?srsltid=AfmBOorFLc8SRDlMHdhLEMf5PR1ftqoatELMYzr2t_nirqznS9Icqr8u",
        "image": "/wp-content/uploads/2025/09/Logo_Chokladhuset.webp"
      },
      {
        "label": "Vitodistribution",
        "href": "https://www.vitodistribution.fr/",
        "image": "/wp-content/uploads/2025/09/Logo_Maison-Vito.webp"
      },
      {
        "label": "Botanica",
        "href": "https://botanicaspices.be/en/collections/aquafaba/products/very-aquafaba-vloeibaar-1l",
        "image": "/wp-content/uploads/2025/09/Logo_Botanica.webp"
      },
      {
        "label": "Provencale",
        "href": "https://webshop.provencale.lu/a/10039300/aquafaba-vegetale-1-l",
        "image": "/wp-content/uploads/2025/09/Aquafaba_Logo_Provencale.webp"
      },
      {
        "label": "Apromo",
        "href": "https://apromotrading.com.au/item.php?code=AQUA1L",
        "image": "/wp-content/uploads/2025/09/Aquafaba_logo_Apromo.webp"
      }
    ]
  },
  "cta": {
    "title": "¿Listo para cocinar de forma más inteligente?",
    "subtitle": "Lleve hoy VERY AQUAFABA a su cocina o a su línea de producción",
    "primaryAction": {
      "label": "ver los productos",
      "href": "/buy-aquafaba/"
    },
    "secondaryAction": {
      "label": "pida muestras gratis",
      "href": "/buy-aquafaba/#contact"
    }
  }
},
  currentLanguage: 'ES', languages, logoHref: '/es/', navigation, footer,
};
