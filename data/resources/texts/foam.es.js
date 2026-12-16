// foam pages: Spanish (full language, 16 December 2026). Written by seo/es-tr/import.mjs from the translated pieces;
// fix a sentence in seo/es-tr/local/ or fixed.json and run the import again, never here.
export default {
  "labels": {
    "eyebrow": "Espumante para cócteles",
    "checked": "octubre de 2026",
    "imbibeDate": "abril de 2025",
    "doses": {
      "foamee": "3 a 4 gotas por cóctel",
      "fee": "4 a 6 golpes por cóctel",
      "msb": "6 a 8 gotas por cóctel",
      "wonderfoam": "3 a 6 gotas por cóctel",
      "vegg": "1:1 en lugar de la clara de huevo"
    },
    "table": {
      "heads": [
        "Espumante",
        "Lo que indica la etiqueta",
        "Alcohol",
        "Alérgenos declarados",
        "Fuente"
      ],
      "values": {
        "Liquid": "Líquido",
        "Unopened: 12 months at room temperature. Opened: in the fridge, used within 30 days": "Cerrado: 12 meses a temperatura ambiente. Abierto: en la nevera, se usa en 30 días",
        "250 ml and 1 L bottles": "Botellas de 250 ml y de 1 L",
        "150 ml and 375 ml bottles": "Botellas de 150 ml y de 375 ml",
        "120 ml bottle": "Botella de 120 ml",
        "100 ml bottle": "Botella de 100 ml",
        "10 ml, 50 ml and 100 ml bottles": "Frascos de 10 ml, 50 ml y 100 ml",
        "50 ml and 100 ml bottles": "Frascos de 50 ml y 100 ml",
        "Not stated": "No indicado",
        "None listed": "Ninguno indicado",
        "None of the 14 EU allergens": "Ninguno de los 14 alérgenos de la UE",
        "Soy": "Soja",
        "Product label": "Etiqueta del producto"
      },
      "ingredients": {
        "very": "Agua, garbanzos. Sin aditivos ni conservantes.",
        "vegg": "Agua, emulgentes, metilcelulosa, ésteres de ácidos grasos, lecitina de soja, espesantes, maltodextrina, goma xantana, goma de acacia, conservante E211, antioxidante ácido ascórbico",
        "fee": "Agua, propilenglicol (E1520), polisorbato 80 (E433), sorbato potásico (E202), benzoato sódico (E211), ácido cítrico, extracto de limón",
        "foamee": "Extracto de saponina vegetal, agua, ácido cítrico",
        "wonderfoam": "Extracto de quillay, agua, goma arábiga, almidón modificado (E1450), benzoato sódico, sorbato potásico",
        "msb": "Alcohol (40 %), azúcar de caña ecológico, extracto de aroma natural, extractos botánicos, hierbas",
        "yanni": "Una emulsión alcohólica de origen vegetal",
        "fancy": "Almidón de maíz modificado",
        "pfaff": "Jarabe de tapioca, goma arábiga, polisorbato 80",
        "foammagic": "Maltodextrina, metilcelulosa, goma xantana"
      }
    }
  },
  "pages": {
    "cocktail-foamer": {
      "title": "Espumante de aquafaba para sours | VERY AQUAFABA",
      "h1": "Un espumante de aquafaba para sours",
      "crumb": "Espumante para cócteles",
      "description": "VERY AQUAFABA es un espumante para cócteles hecho de agua y garbanzos: {dose} ml por copa, primero el dry shake y después el agitado con hielo.",
      "lead": "Pregunte a un bartender por qué la clara de huevo sigue teniendo sitio en un sour y la respuesta suele estar encima del cóctel: una espuma blanca y espesa, con cuerpo para sostener la decoración. VERY AQUAFABA le da una alternativa de aquafaba a {dose} ml por copa, con el mismo dry shake seguido de un agitado con hielo. Si ya sabe preparar un sour, la técnica le resultará conocida. Lo que queda por ver es qué lleva el espumante, cómo entra en su receta y qué formato encaja con las copas que sirve.",
      "sections": [
        {
          "id": "swap",
          "title": "Cambie la clara, mantenga el método",
          "html": "<p>Nada más del montaje tiene que moverse. El destilado, el cítrico, el jarabe, la copa y la decoración se quedan como están. Ponga <b>{dose} ml de VERY AQUAFABA</b> en lugar de la clara de huevo, haga primero el dry shake y después añada el hielo y vuelva a agitar.</p>\n<p>Si ya prepara sours con clara, el <a href=\"{how_to_make_page_href}\">método para cualquier sour</a> le resultará familiar desde la primera comanda.</p>"
        },
        {
          "id": "sour",
          "title": "Lo que la aquafaba aporta a un sour",
          "html": "<p>La aquafaba ya se usa como alternativa a la clara de huevo por la espuma que da a un cóctel agitado.</p>\n<p>En {imbibe_date}, <a href=\"{imbibe_url}\">Imbibe probó seis espumantes veganos para cócteles</a> y describió el producto a base de aquafaba de su prueba como «{imbibe_quote}», con una espuma densa y cremosa y más cuerpo. Esa prueba se hizo con otro producto, no con VERY AQUAFABA, pero muestra por qué la aquafaba se ha vuelto útil detrás de la barra.</p>\n<p>VERY AQUAFABA está hecha de aquafaba, con agua y garbanzos en la etiqueta. La ligera nota tostada que tiene en el envase, de la cocción de los garbanzos, desaparece una vez agitada en el cóctel.</p>"
        },
        {
          "id": "label",
          "title": "Un espumante sin aditivos",
          "html": "<p>Dé la vuelta al envase y la lista de ingredientes es corta: <b>agua y garbanzos</b>, sin aditivos ni conservantes.</p>\n<p>Otros espumantes para cócteles siguen otros caminos: emulsionantes, gomas, celulosa, conservantes o extractos vegetales. Si los ingredientes importan en su barra, puede <a href=\"{foamer_ingredients_href}\">comparar las etiquetas de los espumantes una al lado de otra</a> y revisar cada producto con su propia etiqueta publicada.</p>"
        },
        {
          "id": "can",
          "title": "¿Por qué no abrir una lata?",
          "html": "<p>El líquido de una lata de garbanzos también es aquafaba, pero no se envasó para la barra.</p>\n<p>Cada conserva le puede dar un líquido distinto con el que trabajar, y además tiene que abrirla, escurrirla y hacer algo con los garbanzos. VERY AQUAFABA le da un producto definido y una dosis de trabajo de <b>{dose} ml por copa</b>, lista para servir desde la nevera.</p>\n<p>En el servicio, eso significa una sola receta que cualquiera en la barra puede seguir, en lugar de ajustarse a la lata que esté abierta.</p>"
        },
        {
          "id": "packs",
          "title": "¿Sours todas las noches, o unos pocos a la semana?",
          "html": "<p>Un <b>Tetrapak de 1 L da {drinks_1l} copas</b> a {dose} ml cada una. Una vez abierto, se conserva entre <b>{opened_temp} °C</b> y se usa en <b>{opened_days} días</b>.</p>\n<p>Si los sours salen de la barra solo de vez en cuando, el polvo le da más margen. Una <b>bolsa de 200 g da {drinks_200g} copas</b>, con <b>{powder} g de polvo y {water} ml de agua por copa</b>, y la bolsa abierta, seca y cerrada, se conserva hasta su fecha de consumo preferente.</p>\n<p>Para barras que sirven volúmenes mucho mayores, VERY AQUAFABA también está disponible en <a href=\"{bulk_foamer_href}\">bag-in-box de 10 L y bolsa de polvo de 3 kg</a>.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Qué es un espumante para cócteles?",
          "a": "Es el ingrediente que forma la espuma blanca sobre un sour agitado. La clara de huevo es la opción tradicional. VERY AQUAFABA usa aquafaba en su lugar, a {dose} ml por copa."
        },
        {
          "q": "¿La aquafaba hace espuma como la clara de huevo?",
          "a": "La aquafaba se usa como alternativa a la clara de huevo en cócteles con espuma. En una prueba de Imbibe de {imbibe_date} con seis espumantes veganos, un producto a base de aquafaba se describió como «{imbibe_quote}». Esa prueba no se hizo con VERY AQUAFABA."
        },
        {
          "q": "¿Cuánto espumante pongo por cóctel?",
          "a": "Use {dose} ml de VERY AQUAFABA líquida por copa, o {powder} g de polvo reconstituidos con {water} ml de agua."
        },
        {
          "q": "¿VERY AQUAFABA lleva alcohol?",
          "a": "No. VERY AQUAFABA contiene agua y garbanzos, así que el producto en sí no añade alcohol al cóctel."
        },
        {
          "q": "¿Sabe a garbanzo?",
          "a": "En el envase, VERY AQUAFABA tiene una ligera nota tostada de la cocción de los garbanzos. Una vez agitada en el cóctel, desaparece: la espuma no aporta sabor propio, y el sabor queda en el destilado, el cítrico, el jarabe y los demás ingredientes."
        },
        {
          "q": "¿Dónde compro VERY AQUAFABA para mi barra?",
          "a": "Puede [comprar aquafaba para cócteles]({where_to_buy_page_href}) en Amazon en Estados Unidos y Alemania, en InstantChef en Francia, y mediante el formulario de consulta en el resto de países."
        }
      ]
    },
    "foamer-ingredients": {
      "title": "¿Qué lleva su espumante para cócteles? | VERY AQUAFABA",
      "h1": "¿Qué lleva su espumante para cócteles?",
      "crumb": "Ingredientes del espumante",
      "description": "Compare los ingredientes de los espumantes para cócteles. VERY AQUAFABA declara agua y garbanzos, sin aditivos ni conservantes.",
      "lead": "Dé la vuelta a la botella. VERY AQUAFABA declara solo agua y garbanzos, sin aditivos ni conservantes. Otros espumantes para cócteles llegan al mismo resultado por otros caminos. Algunos usan gomas, emulsionantes, almidones o extractos vegetales, y algunos llevan alcohol. La tabla de abajo pone las etiquetas una al lado de otra para que vea lo que declara realmente cada producto.",
      "sections": [
        {
          "id": "labels",
          "title": "Las etiquetas, una al lado de otra",
          "html": "{labels_all}\n<p><b>Etiquetas revisadas: {labels_checked}.</b></p>\n<p>Las fórmulas de los productos pueden cambiar, así que cada fuente debe revisarse de nuevo antes de actualizar esta comparación.</p>"
        },
        {
          "id": "look",
          "title": "¿Qué mirar en la etiqueta de un espumante?",
          "html": "<p><b>Qué forma la espuma.</b> En VERY AQUAFABA, el ingrediente que hace espuma viene del propio garbanzo. En varios de los espumantes de arriba, la etiqueta declara en cambio ingredientes como metilcelulosa, polisorbato 80, extracto de saponina o almidón modificado.</p>\n<p><b>Si el producto lleva alcohol.</b> Ms. Better's declara un {msb_abv}% de alcohol y Dr Yanni's un {yanni_abv}%. VERY AQUAFABA no contiene alcohol, así que el producto en sí no añade alcohol al cóctel.</p>\n<p><b>Qué alérgenos se declaran.</b> VEGG White declara soja. El garbanzo no es uno de los {eu_allergens} alérgenos que las <a href=\"{eu_rules_href}\">normas europeas de información alimentaria</a> obligan a declarar, pero quien tenga una alergia conocida al garbanzo o a las legumbres debe evitarlo igualmente.</p>"
        },
        {
          "id": "try",
          "title": "Pruébelo en un sour que ya prepara",
          "html": "<p>No necesita una receta nueva para probar VERY AQUAFABA.</p>\n<p>Use <b>{dose} ml por copa</b>, dry shake y después agitado con hielo. Un <b>Tetrapak de 1 L da {drinks_1l} copas</b> y, una vez abierto, se usa en <b>{opened_days} días, conservado entre {opened_temp} °C</b>. Si solo sirve sours de vez en cuando, una <b>bolsa de 200 g da {drinks_200g} copas</b> y, una vez abierta, seca y cerrada, se conserva hasta la fecha de consumo preferente de la bolsa.</p>\n<p>Empiece por algo que ya está en su carta, como un <a href=\"{pisco_sour_href}\">pisco sour</a>, y compare el resultado en un cóctel que ya conoce.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Qué espumante para cócteles no lleva aditivos?",
          "a": "VERY AQUAFABA declara solo agua y garbanzos, sin aditivos ni conservantes."
        },
        {
          "q": "¿VERY AQUAFABA lleva conservantes?",
          "a": "No. La etiqueta declara agua y garbanzos. Los envases cerrados se conservan al menos {unopened_months} meses a temperatura ambiente. Una vez abierto, el líquido se conserva entre {opened_temp} °C y se usa en {opened_days} días."
        },
        {
          "q": "¿VERY AQUAFABA es vegana?",
          "a": "VERY AQUAFABA en sí es de origen vegetal. Los demás ingredientes de un cóctel terminado tienen sus propias etiquetas y hay que revisarlos por separado."
        },
        {
          "q": "¿Qué espumantes llevan alcohol?",
          "a": "En la comparación de arriba, Ms. Better's declara un {msb_abv}% de alcohol y Dr Yanni's un {yanni_abv}%. VERY AQUAFABA no contiene alcohol."
        }
      ]
    },
    "aquafaba-vs-chickpea-water": {
      "title": "¿La aquafaba es solo agua de garbanzos? | VERY AQUAFABA",
      "h1": "¿Una lata de garbanzos o un envase de aquafaba para sus sours?",
      "crumb": "¿Aquafaba o agua de garbanzos?",
      "description": "La aquafaba nace del agua de cocción del garbanzo. Compare el líquido de la lata con VERY AQUAFABA en dosis, preparación y servicio en la barra.",
      "lead": "Sí. La aquafaba es el líquido de cocción de los garbanzos, así que el líquido de una lata y VERY AQUAFABA parten de la misma idea. La diferencia en la barra está en cómo se trabaja con cada uno. Una lata hay que abrirla y escurrirla, y el líquido puede variar según el producto que compre. VERY AQUAFABA llega como un producto definido, con una dosis de trabajo de {dose} ml por copa, lista para servir desde la nevera.",
      "sections": [
        {
          "id": "compare",
          "title": "Una lata o un envase",
          "html": "<table class=\"va-guide-grid va-guide-grid--compare\">\n<thead><tr><th scope=\"col\"></th><th scope=\"col\">Una lata de garbanzos</th><th scope=\"col\">VERY AQUAFABA</th></tr></thead>\n<tbody>\n<tr><td data-label=\"\">De un producto a otro</td><td data-label=\"Una lata de garbanzos\">Puede variar según la marca y el lote</td><td data-label=\"VERY AQUAFABA\">Un producto definido y una dosis de trabajo</td></tr>\n<tr><td data-label=\"\">Antes de ir a la coctelera</td><td data-label=\"Una lata de garbanzos\">Abrir, escurrir y a veces preparar algo más</td><td data-label=\"VERY AQUAFABA\">Servir {dose} ml desde la nevera</td></tr>\n<tr><td data-label=\"\">Lo que sobra</td><td data-label=\"Una lata de garbanzos\">Los garbanzos</td><td data-label=\"VERY AQUAFABA\">Nada</td></tr>\n<tr><td data-label=\"\">En la etiqueta</td><td data-label=\"Una lata de garbanzos\">Depende de la lata</td><td data-label=\"VERY AQUAFABA\">Agua y garbanzos</td></tr>\n<tr><td data-label=\"\">Una vez abierto</td><td data-label=\"Una lata de garbanzos\">Depende del producto</td><td data-label=\"VERY AQUAFABA\">Líquido: {opened_days} días entre {opened_temp} °C. Polvo: seco y cerrado, hasta la fecha de consumo preferente</td></tr>\n</tbody>\n</table>"
        },
        {
          "id": "service",
          "title": "Por qué importa durante el servicio",
          "html": "<p>Un sour se ajusta fácil. Cuarenta en mitad de un servicio con mucho trabajo perdonan menos.</p>\n<p>Con el líquido de una lata de garbanzos, puede tener que adaptarse al líquido que haya abierto. Con VERY AQUAFABA, todos trabajan con la misma <b>dosis de {dose} ml por copa</b>. Así es más fácil escribir una sola receta, organizar el puesto en torno a ella y <a href=\"{pre_batching_page_href}\">preparar en pre-batch el resto del sour</a>, con la aquafaba aparte para el agitado.</p>\n<p>La espuma se sigue haciendo copa a copa. La ventaja es que no hay que reinventar la dosis con cada lata nueva.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Puedo usar el líquido de los garbanzos en conserva en cócteles?",
          "a": "Sí. El líquido de cocción del garbanzo es aquafaba. Su comportamiento puede variar de un producto a otro, y algunos bartenders lo preparan o lo reducen antes de usarlo. VERY AQUAFABA llega con una dosis de trabajo de {dose} ml por copa."
        },
        {
          "q": "¿El agua de garbanzos es lo mismo que la aquafaba?",
          "a": "La aquafaba es el líquido de cocción del garbanzo. VERY AQUAFABA es un producto de aquafaba hecho de agua y garbanzos, que se vende listo para usar o en polvo."
        },
        {
          "q": "¿La aquafaba sabe a garbanzo?",
          "a": "En el envase, VERY AQUAFABA tiene una ligera nota tostada de la cocción de los garbanzos. Una vez agitada en el cóctel, desaparece: la espuma no aporta sabor propio, y el sabor del cóctel queda en sus demás ingredientes."
        },
        {
          "q": "¿Dónde compro aquafaba para cócteles?",
          "a": "Puede [comprar aquafaba para cócteles]({where_to_buy_page_href}) en Amazon en Estados Unidos y Alemania, en InstantChef en Francia, y mediante el formulario de consulta en el resto de países."
        }
      ]
    },
    "is-aquafaba-an-allergen": {
      "title": "¿La aquafaba es un alérgeno? | VERY AQUAFABA",
      "h1": "¿La aquafaba es un alérgeno?",
      "crumb": "¿La aquafaba es un alérgeno?",
      "description": "El garbanzo no es uno de los {eu_allergens} alérgenos de declaración obligatoria en la UE. VERY AQUAFABA no contiene huevo, lácteos, gluten ni soja.",
      "lead": "Según las normas europeas de información alimentaria, el garbanzo no es uno de los {eu_allergens} alérgenos que hay que declarar. VERY AQUAFABA no contiene huevo, lácteos, gluten ni soja. Eso no significa que el garbanzo no pueda causar una reacción alérgica. Quien tenga una alergia conocida al garbanzo o a las legumbres debe evitar el producto. En la barra, la distinción es sencilla: VERY AQUAFABA en sí no contiene huevo, pero cada cóctel terminado se sigue revisando ingrediente por ingrediente.",
      "sections": [
        {
          "id": "eu",
          "title": "¿El garbanzo es uno de los {eu_allergens} alérgenos de la UE?",
          "html": "<p>Las <a href=\"{eu_rules_href}\">normas europeas de información alimentaria</a> nombran {eu_allergens} alérgenos de declaración obligatoria, entre ellos el huevo, la soja, el cacahuete y el altramuz. <b>El garbanzo no está en esa lista.</b></p>\n<p>Eso describe su situación en el etiquetado obligatorio de alérgenos de la UE. No significa que la alergia al garbanzo sea imposible.</p>\n<p>Si un cliente le dice que tiene alergia al garbanzo o a las legumbres, tómelo en serio y siga su procedimiento habitual de alérgenos.</p>"
        },
        {
          "id": "egg",
          "title": "¿Y los clientes que no pueden tomar huevo?",
          "html": "<p>VERY AQUAFABA en sí <b>no contiene huevo</b>.</p>\n<p>Así que si la clara de huevo es el ingrediente que impide a alguien tomar un sour concreto, cambiar la clara por VERY AQUAFABA quita el huevo del ingrediente de la espuma. El resto del cóctel se sigue revisando por separado, incluidos los destilados, los jarabes y la decoración.</p>\n<p>El contacto cruzado y la forma de preparar también dependen de cómo trabaja su barra, así que siga el procedimiento de alérgenos que ya usa en su local.</p>"
        },
        {
          "id": "taste",
          "title": "¿Sabe a garbanzo?",
          "html": "<p>Recién salida del envase, VERY AQUAFABA tiene una ligera nota tostada de la cocción de los garbanzos. Agitada en el cóctel, desaparece: la espuma no aporta sabor propio.</p>\n<p>A <b>{dose} ml por copa</b>, forma la espuma mientras el sabor lo ponen el destilado, el cítrico, el jarabe y el resto del cóctel.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿El garbanzo es uno de los {eu_allergens} alérgenos de la UE?",
          "a": "No. El garbanzo no es uno de los {eu_allergens} alérgenos del etiquetado obligatorio de la UE. Aun así puede causar reacciones alérgicas, sobre todo en alguien con una alergia conocida al garbanzo o a las legumbres."
        },
        {
          "q": "¿VERY AQUAFABA contiene huevo?",
          "a": "No. VERY AQUAFABA contiene agua y garbanzos, y nada de huevo."
        },
        {
          "q": "¿Puede tomar un cóctel con aquafaba alguien con alergia al huevo?",
          "a": "VERY AQUAFABA en sí no contiene huevo. Que un cóctel terminado sea apto depende de sus demás ingredientes y de cómo se prepara, así que revise el cóctel completo y siga el procedimiento de alérgenos de su local."
        },
        {
          "q": "¿La aquafaba huele?",
          "a": "En el envase, VERY AQUAFABA tiene una ligera nota tostada de la cocción de los garbanzos. Una vez agitada en el cóctel, esa nota desaparece."
        },
        {
          "q": "¿Qué espumantes para cócteles declaran soja?",
          "a": "En nuestra comparación, VEGG White declara soja. Puede [comparar los ingredientes de los espumantes]({foamer_ingredients_href}) uno al lado de otro."
        }
      ]
    },
    "bulk-foamer": {
      "title": "Espumante a granel: 10 L o 3 kg | VERY AQUAFABA",
      "h1": "Espumante para cócteles a granel: ¿10 L de líquido o 3 kg de polvo?",
      "crumb": "Espumante a granel",
      "description": "VERY AQUAFABA a granel: 10 L de líquido dan {drinks_10l} copas y una bolsa de polvo de 3 kg, {drinks_3kg}. Elija el envase según los sours que sirve.",
      "lead": "Servir sours toda la noche desde Tetrapaks de 1 L significa abrir muchos Tetrapaks. Para volúmenes altos, VERY AQUAFABA viene en dos formatos más grandes: el bag-in-box de 10 L da {drinks_10l} copas a {dose} ml cada una, y la bolsa de polvo de 3 kg da {drinks_3kg}. La elección depende menos del tamaño total del envase que de la rapidez con que su barra lo va a gastar.",
      "sections": [
        {
          "id": "finish",
          "title": "¿Termina 10 L a tiempo?",
          "html": "<p>Una vez abierto, un <b>bag-in-box de 10 L se conserva entre {opened_temp} °C y se usa en {opened_days} días</b>.</p>\n<p>{drinks_10l} copas en ese plazo salen aproximadamente a:</p>\n<ul>\n<li><b>{bib_day3} sours al día</b> durante {open_min} días</li>\n<li><b>{bib_day4} sours al día</b> durante {open_max} días</li>\n</ul>\n<p>Si su servicio ronda ese nivel con regularidad, el formato de 10 L le da aquafaba líquida lista para servir sin pasar por varios Tetrapaks de 1 L.</p>\n<p>Si su volumen diario queda muy por debajo, cuente primero los días que tiene para gastar el envase abierto y después su tamaño.</p>"
        },
        {
          "id": "between",
          "title": "¿Y si su volumen está entre 1 L y 10 L?",
          "html": "<p>No todas las barras caen justo en el umbral de un envase.</p>\n<p>Un <b>Tetrapak de 1 L da {drinks_1l} copas</b>, es decir, unas <b>{l1_day_range} copas al día</b> si quiere terminarlo en {opened_days} días.</p>\n<p>Un bag-in-box de 10 L sube ese umbral a unas <b>{bib_day_range} copas al día</b>.</p>\n<p>Si está entre los dos, la decisión depende de lo estable que sea su servicio. Varios envases de 1 L pueden tener sentido cuando el volumen es previsible. El polvo puede encajar mejor cuando el número de sours cambia mucho de un día a otro.</p>"
        },
        {
          "id": "powder",
          "title": "Cuándo conviene el polvo",
          "html": "<p>La <b>bolsa de 3 kg da {drinks_3kg} copas</b> a <b>{powder} g de polvo con {water} ml de agua por copa</b>.</p>\n<p>A diferencia del líquido abierto, la bolsa abierta no tiene que gastarse en {opened_days} días. Seca y cerrada, se conserva hasta la fecha de consumo preferente de la bolsa, así que puede reconstituir lo que necesita cada servicio en lugar de comprometerse con un envase de 10 L abierto.</p>\n<p>Prepare la cantidad que necesita antes del servicio y mantenga la aquafaba reconstituida en frío.</p>"
        },
        {
          "id": "pattern",
          "title": "El envase según su servicio",
          "html": "<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Su servicio</th><th scope=\"col\">Envase a considerar</th><th scope=\"col\">Por qué</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Su servicio\">Unos {l1_day_range} sours al día</td><td data-label=\"Envase a considerar\">Tetrapak de 1 L</td><td data-label=\"Por qué\">{drinks_1l} copas, lo justo para terminar el envase en {opened_days} días</td></tr>\n<tr><td data-label=\"Su servicio\">Entre los umbrales de los envases de líquido</td><td data-label=\"Envase a considerar\">Varios envases de 1 L o polvo</td><td data-label=\"Por qué\">Depende de lo estable que sea su volumen</td></tr>\n<tr><td data-label=\"Su servicio\">Unos {bib_day_range} sours al día</td><td data-label=\"Envase a considerar\">Bag-in-box de 10 L</td><td data-label=\"Por qué\">{drinks_10l} copas, lo justo para terminar el envase en {opened_days} días</td></tr>\n<tr><td data-label=\"Su servicio\">El volumen cambia mucho de un día a otro</td><td data-label=\"Envase a considerar\">Polvo</td><td data-label=\"Por qué\">Reconstituya lo que necesita; la bolsa abierta, seca y cerrada, se conserva hasta su fecha de consumo preferente</td></tr>\n</tbody>\n</table>\n<p>La tabla es un punto de partida, no una regla. Un local con volúmenes muy irregulares puede preferir el polvo aunque su media sea más alta, y una barra con un servicio muy previsible puede encontrar el líquido más cómodo de llevar.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Cuántas copas da un bag-in-box de 10 L?",
          "a": "Da {drinks_10l} copas a {dose} ml cada una. Una vez abierto, el envase se conserva entre {opened_temp} °C y se usa en {opened_days} días."
        },
        {
          "q": "¿Cuántas copas da una bolsa de 3 kg?",
          "a": "Una bolsa de 3 kg da {drinks_3kg} copas, con {powder} g de polvo reconstituidos con {water} ml de agua por copa. Seca y cerrada, la bolsa abierta se conserva hasta su fecha de consumo preferente."
        },
        {
          "q": "¿Cuándo le conviene a una barra el formato de 10 L?",
          "a": "Para gastar {drinks_10l} copas en {opened_days} días, hablamos de unos {bib_day_range} sours al día. Por debajo de eso, compare los formatos líquidos con el polvo según lo previsible que sea su servicio."
        },
        {
          "q": "¿Uso varios envases de 1 L o uno de 10 L?",
          "a": "Mire cuántos sours sirve realmente en {opened_days} días. Un envase de 1 L cubre {drinks_1l} copas. Uno de 10 L cubre {drinks_10l}. Si su volumen queda entre esos umbrales, varios envases de 1 L o el polvo pueden encajar mejor."
        },
        {
          "q": "¿Cómo hago un pedido de volumen?",
          "a": "Use el formulario de consulta profesional y díganos cuántos locales tiene, cuántas copas sirve más o menos y qué formatos está considerando. Le respondemos con la información técnica que corresponda."
        }
      ]
    },
    "egg-white-alternative": {
      "title": "Alternativa a la clara en cócteles | VERY AQUAFABA",
      "h1": "¿Qué puedo usar en lugar de clara de huevo en cócteles?",
      "crumb": "Alternativa a la clara",
      "description": "Ponga {dose} ml de VERY AQUAFABA en lugar de la clara en un sour: mismo montaje, mismo dry shake, misma copa, y nada que cascar ni separar.",
      "lead": "La mayoría de las recetas de sours de una barra siguen diciendo \"una clara de huevo\", y esa es la única línea que tiene que cambiar. Quite la clara y ponga {dose} ml de VERY AQUAFABA en su lugar. El destilado, el cítrico, el jarabe, el dry shake, el agitado con hielo y la copa se quedan como están, así que el cóctel que sirve esta noche es el de la semana pasada, sin el huevo.",
      "sections": [
        {
          "id": "swap",
          "title": "Cambia una línea de la receta",
          "html": "<ol>\n<li>Monte el cóctel como siempre: destilado, cítrico y jarabe en la coctelera.</li>\n<li>Donde la receta dice una clara de huevo, ponga <b>{dose} ml de VERY AQUAFABA</b>, recién sacada de la nevera.</li>\n<li>Agite con energía sin hielo para formar la espuma.</li>\n<li>Añada el hielo y vuelva a agitar para enfriar el cóctel.</li>\n<li>Cuele en la copa y decore como siempre.</li>\n</ol>\n<p>En un sour, VERY AQUAFABA se dosifica por copa y no por huevo, así que entran los mismos {dose} ml sea cual sea la receta. El <a href=\"{how_to_make_page_href}\">método para cualquier sour</a> recorre los dos agitados copa a copa.</p>\n<p>¿Monta en lugar de agitar? Merengue, mousse y macarons se cuentan por peso: <a href=\"{egg_white_href}\">sustituya cada clara por {white_liquid} g de aquafaba</a>.</p>"
        },
        {
          "id": "station",
          "title": "Lo que cambia en el puesto",
          "html": "<p>El cóctel sigue igual; la preparación alrededor se acorta. No hay nada que cascar ni que separar, ni yemas esperando a que alguien las use. La aquafaba se sirve o se mide con el jigger como cualquier otro líquido, y entra fría en la coctelera.</p>\n<p>Los envases cerrados se conservan al menos <b>{unopened_months} meses</b> a temperatura ambiente. Un Tetrapak de 1 L abierto vive en la nevera entre <b>{opened_temp} °C</b> y se usa en <b>{opened_days} días</b>; da {drinks_1l} copas. Si solo agita unos pocos sours a la semana, la bolsa de 200 g da {drinks_200g}, con {powder} g de polvo en {water} ml de agua cada una, y, una vez abierta, seca y cerrada, se conserva hasta la fecha de consumo preferente de la bolsa.</p>"
        },
        {
          "id": "menu",
          "title": "Pasar toda una carta de sours",
          "html": "<p>Mantenga su pre-batch como está: destilado, cítrico y jarabe en una botella antes del servicio. La aquafaba queda fuera de la botella y entra en cada coctelera al agitar, copa a copa, así que puede <a href=\"{pre_batching_page_href}\">preparar sus sours en pre-batch</a> exactamente como ahora.</p>\n<p>Empiece por un sour que ya vende, cambie la clara y pruébelo al lado de la receta anterior. El <a href=\"{pisco_sour_href}\">pisco sour</a> es una buena primera prueba: mismo montaje, misma copa, y la espuma tiene que sostener una decoración.</p>"
        },
        {
          "id": "egg",
          "title": "Clientes que preguntan por el huevo",
          "html": "<p>VERY AQUAFABA no contiene huevo, así que la espuma ya no lleva huevo al cóctel. El resto del cóctel se sigue revisando ingrediente por ingrediente, y quien tenga una alergia conocida al garbanzo o a las legumbres debe evitarla. <a href=\"{is_aquafaba_an_allergen_href}\">Responda a la pregunta de los alérgenos</a> con las normas europeas en la mano antes de que el cliente pregunte dos veces.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Cuánta aquafaba sustituye a una clara en un cóctel?",
          "a": "En un sour, use {dose} ml de VERY AQUAFABA por copa en lugar de la clara de huevo, o {powder} g de polvo reconstituidos con {water} ml de agua."
        },
        {
          "q": "¿Tengo que cambiar el resto de la receta?",
          "a": "No. El destilado, el cítrico, el jarabe, los dos agitados y la copa se quedan como están. Solo cambia la clara de huevo."
        },
        {
          "q": "¿La aquafaba hace espuma como la clara de huevo?",
          "a": "La aquafaba ocupa el lugar de la clara en un sour agitado: el mismo dry shake, el mismo agitado con hielo y una espuma blanca sobre el cóctel. Empiece con {dose} ml de VERY AQUAFABA en uno de sus sours y juzgue la espuma al lado de la versión con clara."
        },
        {
          "q": "¿Puedo tener la aquafaba en la barra como las claras?",
          "a": "Conserve el líquido abierto en la nevera entre {opened_temp} °C y úselo en {opened_days} días. Los envases cerrados se conservan al menos {unopened_months} meses a temperatura ambiente."
        },
        {
          "q": "¿La aquafaba cambia el sabor de un sour?",
          "a": "No. En el envase, VERY AQUAFABA tiene una ligera nota tostada de la cocción de los garbanzos. Una vez agitada en el cóctel, desaparece: la espuma no aporta sabor propio, y el cóctel conserva el sabor de su destilado, su cítrico y su jarabe."
        }
      ]
    },
    "alcohol-free-foamer": {
      "title": "Espumante para sours sin alcohol | VERY AQUAFABA",
      "h1": "Un espumante para sours sin alcohol",
      "crumb": "Espumante sin alcohol",
      "description": "VERY AQUAFABA no lleva alcohol: agua y garbanzos, {dose} ml por copa. Algunos espumantes declaran {msb_abv}% o {yanni_abv}% de alcohol. Qué supone para una carta sin alcohol.",
      "lead": "Un sour sin alcohol se juzga por su espuma tanto como cualquier otro: la misma espuma blanca, el mismo cuerpo y nada en la copa por lo que tenga que preguntar un cliente que no bebe. VERY AQUAFABA es agua y garbanzos, así que no añade alcohol al cóctel, y entra en la coctelera a {dose} ml, igual que en un sour clásico.",
      "sections": [
        {
          "id": "label",
          "title": "Revise de qué está hecho el espumante",
          "html": "<p>No todos los espumantes son sin alcohol. Ms. Better's Miraculous Foamer declara un <b>{msb_abv}% de alcohol</b> y Dr Yanni's Magic Foamer un <b>{yanni_abv}%</b>, así que incluso unas gotas de cualquiera de los dos llevan alcohol a un cóctel pensado para no tenerlo.</p>\n<p>VERY AQUAFABA declara agua y garbanzos, sin alcohol. Puede <a href=\"{foamer_ingredients_href}\">comparar las etiquetas de los espumantes una al lado de otra</a>, cada línea tomada de la etiqueta publicada del producto.</p>"
        },
        {
          "id": "build",
          "title": "Cómo montar un sour sin alcohol",
          "html": "<p>El método no cambia porque falte el destilado. Monte su base sin alcohol, el cítrico y el jarabe en la coctelera, añada <b>{dose} ml de VERY AQUAFABA</b> recién sacada de la nevera, agite con energía sin hielo, después añada el hielo y vuelva a agitar. Cuele y decore como cualquier sour.</p>\n<p>Si ya conoce los <a href=\"{how_to_make_page_href}\">dos agitados de cualquier sour</a>, la versión sin alcohol es el mismo ejercicio.</p>"
        },
        {
          "id": "one",
          "title": "Un espumante para los dos lados de la carta",
          "html": "<p>Como el mismo envase sirve en un sour clásico y en su versión sin alcohol, la barra mantiene una sola receta y un solo producto. Un Tetrapak de 1 L da {drinks_1l} copas y, una vez abierto, se conserva entre {opened_temp} °C y se usa en {opened_days} días. Si los sours sin alcohol se piden de vez en cuando, la bolsa de 200 g da {drinks_200g} copas y, una vez abierta, seca y cerrada, se conserva hasta la fecha de consumo preferente de la bolsa.</p>"
        },
        {
          "id": "rest",
          "title": "Qué más revisar en la copa",
          "html": "<p>La espuma es solo un ingrediente. Los bitters, los jarabes, los cordiales y las decoraciones tienen sus propias etiquetas, así que lea cada una cuando un cóctel se vende como sin alcohol. VERY AQUAFABA saca el espumante de esa lista.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿VERY AQUAFABA lleva alcohol?",
          "a": "No. VERY AQUAFABA contiene agua y garbanzos, así que no añade alcohol al cóctel."
        },
        {
          "q": "¿Qué espumantes para cócteles llevan alcohol?",
          "a": "Ms. Better's Miraculous Foamer declara un {msb_abv}% de alcohol y Dr Yanni's Magic Foamer un {yanni_abv}%, según sus fichas de venta."
        },
        {
          "q": "¿Puedo usar aquafaba en cócteles sin alcohol?",
          "a": "Sí. Use {dose} ml de VERY AQUAFABA por copa, dry shake y después agitado con hielo, como en cualquier sour."
        },
        {
          "q": "¿La aquafaba cambia el sabor de un cóctel sin alcohol?",
          "a": "No. En el envase, VERY AQUAFABA tiene una ligera nota tostada de la cocción de los garbanzos. Una vez agitada en el cóctel, desaparece: la espuma no aporta sabor propio, y el sabor queda en la base, el cítrico y el jarabe."
        },
        {
          "q": "¿Dónde compro VERY AQUAFABA?",
          "a": "Puede [comprar aquafaba para cócteles]({where_to_buy_page_href}) en Amazon en Estados Unidos y Alemania, en InstantChef en Francia, y mediante el formulario de consulta en el resto de países."
        }
      ]
    },
    "drinks-producers": {
      "title": "Aquafaba para productores de bebidas | VERY AQUAFABA",
      "h1": "Aquafaba para productores de mezclas para cócteles y bebidas",
      "crumb": "Productores de bebidas",
      "description": "VERY AQUAFABA para productores de sour mix y bebidas: bag-in-box de 10 L, IBC de 1 T y bolsa de 3 kg, qué declara la etiqueta y el método para el bartender.",
      "lead": "Si vende sour mix a bares, sus clientes siguen poniendo la espuma ellos mismos, copa a copa. VERY AQUAFABA abastece la producción con el bag-in-box de 10 L y el IBC de 1 T en líquido, y con la bolsa de 3 kg en polvo. El método en la barra sigue siendo sencillo: su mezcla va en la botella y la aquafaba entra al agitar.",
      "sections": [
        {
          "id": "formats",
          "title": "Formatos para producción",
          "html": "<p>A {dose} ml por copa, un <b>bag-in-box de 10 L cubre {drinks_10l} copas</b>, un <b>IBC de 1 T, {drinks_1t}</b>, y una <b>bolsa de 3 kg, {drinks_3kg}</b>. Cerrados, todos los formatos se conservan al menos {unopened_months} meses a temperatura ambiente; el líquido abierto se conserva entre {opened_temp} °C y se usa en {opened_days} días.</p>\n<p>El pedido mínimo y el plazo de entrega llegan con nuestra respuesta cuando describe sus volúmenes en el formulario de consulta profesional.</p>"
        },
        {
          "id": "label",
          "title": "Qué imprimir para el bartender",
          "html": "<p>Su mezcla lleva el destilado, el cítrico y el jarabe. El bartender añade <b>{dose} ml de VERY AQUAFABA</b> a la coctelera con una medida de la mezcla, agita con energía sin hielo, después añade el hielo y vuelve a agitar. Esas líneas, impresas en su etiqueta o en su ficha de receta, son las que convierten la mezcla en un sour con espuma.</p>\n<p>El bartender que quiera el detalle puede seguir los <a href=\"{how_to_make_page_href}\">dos agitados de cualquier sour</a>.</p>"
        },
        {
          "id": "specs",
          "title": "Especificaciones para su control de calidad",
          "html": "<p>VERY AQUAFABA declara agua y garbanzos, sin aditivos ni conservantes. Como se describe en <a href=\"{products_href}\">nuestros productos y formatos</a>, es vegana, clean-label, Halal y Kosher, con Nutri-Score A. La ficha técnica llega con la respuesta a su consulta.</p>"
        },
        {
          "id": "bottled",
          "title": "Cócteles premezclados y embotellados",
          "html": "<p>Nuestro método añade la aquafaba al agitar, nunca al pre-batch. Si está desarrollando un cóctel embotellado o premezclado con la espuma ya dentro, describa el producto en el formulario de consulta y le respondemos sobre cómo encaja VERY AQUAFABA en él.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Qué formatos de VERY AQUAFABA hay para producción?",
          "a": "El bag-in-box de 10 L y el IBC de 1 T en líquido, y la bolsa de 3 kg en polvo."
        },
        {
          "q": "¿Cuántas copas da un IBC de 1 T?",
          "a": "{drinks_1t} copas a {dose} ml cada una."
        },
        {
          "q": "¿Dónde encuentro el pedido mínimo y el plazo de entrega?",
          "a": "Llegan con nuestra respuesta cuando describe sus volúmenes en el formulario de consulta profesional."
        },
        {
          "q": "¿VERY AQUAFABA puede ir en un cóctel embotellado?",
          "a": "Nuestro método la añade al agitar. Para un producto embotellado o premezclado, descríbalo en el formulario de consulta y le respondemos."
        }
      ]
    },
    "vegg-white-alternative": {
      "title": "Alternativa a VEGG White en cócteles | VERY AQUAFABA",
      "h1": "¿Busca una alternativa a VEGG White?",
      "crumb": "Alternativa a VEGG White",
      "description": "VEGG White y VERY AQUAFABA lado a lado: qué declara cada etiqueta, los alérgenos declarados y la dosis por copa, con la fuente de cada línea.",
      "lead": "VEGG White es un espumante líquido para cócteles que se usa uno a uno en lugar de la clara de huevo. VERY AQUAFABA hace el mismo trabajo a {dose} ml por copa, con una etiqueta mucho más corta: agua y garbanzos, sin aditivos ni conservantes. Aquí están los dos lado a lado, cada línea tomada de una fuente publicada.",
      "sections": [
        {
          "id": "labels",
          "title": "Las dos etiquetas",
          "html": "{labels_vegg}\n<p>Etiquetas revisadas: {labels_checked}. Las fórmulas cambian, así que cada línea se vuelve a leer antes de actualizar esta comparación.</p>"
        },
        {
          "id": "soy",
          "title": "Soja en la etiqueta",
          "html": "<p>VEGG White declara soja, por su lecitina de soja. VERY AQUAFABA no contiene soja, huevo, lácteos ni gluten. El garbanzo no es uno de los {eu_allergens} alérgenos que la legislación europea exige en la etiqueta, pero quien tenga una alergia conocida al garbanzo o a las legumbres debe evitarlo igualmente. <a href=\"{is_aquafaba_an_allergen_href}\">Responda a la pregunta de los alérgenos</a> antes de que un cliente la haga.</p>"
        },
        {
          "id": "dose",
          "title": "Dosis y formato",
          "html": "<p>VEGG White se usa uno a uno en lugar de la clara de huevo. VERY AQUAFABA se mide a <b>{dose} ml por copa</b>, servida desde un Tetrapak de 1 L que da {drinks_1l} copas, o reconstituida a partir del polvo con {powder} g en {water} ml de agua. Para una barra con mucho trabajo, el <a href=\"{bulk_foamer_href}\">bag-in-box de 10 L o la bolsa de 3 kg</a> mantienen un solo producto en todos los puestos.</p>"
        },
        {
          "id": "try",
          "title": "Pruébelo en un sour que ya prepara",
          "html": "<p>Cambie el espumante en un cóctel que ya vende y pruebe los dos lado a lado. Monte como siempre, añada {dose} ml de VERY AQUAFABA, agite en seco y después con hielo. Un <a href=\"{pisco_sour_href}\">pisco sour</a> o un <a href=\"{gin_fizz_href}\">gin fizz</a> muestran bien la espuma.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿De qué está hecho VEGG White?",
          "a": "Su lista publicada dice agua, emulsionantes, metilcelulosa, ésteres de ácidos grasos, lecitina de soja, espesantes, maltodextrina, goma xantana, goma arábiga, conservante E211 y antioxidante ácido ascórbico, según Difford's Guide."
        },
        {
          "q": "¿VEGG White contiene soja?",
          "a": "Sí. Declara soja, por su lecitina de soja."
        },
        {
          "q": "¿VERY AQUAFABA es sin soja?",
          "a": "Sí. VERY AQUAFABA contiene agua y garbanzos, sin soja, huevo, lácteos ni gluten."
        },
        {
          "q": "¿Cuánta VERY AQUAFABA pongo por copa?",
          "a": "{dose} ml de líquido, o {powder} g de polvo reconstituidos con {water} ml de agua."
        },
        {
          "q": "¿Dónde compro VERY AQUAFABA?",
          "a": "Puede [comprar aquafaba para cócteles]({where_to_buy_page_href}) en Amazon en Estados Unidos y Alemania, en InstantChef en Francia, y mediante el formulario de consulta en el resto de países."
        }
      ]
    },
    "fee-foam-alternative": {
      "title": "Alternativa a Fee Foam sin aditivos | VERY AQUAFABA",
      "h1": "¿Busca una alternativa a Fee Foam?",
      "crumb": "Alternativa a Fee Foam",
      "description": "Fee Foam declara propilenglicol y polisorbato 80; VERY AQUAFABA declara agua y garbanzos. Las dos etiquetas lado a lado, con la dosis y las fuentes.",
      "lead": "Fee Foam viene en un frasco dosificador, unas gotas por copa. Dele la vuelta y la etiqueta declara agua, propilenglicol, polisorbato 80, dos conservantes, ácido cítrico y extracto de limón. VERY AQUAFABA declara agua y garbanzos, sin aditivos ni conservantes, y entra en la coctelera a {dose} ml por copa.",
      "sections": [
        {
          "id": "labels",
          "title": "Las dos etiquetas",
          "html": "{labels_fee}\n<p>Etiquetas revisadas: {labels_checked}. Las fórmulas cambian, así que cada línea se vuelve a leer antes de actualizar esta comparación.</p>"
        },
        {
          "id": "foam",
          "title": "Qué forma la espuma",
          "html": "<p>En Fee Foam, la etiqueta declara polisorbato 80 (E433), un emulsionante, junto al propilenglicol (E1520), con sorbato potásico (E202) y benzoato sódico (E211) como conservantes. En VERY AQUAFABA la espuma viene del propio garbanzo, y la etiqueta se queda en agua y garbanzos.</p>\n<p>Si los ingredientes importan en su carta, <a href=\"{foamer_ingredients_href}\">compare todas las etiquetas de espumantes</a> en una sola tabla.</p>"
        },
        {
          "id": "dose",
          "title": "Gotas o una medida exacta",
          "html": "<p>El fabricante recomienda {fee_dose} de Fee Foam. VERY AQUAFABA se mide con el jigger a <b>{dose} ml</b>, la misma medida cada vez, y una vez abierto, el Tetrapak de 1 L se conserva entre {opened_temp} °C y se usa en {opened_days} días. Da {drinks_1l} copas.</p>"
        },
        {
          "id": "try",
          "title": "Pruébelo en un sour que ya prepara",
          "html": "<p>Tome un sour de su carta, cambie las gotas por {dose} ml de VERY AQUAFABA, agite en seco y después con hielo, y compare la espuma. Un <a href=\"{pisco_sour_href}\">pisco sour</a> es una primera prueba sencilla.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Qué lleva Fee Foam?",
          "a": "Agua, propilenglicol, polisorbato 80, sorbato potásico, menos de 1/10 del 1% de benzoato sódico como conservante, ácido cítrico y extracto puro de limón, según Difford's Guide."
        },
        {
          "q": "¿Fee Foam lleva conservantes?",
          "a": "Su etiqueta declara sorbato potásico y benzoato sódico."
        },
        {
          "q": "¿VERY AQUAFABA lleva conservantes?",
          "a": "No. La etiqueta declara agua y garbanzos. Los envases cerrados se conservan al menos {unopened_months} meses a temperatura ambiente."
        },
        {
          "q": "¿Cuánta VERY AQUAFABA sustituye a Fee Foam en un cóctel?",
          "a": "Use {dose} ml de VERY AQUAFABA por copa, o {powder} g de polvo reconstituidos con {water} ml de agua."
        },
        {
          "q": "¿Dónde compro VERY AQUAFABA?",
          "a": "Puede [comprar aquafaba para cócteles]({where_to_buy_page_href}) en Amazon en Estados Unidos y Alemania, en InstantChef en Francia, y mediante el formulario de consulta en el resto de países."
        }
      ]
    },
    "ms-betters-alternative": {
      "title": "Alternativa al espumante Ms. Better's | VERY AQUAFABA",
      "h1": "¿Busca una alternativa a Ms. Better's o a Dr Yanni's?",
      "crumb": "Alternativa a Ms. Better's",
      "description": "Ms. Better's Miraculous Foamer declara {msb_abv}% de alcohol y Dr Yanni's {yanni_abv}%. VERY AQUAFABA es agua y garbanzos, sin alcohol, a {dose} ml por copa.",
      "lead": "Los espumantes con cuentagotas entran en el cóctel gota a gota. El problema aparece en una carta sin alcohol. Ms. Better's Miraculous Foamer declara un {msb_abv}% de alcohol y Dr Yanni's Magic Foamer un {yanni_abv}%, así que cada uno añade alcohol al cóctel. VERY AQUAFABA es agua y garbanzos, sin nada de alcohol.",
      "sections": [
        {
          "id": "labels",
          "title": "Las etiquetas",
          "html": "{labels_alcohol}\n<p>Etiquetas revisadas: {labels_checked}. Las fórmulas cambian, así que cada línea se vuelve a leer antes de actualizar esta comparación.</p>"
        },
        {
          "id": "alcohol",
          "title": "Dónde importa el alcohol",
          "html": "<p>En un sour clásico, unas gotas de un espumante al {msb_abv}% apenas se notan al lado del destilado. En un cóctel que se vende como sin alcohol, son el único ingrediente que rompe la promesa. VERY AQUAFABA no añade alcohol, así que el mismo espumante sirve en un whiskey sour y en su <a href=\"{alcohol_free_foamer_href}\">versión sin alcohol</a>.</p>"
        },
        {
          "id": "dose",
          "title": "Gotas o mililitros",
          "html": "<p>Ms. Better's se usa a {msb_dose}. VERY AQUAFABA entra a <b>{dose} ml</b>, medida con el jigger, igual que la clara de huevo a la que sustituye. Un Tetrapak de 1 L da {drinks_1l} copas; la bolsa de 200 g da {drinks_200g} y, una vez abierta, seca y cerrada, se conserva hasta la fecha de consumo preferente de la bolsa.</p>"
        },
        {
          "id": "try",
          "title": "Pruébelo en un sour que ya prepara",
          "html": "<p>Cambie las gotas por {dose} ml de VERY AQUAFABA en un cóctel, agite en seco y después con hielo, y compare. Los <a href=\"{how_to_make_page_href}\">dos agitados de cualquier sour</a> son todo el método.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Cuánto alcohol lleva el espumante Ms. Better's?",
          "a": "Ms. Better's Miraculous Foamer declara un {msb_abv}% de alcohol en su ficha de venta."
        },
        {
          "q": "¿El espumante Dr Yanni's lleva alcohol?",
          "a": "Sí. Dr Yanni's Magic Foamer figura como una emulsión vegetal alcohólica al {yanni_abv}%."
        },
        {
          "q": "¿VERY AQUAFABA lleva alcohol?",
          "a": "No. VERY AQUAFABA contiene agua y garbanzos."
        },
        {
          "q": "¿Puedo usar VERY AQUAFABA en cócteles sin alcohol?",
          "a": "Sí. Use {dose} ml por copa, dry shake y después agitado con hielo."
        },
        {
          "q": "¿Dónde compro VERY AQUAFABA?",
          "a": "Puede [comprar aquafaba para cócteles]({where_to_buy_page_href}) en Amazon en Estados Unidos y Alemania, en InstantChef en Francia, y mediante el formulario de consulta en el resto de países."
        }
      ]
    },
    "quillaia-foamers": {
      "title": "Alternativa a Foamee y Wonderfoam | VERY AQUAFABA",
      "h1": "Foamee, Wonderfoam y los espumantes de quillay",
      "crumb": "Espumantes de quillay",
      "description": "Foamee declara un extracto vegetal de saponina y Wonderfoam extracto de quillay con goma, almidón y conservantes. VERY AQUAFABA declara agua y garbanzos.",
      "lead": "Unas gotas de un espumante de saponinas levantan la espuma de un sour. Las saponinas son compuestos espumantes presentes en las plantas: Wonderfoam declara extracto de quillay, de la corteza del árbol del quillay, y Foamee un extracto vegetal de saponina. VERY AQUAFABA saca su espuma del propio garbanzo, a {dose} ml por copa, con agua y garbanzos en la etiqueta.",
      "sections": [
        {
          "id": "labels",
          "title": "Las etiquetas",
          "html": "{labels_saponin}\n<p>Etiquetas revisadas: {labels_checked}. Las fórmulas cambian, así que cada línea se vuelve a leer antes de actualizar esta comparación.</p>"
        },
        {
          "id": "saponin",
          "title": "Qué añade al cóctel un espumante de saponinas",
          "html": "<p>El extracto de quillay aparece en las etiquetas como E999. En Wonderfoam va con goma arábiga, almidón modificado (E1450) y dos conservantes, benzoato sódico y sorbato potásico. Foamee declara su extracto de saponina con agua y ácido cítrico. VERY AQUAFABA declara agua y garbanzos, sin aditivos ni conservantes.</p>\n<p>Para ver todos los espumantes en un solo sitio, <a href=\"{foamer_ingredients_href}\">compare las etiquetas una al lado de otra</a>.</p>"
        },
        {
          "id": "tin",
          "title": "No es una lata de garbanzos",
          "html": "<p>Algunos espumantes de saponinas se comparan con una lata de garbanzos, y en eso tienen razón: una lata da para unas pocas copas y le deja con los garbanzos. VERY AQUAFABA no es una lata. Un Tetrapak de 1 L da {drinks_1l} copas a {dose} ml cada una, la bolsa de 200 g da {drinks_200g}, y el líquido es el mismo de un envase a otro, mientras que el líquido de una lata <a href=\"{aquafaba_vs_chickpea_water_href}\">puede variar según la marca y el lote</a>.</p>"
        },
        {
          "id": "dose",
          "title": "Gotas o una medida exacta",
          "html": "<p>Wonderfoam se usa a {wonderfoam_dose}. VERY AQUAFABA entra a <b>{dose} ml</b>, medida con el jigger, y el método es el que ya conoce: dry shake y después agitado con hielo. Pruébela en un <a href=\"{pisco_sour_href}\">pisco sour</a> al lado de su espumante de siempre.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Qué lleva Foamee?",
          "a": "Su tienda declara un extracto vegetal de saponina, agua y ácido cítrico."
        },
        {
          "q": "¿Qué lleva Wonderfoam?",
          "a": "Su ficha de venta dice extracto de quillay como agente espumante, agua, goma arábiga, almidón modificado (E1450), benzoato sódico y sorbato potásico."
        },
        {
          "q": "¿Qué es el extracto de quillay?",
          "a": "Un extracto de la corteza del árbol del quillay, rico en saponinas, que se usa como agente espumante y figura como E999."
        },
        {
          "q": "¿VERY AQUAFABA lleva conservantes?",
          "a": "No. La etiqueta declara agua y garbanzos. Los envases cerrados se conservan al menos {unopened_months} meses a temperatura ambiente."
        },
        {
          "q": "¿Dónde compro VERY AQUAFABA?",
          "a": "Puede [comprar aquafaba para cócteles]({where_to_buy_page_href}) en Amazon en Estados Unidos y Alemania, en InstantChef en Francia, y mediante el formulario de consulta en el resto de países."
        }
      ]
    }
  }
};
