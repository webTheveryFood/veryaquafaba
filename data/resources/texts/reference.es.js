// reference pages: Spanish (full language, 16 December 2026). Written by seo/es-tr/import.mjs from the translated pieces;
// fix a sentence in seo/es-tr/local/ or fixed.json and run the import again, never here.
export default {
  "reconstitution": {
    "title": "Aquafaba en polvo: {white_powder} g y {white_water} ml de agua por clara",
    "h1": "¿Cómo se usa la aquafaba en polvo?",
    "crumb": "Reconstitución del polvo",
    "eyebrow": "Referencia técnica",
    "enquiryLabel": "Reconstitución del polvo",
    "description": "Reconstituya {white_powder} g de aquafaba en polvo con {white_water} ml de agua por cada clara, enfríela y móntela. La dosis de cada receta y una tabla de 1 a 20 claras.",
    "lead": "La aquafaba en polvo es un sustituto vegetal de la clara que se reconstituye con agua antes de usarlo. Dos gramos en {white_water} ml de agua equivalen a una clara, y una vez fría se monta en merengue, se incorpora a una mousse o emulsiona una mayonesa. Abajo, la dosis de cada una de nuestras recetas, la conversión para cualquier receta que cuente en claras y cuánto da una bolsa.",
    "figures": true,
    "sections": [
      {
        "id": "rule",
        "title": "¿Cuánta aquafaba en polvo sustituye una clara?",
        "html": "<p>Las recetas cuentan claras, así que el polvo también. Donde el líquido sustituye una clara con {white_liquid} g, el polvo la sustituye con {white_powder} g reconstituidos en {white_water} ml de agua, que dan {white_total} g de aquafaba, equivalentes a la misma masa de líquido. Cuente las claras de su receta, y la conversión de abajo es la misma tenga el formato que tenga.</p>"
      },
      {
        "id": "batch",
        "title": "Cómo usar la aquafaba en polvo en sus recetas",
        "html": "<p>Para nuestras recetas, esto es lo que va a la báscula. Pese el polvo en una báscula de precisión; el agua se mide en mililitros.</p>\n<table class=\"va-guide-grid va-guide-grid--wrap\">\n<thead><tr><th scope=\"col\">Receta</th><th scope=\"col\">Polvo</th><th scope=\"col\">Agua</th><th scope=\"col\">Aquafaba obtenida</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Receta\"><a href=\"{meringue_href}\">Merengue</a>, una tanda ({meringue_eggs} claras)</td><td data-label=\"Polvo\">{meringue_powder} g</td><td data-label=\"Agua\">{meringue_water} ml</td><td data-label=\"Aquafaba obtenida\">{meringue_dose} g</td></tr>\n<tr><td data-label=\"Receta\"><a href=\"{macarons_href}\">Macarons</a>, una tanda ({macarons_eggs} claras)</td><td data-label=\"Polvo\">{macarons_powder} g</td><td data-label=\"Agua\">{macarons_water} ml</td><td data-label=\"Aquafaba obtenida\">{macarons_dose} g</td></tr>\n<tr><td data-label=\"Receta\"><a href=\"{chocolate_mousse_href}\">Mousse de chocolate</a>, una tanda ({chocolate_mousse_eggs} claras)</td><td data-label=\"Polvo\">{chocolate_mousse_powder} g</td><td data-label=\"Agua\">{chocolate_mousse_water} ml</td><td data-label=\"Aquafaba obtenida\">{chocolate_mousse_dose} g</td></tr>\n<tr><td data-label=\"Receta\"><a href=\"{mayonnaise_href}\">Mayonesa</a>, una tanda</td><td data-label=\"Polvo\">{mayonnaise_powder} g</td><td data-label=\"Agua\">{mayonnaise_water} ml</td><td data-label=\"Aquafaba obtenida\">{mayonnaise_dose} g</td></tr>\n<tr><td data-label=\"Receta\"><a href=\"{cocktails_href}\">Whiskey sour</a>, una copa</td><td data-label=\"Polvo\">{cocktails_powder} g</td><td data-label=\"Agua\">{cocktails_water} ml</td><td data-label=\"Aquafaba obtenida\">{cocktails_dose} ml</td></tr>\n</tbody>\n</table>\n<p>Cada guía tiene una calculadora de cantidades que escala su receta a cualquier número de tandas, en líquido y en polvo con su agua.</p>"
      },
      {
        "id": "table",
        "title": "¿Cómo se convierten las claras en aquafaba en polvo?",
        "html": "<p>Cuente las claras de su receta y busque la fila. La última columna es la aquafaba que tendrá en el bol.</p>\n{reconstitution_table}\n<p>Para una receta que cuenta en huevos enteros, la <a href=\"{baking_calc_href}\">calculadora de sustitución</a> convierte huevos, claras y yemas en polvo con su agua.</p>"
      },
      {
        "id": "pouch",
        "title": "¿Cuánta aquafaba da una bolsa?",
        "html": "<p>Una bolsa parece poca cosa al lado de un litro de líquido, hasta que se le añade el agua. Esto es lo que da cada una:</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Bolsa</th><th scope=\"col\">Claras</th><th scope=\"col\">Agua que añadir</th><th scope=\"col\">Aquafaba que da</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Bolsa\">30 g</td><td data-label=\"Claras\">{powder_30g_whites}</td><td data-label=\"Agua que añadir\">{powder_30g_water}</td><td data-label=\"Aquafaba que da\">{powder_30g_total}</td></tr>\n<tr><td data-label=\"Bolsa\">200 g</td><td data-label=\"Claras\">{powder_200g_whites}</td><td data-label=\"Agua que añadir\">{powder_200g_water}</td><td data-label=\"Aquafaba que da\">{powder_200g_total}</td></tr>\n<tr><td data-label=\"Bolsa\">3 kg</td><td data-label=\"Claras\">{powder_3kg_whites}</td><td data-label=\"Agua que añadir\">{powder_3kg_water}</td><td data-label=\"Aquafaba que da\">{powder_3kg_total}</td></tr>\n</tbody>\n</table>\n<p>La bolsa de 30 g es una prueba: un servicio de sours o un par de tandas de merengue. La bolsa de 200 g es el tamaño de trabajo para una cocina o un bar. La bolsa de 3 kg es para una cocina profesional o una premezcla seca en una línea. Las tres están en <a href=\"{products_href}\">nuestros productos</a>.</p>"
      },
      {
        "id": "states",
        "title": "Cómo guardar el polvo y la aquafaba reconstituida",
        "html": "<p>El polvo pasa por tres estados, y cada uno pide algo distinto:</p>\n<ul>\n<li><strong>En la bolsa.</strong> Cerrada, se conserva al menos {unopened_months} meses a temperatura ambiente. Abierta, seca y cerrada en una balda, se conserva hasta la fecha de consumo preferente de la bolsa. Por eso la eligen las cocinas y los bares con poca rotación.</li>\n<li><strong>Reconstituida.</strong> A partir de aquí, trátela como el líquido. Reconstituya lo que necesita la tanda y enfríela a la temperatura de montado de la receta, {meringue_chill} °C para un merengue, antes de que entre en el bol. La aquafaba templada sube más despacio y da una espuma más débil.</li>\n<li><strong>En el bol.</strong> En las recetas montadas, la aquafaba se monta sola primero, así que reconstitúyala antes de acercarla a la harina de almendra o al azúcar. El polvo no es un atajo de mezcla en seco. La única excepción es una premezcla seca, una base de salsa o de horneado que un fabricante mezcla en seco, donde el polvo entra tal cual.</li>\n</ul>\n<p>Para el procedimiento de mezcla y el tiempo de reposo de su formato, pida la ficha técnica en nuestro <a href=\"{contact_href}\">formulario de contacto</a>.</p>"
      }
    ],
    "faq": [
      {
        "q": "¿Qué es la aquafaba en polvo?",
        "a": "La forma deshidratada de VERY AQUAFABA, que se reconstituye con agua antes de usarla. {white_powder} g de polvo más {white_water} ml de agua dan {white_total} g de aquafaba, equivalentes a la misma masa de aquafaba líquida, y {white_powder} g de polvo sustituyen una clara."
      },
      {
        "q": "¿Cuánta agua para {meringue_powder} g de polvo?",
        "a": "{meringue_water} ml, siguiendo la proporción de {white_water} ml por cada {white_powder} g. Es la dosis de una tanda de merengue, {meringue_eggs} claras."
      },
      {
        "q": "La tabla dice {white_total} g por clara. Mi receta dice {white_liquid} g. ¿Cuál uso?",
        "a": "Cuente en claras, no en gramos. Reconstituya {white_powder} g de polvo con {white_water} ml de agua por cada clara que sustituye la receta, y úselo todo. Los {white_total} g obtenidos sustituyen los {white_liquid} g de líquido que usaría la receta."
      },
      {
        "q": "¿Puedo reconstituir una bolsa entera de una vez?",
        "a": "Reconstituya lo que necesita la tanda. Seca y cerrada, la bolsa abierta se conserva hasta la fecha de consumo preferente de la bolsa, así que el resto espera a la siguiente tanda. Una vez reconstituida, la aquafaba se trata como el producto líquido."
      },
      {
        "q": "¿El polvo reconstituido se monta como el líquido?",
        "a": "Sí. Las guías funcionan igual con los dos. Enfríela antes a la temperatura de montado, {meringue_chill} °C para el merengue: la aquafaba templada sube más despacio y da una espuma más débil que no sostiene el azúcar."
      },
      {
        "q": "¿Dónde se vende el polvo?",
        "a": "Las bolsas de 30 g y 200 g, y la bolsa de 3 kg para profesionales, están en [nuestros productos]({products_href}). Una bolsa de 200 g sustituye {powder_200g_whites} claras."
      }
    ],
    "links": [
      {
        "href": "{meringue_href}",
        "label": "Merengue: ¿líquido o polvo?"
      },
      {
        "href": "{meringue_calc_href}",
        "label": "Calculadora de cantidades de merengue"
      },
      {
        "href": "{baking_calc_href}",
        "label": "Calculadora de sustitución"
      },
      {
        "href": "{professional_href}",
        "label": "Aquafaba para profesionales"
      },
      {
        "href": "{products_href}",
        "label": "Productos y formatos"
      }
    ]
  }
};
