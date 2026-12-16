// Products (/es/comprar-aquafaba/): Spanish (full language, 16 December 2026). Written by seo/es-tr/import.mjs from the translated pieces;
// fix a sentence in seo/es-tr/local/ or fixed.json and run the import again, never here.
import { localeChrome } from '../locale-chrome';
import { buyLanguages } from '../buy-languages.js';

const { languages, navigation, footer } = localeChrome('es');

export const buyEs = {
  ...{
  "page": {
    "locale": "es-ES",
    "currentLanguage": "ES",
    "elementorPageId": "85",
    "logoHref": "/es/",
    "headerIds": {
      "root": "8d7309f",
      "logoContainer": "8482230",
      "logoWidget": "55a886b",
      "rightContainer": "3b528dd",
      "navContainer": "7623423",
      "navWidget": "ad73efc",
      "languageContainer": "1853198",
      "languageWidget": "f719a48"
    }
  },
  "seo": {
    "title": "Productos | VERY AQUAFABA",
    "description": "Compre las alternativas vegetales al huevo de VERY AQUAFABA, en líquido y en polvo, pensadas para cocinas profesionales y producción industrial.",
    "image": "/wp-content/uploads/2025/09/VERYAQUAFABA_PRODUCT_COVER.webp"
  },
  "hero": {
    "titleImage": "/wp-content/uploads/2025/09/AQUAFABA_TITLE_TWO-VERSIONS.svg",
    "title": "Usted elige, infinitas creaciones",
    "products": [
      {
        "key": "powder",
        "titleImage": "/wp-content/uploads/2025/09/AQUAFABA_TITLE_POWDER-1.svg",
        "packImage": "/wp-content/uploads/2025/09/VERYAQUAFABA_PACKS_POWDER.webp",
        "packSrcSet": "/wp-content/uploads/2025/09/VERYAQUAFABA_PACKS_POWDER.webp 717w, /wp-content/uploads/2025/09/VERYAQUAFABA_PACKS_POWDER-280x300.webp 280w",
        "alt": "Proveedor de aquafaba en polvo: envases para uso individual y a granel para cocinas profesionales"
      },
      {
        "key": "liquid",
        "titleImage": "/wp-content/uploads/2025/09/AQUAFABA_TITLE_LIQUID-1.svg",
        "packImage": "/wp-content/uploads/2025/09/VERYAQUAFABA_PACKS-LIQUIDE.webp",
        "packSrcSet": "/wp-content/uploads/2025/09/VERYAQUAFABA_PACKS-LIQUIDE.webp 717w, /wp-content/uploads/2025/09/VERYAQUAFABA_PACKS-LIQUIDE-280x300.webp 280w",
        "alt": "Proveedor de aquafaba líquida: envases para uso individual y a granel para cocinas profesionales"
      }
    ],
    "actions": [
      {
        "label": "pida las fichas técnicas",
        "href": "#contact"
      },
      {
        "label": "pida muestras gratis",
        "href": "#contact"
      }
    ]
  },
  "intro": {
    "title": "más que agua de garbanzo",
    "image": "/wp-content/uploads/2025/09/PHOTO_CHICKPEAS-768x961.webp",
    "imageSrcSet": "/wp-content/uploads/2025/09/PHOTO_CHICKPEAS-768x961.webp 768w, /wp-content/uploads/2025/09/PHOTO_CHICKPEAS-240x300.webp 240w, /wp-content/uploads/2025/09/PHOTO_CHICKPEAS-818x1024.webp 818w, /wp-content/uploads/2025/09/PHOTO_CHICKPEAS-1227x1536.webp 1227w, /wp-content/uploads/2025/09/PHOTO_CHICKPEAS.webp 1438w",
    "paragraphs": [
      "La aquafaba es el líquido que se obtiene al cocer garbanzos. Los cocineros caseros llevan años experimentando con ella, pero los resultados suelen ser irregulares.",
      "VERY AQUAFABA toma esta base natural y la convierte en un ingrediente profesional: filtrada, refinada y estandarizada para un resultado fiable en cada lote. Clean-label y fácil de manejar, está pensada para dar a cocineros, panaderos y fabricantes una capacidad estable de montar, ligar y emulsionar, a escala."
    ]
  },
  "technical": {
    "title": "Especificaciones técnicas",
    "items": [
      "Vida útil: de 6 a 24 meses según el formato",
      "Conservación: a temperatura ambiente el polvo, refrigerado el líquido una vez abierto",
      "Origen: garbanzos cultivados en Europa",
      "Certificaciones: vegano, sin alérgenos, clean-label, HALAL, KOSHER, NUTRISCORE A"
    ],
    "action": {
      "label": "pida las fichas técnicas",
      "href": "#contact"
    }
  },
  "comparison": {
    "title": "¿Mejor que el huevo?",
    "subtitle": "Juzgue usted",
    "featureLabel": "CARACTERÍSTICA",
    "eggsLabel": "HUEVOS",
    "rows": [
      {
        "feature": "Sin alérgenos",
        "egg": "Alérgeno principal"
      },
      {
        "feature": "Sin colesterol",
        "egg": "Contienen colesterol"
      },
      {
        "feature": "Estable a temperatura ambiente",
        "egg": "Necesitan refrigeración, vida útil limitada"
      },
      {
        "feature": "Riesgo sanitario",
        "egg": "Riesgo de salmonela, gripe aviar, contaminación"
      },
      {
        "feature": "Estabilidad de precio",
        "egg": "Varían con el coste del pienso, las enfermedades y los sobresaltos del suministro"
      },
      {
        "feature": "De origen vegetal",
        "egg": "Producto animal"
      },
      {
        "feature": "Eficiencia de recursos",
        "egg": "Ganadería intensiva en recursos"
      }
    ]
  },
  "formats": {
    "title": "Elija el formato que le conviene",
    "items": [
      {
        "key": "powder",
        "titleImage": "/wp-content/uploads/2025/09/TITLE_AQUAFABA_POWDER_DOUBLE.svg",
        "lines": [
          [
            "BOLSA DE 30 g",
            "= 15 claras"
          ],
          [
            "BOLSA DE 200 g",
            "= 100 claras"
          ],
          [
            "BOLSA DE 3 kg",
            "= 1500 claras"
          ]
        ]
      },
      {
        "key": "liquid",
        "titleImage": "/wp-content/uploads/2025/09/TITLE_AQUAFABA-_LIQUID_DOUBLE.svg",
        "lines": [
          [
            "TETRAPAK DE 1 L",
            "= 33 claras"
          ],
          [
            "BAG-IN-BOX DE 10 L",
            "= 330 claras"
          ],
          [
            "IBC DE 1 T",
            "= 33.000 claras"
          ]
        ]
      }
    ],
    "action": {
      "label": "pida muestras gratis",
      "href": "#contact"
    }
  },
  "industrial": {
    "title": "Fabricantes industriales",
    "subtitle": "crezca con confianza",
    "text": "De las pruebas de laboratorio a la producción completa, VERY AQUAFABA crece con usted. Disponible en formatos líquidos y en polvo a granel, está pensada para integrarse con facilidad en las líneas de producción industrial, con el mismo resultado fiable tanto en lotes piloto como en producción a plena escala.",
    "image": "/wp-content/uploads/2025/09/PHOTO_USINE-1024x863.webp",
    "imageSrcSet": "/wp-content/uploads/2025/09/PHOTO_USINE-1024x863.webp 1024w, /wp-content/uploads/2025/09/PHOTO_USINE-300x253.webp 300w, /wp-content/uploads/2025/09/PHOTO_USINE-768x647.webp 768w, /wp-content/uploads/2025/09/PHOTO_USINE.webp 1440w",
    "action": {
      "label": "pida muestras gratis",
      "href": "#contact"
    }
  },
  "faq": {
    "title": "Preguntas frecuentes",
    "items": [
      {
        "question": "P: ¿qué es la aquafaba?",
        "answer": "R: El líquido de los garbanzos cocidos."
      },
      {
        "question": "P: ¿Puedo hacerla yo mismo?",
        "answer": "R: SÍ, guarde el agua de los garbanzos y redúzcala si es muy líquida."
      },
      {
        "question": "P: ¿Qué es VERY AQUAFABA?",
        "answer": "R: Una versión estandarizada para uso profesional\ne industrial."
      },
      {
        "question": "P: ¿Cuánto equivale a un huevo?",
        "answer": "R: VERY AQUAFABA líquida 1 L = 33 claras\n⮕ 1 clara ≈ 30 g de líquido\nVERY AQUAFABA en polvo 200 g = 100 claras\n⮕1 clara ≈ 2 g de polvo"
      },
      {
        "question": "P: ¿Puedo usarla para merengues?",
        "answer": "R: SÍ, móntela con azúcar igual que la clara."
      },
      {
        "question": "P: ¿Puedo usarla en cócteles?",
        "answer": "R: SÍ, muy buena para sours con espuma."
      },
      {
        "question": "P: ¿Puedo usarla para mayonesa?",
        "answer": "R: SÍ, emulsiones estables y cremosas sin huevo."
      },
      {
        "question": "P: ¿Sabe a garbanzo?",
        "answer": "R: En el envase tiene una ligera nota tostada de la cocción de los garbanzos. Una vez agitada en el cóctel, la nota desaparece."
      },
      {
        "question": "P: ¿Cuál es su vida útil?",
        "answer": "R: Hasta 24 meses (según el formato)"
      }
    ]
  },
  "contact": {
    "title": "¡Escríbanos!",
    "subtitle": "Tanto si busca envases pequeños para su cocina como grandes volúmenes para su línea de producción, estamos aquí para ayudarle",
    "formLocale": "es-ES",
    "formLabels": {
      "name": "Su nombre",
      "email": "Su correo electrónico",
      "message": "Su mensaje",
      "submit": "Enviar mensaje",
      "aria": "Formulario de contacto"
    },
    "businessTitle": "datos de contacto de la empresa",
    "headquartersLabel": "SEDE:",
    "emailLabel": "Correo electrónico",
    "email": "info@theveryfood.co",
    "headquarters": [
      "MAISON MÉDELYS",
      "Bât. F5C, PLA, CP 50169",
      "9 avenue de Normandie, 94150 Rungis",
      "FRANCIA"
    ],
    "interests": [
      "Pedir muestras gratis",
      "Pedir fichas técnicas",
      "Otras consultas"
    ]
  }
},
  languages: buyLanguages, navigation, footer,
};
