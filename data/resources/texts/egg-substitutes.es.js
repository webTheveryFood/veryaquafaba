// egg-substitutes pages: Spanish (full language, 16 December 2026). Written by seo/es-tr/import.mjs from the translated pieces;
// fix a sentence in seo/es-tr/local/ or fixed.json and run the import again, never here.
export default {
  "index": {
    "title": "Aquafaba, el sustituto vegetal del huevo | VERY AQUAFABA",
    "h1": "Sustituto vegetal del huevo: cómo reemplazar el huevo por aquafaba en sus recetas",
    "crumb": "Sustitutos del huevo",
    "enquiryLabel": "Sustitutos del huevo",
    "description": "Un sustituto vegetal del huevo que monta, emulsiona y liga: {egg_liquid} g de VERY AQUAFABA sustituyen un huevo entero, {white_liquid} g una clara. Cuándo prescindir del huevo.",
    "lead": "Un solo ingrediente vegetal puede sustituir huevos enteros, claras e incluso yemas. VERY AQUAFABA es aquafaba de garbanzo: {egg_liquid} g sustituyen un huevo entero y {white_liquid} g una clara. Abajo encontrará cuándo tiene sentido una receta sin huevo, qué hace el huevo en su receta, cuánta aquafaba usar en su lugar y el único ajuste que hay que hacer.",
    "figures": false,
    "sections": [
      {
        "id": "when",
        "title": "¿Cuándo tiene sentido una receta sin huevo?",
        "html": "<p>Una carta vegana es la razón obvia, pero ni mucho menos la única. Las cocinas prescinden del huevo por cuatro motivos:</p>\n<ul>\n<li><strong>Cartas veganas y de origen vegetal.</strong> El plato tiene que ser sin huevo por definición.</li>\n<li><strong>Gestión de alérgenos.</strong> VERY AQUAFABA no contiene huevo, lácteos, gluten ni soja, así que la receta pierde uno de los alérgenos principales.</li>\n<li><strong>Preparaciones que nunca se cocinan.</strong> Las espumas de cóctel, la mousse y la mayonesa se sirven en crudo. La aquafaba sustituye la clara cruda sin el riesgo sanitario que conlleva.</li>\n<li><strong>Stock y vida útil.</strong> Los huevos necesitan nevera y tienen una fecha corta. La aquafaba cerrada se conserva al menos {unopened_months} meses a temperatura ambiente, y el polvo abierto, seco y cerrado, se conserva hasta la fecha de consumo preferente de la bolsa.</li>\n</ul>"
      },
      {
        "id": "function",
        "title": "¿Qué hace el huevo en su receta?",
        "html": "<p>Antes de cambiar nada, conviene saber qué hacía el huevo. En la mayoría de las recetas cumple una de tres funciones: sostiene una espuma, mantiene unida una emulsión, o liga una masa y aporta humedad. Busque su receta en la tabla de abajo y tendrá su dosis.</p>\n<table class=\"va-guide-grid va-guide-grid--wrap\">\n<thead><tr><th scope=\"col\">Lo que prepara</th><th scope=\"col\">Lo que hace el huevo</th><th scope=\"col\">Use en su lugar</th><th scope=\"col\">Vigile</th><th scope=\"col\">Guía completa</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Lo que prepara\">Merengues, macarons, mousse, espumas de cóctel</td><td data-label=\"Lo que hace el huevo\">Montar: clara batida que retiene aire y azúcar</td><td data-label=\"Use en su lugar\">{white_liquid} g por clara, montada en frío y sola</td><td data-label=\"Vigile\">La grasa en el bol y la aquafaba templada acortan la espuma</td><td data-label=\"Guía completa\"><a href=\"{meringue_href}\">Merengue</a>, <a href=\"{macarons_href}\">macarons</a>, <a href=\"{chocolate_mousse_href}\">mousse de chocolate</a>, <a href=\"{cocktails_href}\">cócteles</a></td></tr>\n<tr><td data-label=\"Lo que prepara\">Mayonesa, salsas, aliños</td><td data-label=\"Lo que hace el huevo\">Emulsionar: mantener unidos el aceite y el agua</td><td data-label=\"Use en su lugar\">{mayonnaise_dose} g para {mayonnaise_oil} g de aceite</td><td data-label=\"Vigile\">Aceite vertido demasiado rápido, o poca fuerza de batido, y la emulsión no arranca</td><td data-label=\"Guía completa\"><a href=\"{mayonnaise_href}\">Mayonesa</a></td></tr>\n<tr><td data-label=\"Lo que prepara\">Bizcochos, galletas, muffins, brioche</td><td data-label=\"Lo que hace el huevo\">Ligar y aportar humedad: mantener unida la masa</td><td data-label=\"Use en su lugar\">{egg_liquid} g por huevo entero</td><td data-label=\"Vigile\">La aquafaba aporta más agua que el huevo: reduzca los demás líquidos y hornee hasta el centro</td><td data-label=\"Guía completa\"><a href=\"{baking_href}\">Repostería</a></td></tr>\n<tr><td data-label=\"Lo que prepara\">Todo lo que necesita la riqueza de la yema</td><td data-label=\"Lo que hace el huevo\">Grasa y color</td><td data-label=\"Use en su lugar\">{yolk_liquid} g más {yolk_oil} g de aceite</td><td data-label=\"Vigile\">La aquafaba no aporta grasa, así que el aceite no es opcional</td><td data-label=\"Guía completa\"><a href=\"{ratio_href}\">Equivalencia por huevo</a></td></tr>\n</tbody>\n</table>\n<p>Un solo ingrediente cubre las cuatro funciones. Lo que cambia de una receta a otra es la dosis y la forma de trabajarlo.</p>"
      },
      {
        "id": "convert",
        "title": "Cuánta aquafaba sustituye a un huevo",
        "html": "<p>En una receta que cuenta en huevos, la aquafaba se pesa, y tres cifras cubren todos los casos:</p>\n<ul>\n<li>{egg_liquid} g de aquafaba sustituyen un huevo entero.</li>\n<li>{white_liquid} g sustituyen una clara. En polvo, son {white_powder} g reconstituidos con {white_water} ml de agua.</li>\n<li>{yolk_liquid} g más {yolk_oil} g de aceite sustituyen una yema, porque la aquafaba no aporta grasa.</li>\n</ul>\n<p>¿Sustituye huevos enteros? La aquafaba lleva más agua que el huevo, alrededor del {water_aquafaba_pct} por ciento frente al {water_egg_pct} por ciento. Reduzca los demás líquidos un {reduce_liquids} por ciento y hornee bien los bizcochos densos. Si solo sustituye las claras, como en merengues o macarons, no hace falta ningún ajuste.</p>\n<p>La <a href=\"{baking_calc_href}\">calculadora de sustitución</a> convierte de una vez los huevos, las claras y las yemas de su propia receta.</p>"
      },
      {
        "id": "formats",
        "title": "¿Cocina sin huevo a diario o de vez en cuando?",
        "html": "<p>El líquido y el polvo son la misma aquafaba, así que las dosis de arriba sirven para los dos. La elección depende de lo rápido que gasta un envase abierto y de dónde puede guardarlo.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Formato</th><th scope=\"col\">Por clara</th><th scope=\"col\">Una vez abierto</th><th scope=\"col\">Para seguir</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Formato\">Líquido, listo para usar</td><td data-label=\"Por clara\">{white_liquid} g, pesados directamente del envase</td><td data-label=\"Una vez abierto\">En la nevera entre {opened_temp} °C, se usa en {opened_days} días</td><td data-label=\"Para seguir\"><a href=\"{liquid_egg_white_href}\">Alternativa a la clara líquida</a></td></tr>\n<tr><td data-label=\"Formato\">Polvo, reconstituido con agua</td><td data-label=\"Por clara\">{white_powder} g más {white_water} ml de agua</td><td data-label=\"Una vez abierto\">Seco y cerrado, hasta la fecha de consumo preferente de la bolsa</td><td data-label=\"Para seguir\"><a href=\"{egg_white_powder_href}\">Alternativa a la clara en polvo</a></td></tr>\n</tbody>\n</table>\n<p>Si cocina sin huevo todos los días, el líquido es la opción sencilla. Si solo lo hace de vez en cuando, o le falta sitio en la nevera, el polvo encaja mejor: seco y cerrado, se conserva hasta la fecha de consumo preferente de la bolsa. Y si compra para una pastelería, un bar o una línea de producción, la <a href=\"{professional_href}\">sección para profesionales</a> repasa los formatos por actividad.</p>"
      },
      {
        "id": "vary",
        "title": "¿Por qué el resultado cambia de una receta a otra?",
        "html": "<p>Normalmente porque el huevo hacía una función distinta en cada receta. Cinco cosas explican la mayoría de las sorpresas:</p>\n<ul>\n<li><strong>La función.</strong> Una espuma, un ligante y una emulsión son tres resultados distintos. La dosis que monta un merengue no es la que liga un bizcocho.</li>\n<li><strong>Qué parte del huevo.</strong> Sustituir una clara es un cambio directo. Sustituir un huevo entero aporta agua de más. Sustituir una yema necesita el aceite.</li>\n<li><strong>La técnica.</strong> Montar mete el aire, envolver lo conserva, un hilo fino de aceite forma la emulsión. La tabla de problemas de cada guía cubre los fallos de su propia receta.</li>\n<li><strong>El resto de la receta.</strong> El momento de añadir el azúcar, la temperatura del chocolate, la humedad del obrador y el calor del horno cambian el resultado, igual que con huevo.</li>\n<li><strong>El formato, solo en la preparación.</strong> El líquido se pesa tal cual viene. El polvo se reconstituye antes con agua. Reconstituido, es la misma aquafaba, a la misma dosis.</li>\n</ul>"
      },
      {
        "id": "compare",
        "title": "Compare alternativas",
        "html": "<p>Una partida de pastelería y una barra miran productos distintos, así que las comparaciones van en dos grupos. Cada una pone VERY AQUAFABA y el otro producto lado a lado en la misma tabla: formato, dosis, vida útil, alérgenos y envases.</p>\n<h3>Para pastelería y cocina</h3>\n<ul>\n<li><a href=\"{yumgo_href}\">Yumgo Blanc</a>: un polvo de proteína de patata, reconstituido con agua.</li>\n<li><a href=\"{ruf_href}\">Sustituto vegano de clara RUF</a>: un polvo de almidón y proteína de guisante, mezclado con agua con gas.</li>\n<li><a href=\"{oggs_href}\">OGGS Aquafaba</a>: también aquafaba, vendida líquida en briks y en bag-in-box.</li>\n</ul>\n<h3>Para bares</h3>\n<ul>\n<li><a href=\"{vegg_white_alternative_href}\">VEGG White</a>: un espumante líquido, usado uno a uno en lugar de la clara.</li>\n<li><a href=\"{fee_foam_alternative_href}\">Fee Foam</a>: unas gotas por copa desde un frasco dosificador.</li>\n<li><a href=\"{ms_betters_alternative_href}\">Ms. Better's y Dr Yanni's</a>: espumantes con cuentagotas y alcohol en la etiqueta.</li>\n<li><a href=\"{quillaia_foamers_href}\">Foamee y Wonderfoam</a>: espumantes de saponinas, unas gotas por copa.</li>\n</ul>"
      }
    ],
    "faq": [
      {
        "q": "¿La aquafaba es vegana?",
        "a": "Sí. VERY AQUAFABA está hecha de garbanzos y agua, sin huevo, lácteos, gluten ni soja, así que sirve para recetas veganas y sin alérgenos."
      },
      {
        "q": "¿Puedo sustituir una clara de huevo por aquafaba?",
        "a": "Sí. {white_liquid} g de aquafaba líquida sustituyen una clara, o {white_powder} g de polvo reconstituidos con {white_water} ml de agua. Pésela en lugar de medirla con cucharas."
      },
      {
        "q": "¿Puedo usar aquafaba en lugar de un huevo entero?",
        "a": "Sí. {egg_liquid} g sustituyen un huevo entero. Añadida tal cual, aporta a bizcochos, galletas y masas la capacidad de ligar y la humedad del huevo. Para la riqueza de la yema, añada {yolk_liquid} g de aquafaba más {yolk_oil} g de aceite."
      },
      {
        "q": "¿Tengo que cambiar algo más en la receta?",
        "a": "Solo cuando sustituye huevos enteros: reduzca los demás líquidos un {reduce_liquids} por ciento, porque la aquafaba tiene alrededor de un {water_aquafaba_pct} por ciento de agua frente al {water_egg_pct} por ciento del huevo. Si solo sustituye claras, no hace falta ningún cambio."
      },
      {
        "q": "¿El polvo es lo mismo que el líquido?",
        "a": "Sí, deshidratado. {white_powder} g de polvo más {white_water} ml de agua dan {white_total} g de aquafaba, lo mismo que el líquido, y sustituyen una clara."
      },
      {
        "q": "¿De qué está hecha VERY AQUAFABA?",
        "a": "Del líquido de cocción de los garbanzos, filtrado, refinado y estandarizado para que cada lote se comporte igual. Es clean label, como describe la [página de productos]({products_href})."
      }
    ],
    "links": [
      {
        "href": "{egg_white_href}",
        "label": "Cómo sustituir las claras por aquafaba"
      },
      {
        "href": "{liquid_egg_white_href}",
        "label": "De la clara líquida a la aquafaba"
      },
      {
        "href": "{egg_white_powder_href}",
        "label": "Aquafaba en polvo: la alternativa a la clara en polvo"
      },
      {
        "href": "{ratio_href}",
        "label": "Cuánta aquafaba equivale a un huevo"
      },
      {
        "href": "{professional_href}",
        "label": "Aquafaba para profesionales"
      }
    ]
  },
  "egg-white": {
    "title": "Cómo sustituir las claras por aquafaba | VERY AQUAFABA",
    "h1": "Cómo sustituir las claras de huevo por aquafaba",
    "crumb": "Clara de huevo",
    "enquiryLabel": "Alternativa a la clara de huevo",
    "description": "Sustituya las claras por aquafaba: {white_liquid} g de líquido o {white_powder} g de polvo por clara. La conversión de una clara a una receta entera, y qué necesita la varilla.",
    "lead": "Una clara de huevo son {white_liquid} g de VERY AQUAFABA líquida, o {white_powder} g de polvo reconstituidos con {white_water} ml de agua. Esa es toda la conversión, y vale desde una sola clara hasta una receta completa: un Tetrapak de 1 L equivale a {liquid_1l_whites} claras, una bolsa de 200 g a {powder_200g_whites}. Abajo encontrará la conversión en las cantidades que usan realmente las recetas, lo que la varilla necesita de usted y nuestras recetas que funcionan con ella.",
    "figures": true,
    "sections": [
      {
        "id": "convert",
        "title": "De una clara a una receta entera",
        "html": "<p>Las recetas cuentan claras, así que aquí está la conversión en las cantidades que más se encuentran. El líquido se pesa tal cual viene; el polvo se pesa y después se reconstituye con agua.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Claras</th><th scope=\"col\">Líquido</th><th scope=\"col\">Polvo</th><th scope=\"col\">Agua para el polvo</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Claras\">1</td><td data-label=\"Líquido\">{white_liquid} g</td><td data-label=\"Polvo\">{white_powder} g</td><td data-label=\"Agua para el polvo\">{white_water} ml</td></tr>\n<tr><td data-label=\"Claras\">2</td><td data-label=\"Líquido\">{whites_2_liquid} g</td><td data-label=\"Polvo\">{whites_2_powder} g</td><td data-label=\"Agua para el polvo\">{whites_2_water} ml</td></tr>\n<tr><td data-label=\"Claras\">4</td><td data-label=\"Líquido\">{whites_4_liquid} g</td><td data-label=\"Polvo\">{whites_4_powder} g</td><td data-label=\"Agua para el polvo\">{whites_4_water} ml</td></tr>\n<tr><td data-label=\"Claras\">5</td><td data-label=\"Líquido\">{whites_5_liquid} g</td><td data-label=\"Polvo\">{whites_5_powder} g</td><td data-label=\"Agua para el polvo\">{whites_5_water} ml</td></tr>\n<tr><td data-label=\"Claras\">10</td><td data-label=\"Líquido\">{whites_10_liquid} g</td><td data-label=\"Polvo\">{whites_10_powder} g</td><td data-label=\"Agua para el polvo\">{whites_10_water} ml</td></tr>\n</tbody>\n</table>\n<p>Dos claras son una tanda pequeña de mousse para dos; cuatro, la tanda de nuestros macarons y nuestra mousse; cinco, la tanda de merengue. La <a href=\"{reconstitution_href}\">tabla de reconstitución</a> sigue hasta 20 claras, y cada guía de aplicación tiene una calculadora que escala la receta entera.</p>"
      },
      {
        "id": "whisk",
        "title": "Lo que la varilla necesita de usted",
        "html": "<p>La espuma de aquafaba es una espuma de proteína sin grasa en la receta, y pide los mismos cuidados que la clara, más un poco de paciencia con el frío. Tres cosas cubren casi todos los fallos:</p>\n<ul>\n<li><strong>Frío.</strong> La aquafaba entra en el bol a {meringue_chill} °C, y el polvo reconstituido se enfría a la misma temperatura. La aquafaba templada sube despacio y da una espuma más débil.</li>\n<li><strong>Limpieza.</strong> Una película de grasa en el bol o en la varilla frena el volumen. Limpie los dos antes de que entre la aquafaba.</li>\n<li><strong>El azúcar al final.</strong> Entra cuando la espuma forma picos blandos, cucharada a cucharada. Añadido más rápido de lo que se disuelve, el merengue suda al guardarlo.</li>\n</ul>\n<p>Cuente el montado en minutos, no en segundos: unos {meringue_whip} minutos a velocidad alta para una tanda de merengue. El estabilizante es opcional. Cuando una receta lo usa, el crémor tártaro o el ácido cítrico entran con los picos blandos, no al principio.</p>"
      },
      {
        "id": "where",
        "title": "Dónde se monta en nuestras recetas",
        "html": "<p>Cuatro de nuestras recetas se basan en la espuma de aquafaba, con cuatro cargas distintas:</p>\n<ul>\n<li><a href=\"{meringue_href}\">Merengue</a>: {meringue_dose} g, o {meringue_eggs} claras, montadas con {meringue_sugar} g de azúcar y secadas a {meringue_bake} °C, para unos {meringue_yield} merengues.</li>\n<li><a href=\"{macarons_href}\">Macarons</a>: {macarons_dose} g, o {macarons_eggs} claras, para unas {macarons_yield} conchas.</li>\n<li><a href=\"{chocolate_mousse_href}\">Mousse de chocolate</a>: {chocolate_mousse_dose} g, o {chocolate_mousse_eggs} claras, incorporadas al chocolate a {chocolate_mousse_fold_temp} °C.</li>\n<li><a href=\"{cocktails_href}\">Sours en la barra</a>: {cocktails_dose} ml por copa, con un dry shake de {cocktails_dry_shake} segundos.</li>\n</ul>\n<p>Si su receta sustituye huevos enteros y no claras, la cifra es {egg_liquid} g por huevo y la <a href=\"{ratio_href}\">equivalencia por huevo</a> sigue desde ahí.</p>\n<p>En la barra la dosis va por copa, no por clara: <a href=\"{egg_white_alternative_href}\">cambie la clara de la receta del cóctel</a> por {cocktails_dose} ml de aquafaba.</p>"
      },
      {
        "id": "choose",
        "title": "¿Monta a diario o de vez en cuando?",
        "html": "<p>La conversión es idéntica en los dos formatos, así que la elección depende del envase, no de la receta. Una cocina que monta casi todos los días se queda con el <a href=\"{liquid_egg_white_href}\">líquido</a>: sale de la nevera ya frío, y un envase abierto se usa en {opened_days} días. Una que monta de vez en cuando, o no tiene sitio libre en frío, se queda con el <a href=\"{egg_white_powder_href}\">polvo</a>: una bolsa abierta, seca y cerrada, se conserva hasta su fecha de consumo preferente, y se reconstituye lo que necesita la tanda.</p>"
      }
    ],
    "faq": [
      {
        "q": "¿Cuántos gramos de aquafaba sustituyen una clara de huevo?",
        "a": "{white_liquid} g de líquido, o {white_powder} g de polvo reconstituidos con {white_water} ml de agua, que dan {white_total} g de aquafaba."
      },
      {
        "q": "¿Se monta como una clara de huevo?",
        "a": "Se monta en una espuma que retiene azúcar y aire, que es la base de nuestras recetas de merengue, macarons, mousse y sours. Pide el mismo bol frío y la misma varilla sin grasa."
      },
      {
        "q": "¿Cuántas claras hay en un envase de 1 L?",
        "a": "{liquid_1l_whites}. Un bag-in-box de 10 L equivale a {bib_10l_whites} y un IBC de 1 T a {ibc_1t_whites}. En polvo, una bolsa de 200 g equivale a {powder_200g_whites}."
      },
      {
        "q": "¿Necesito crémor tártaro o ácido cítrico?",
        "a": "Es opcional. Cuando una receta lo usa, entra con la batidora en marcha, una vez que la espuma forma picos blandos, y sostiene la espuma durante el azúcar y el envuelto."
      },
      {
        "q": "¿Puedo usarla en una receta que pide huevos enteros?",
        "a": "Sí, con la cifra del huevo entero: {egg_liquid} g por huevo, y una reducción de líquidos del {reduce_liquids} por ciento porque la aquafaba aporta más agua. La [guía de repostería]({baking_href}) lo explica."
      }
    ],
    "links": [
      {
        "href": "{meringue_href}",
        "label": "Merengue: ¿líquido o polvo?"
      },
      {
        "href": "{macarons_href}",
        "label": "Macarons: ¿líquido o polvo?"
      },
      {
        "href": "{reconstitution_href}",
        "label": "Reconstitución del polvo: la regla por clara"
      },
      {
        "href": "{liquid_egg_white_href}",
        "label": "De la clara líquida a la aquafaba"
      },
      {
        "href": "{egg_white_powder_href}",
        "label": "Aquafaba en polvo: la alternativa a la clara en polvo"
      }
    ]
  },
  "liquid-egg-white": {
    "title": "De la clara líquida a la aquafaba | VERY AQUAFABA",
    "h1": "Cómo pasar de la clara líquida a la aquafaba",
    "crumb": "Clara líquida",
    "enquiryLabel": "Alternativa a la clara líquida",
    "description": "De la clara líquida a VERY AQUAFABA líquida: la misma dosis en peso, {white_liquid} g por clara. Qué cambia, qué envase sustituye a su brik y qué hacer una vez abierto.",
    "lead": "Si compra clara líquida en brik, la compra para no cascar huevos y para dosificar en peso. VERY AQUAFABA líquida hace el mismo trabajo a partir del garbanzo: {white_liquid} g sustituyen una clara, y se vierte directamente en la báscula. Aquí verá qué cambia al pasarse, qué no cambia, qué envase sustituye a su brik y qué hacer con lo que queda en uno abierto.",
    "figures": true,
    "sections": [
      {
        "id": "changes",
        "title": "Qué cambia y qué no",
        "html": "<p>Primero lo bueno: su forma de trabajar no cambia.</p>\n<ul>\n<li>Sigue dosificando en peso, {white_liquid} g por clara, directamente del envase a la báscula.</li>\n<li>Sigue vertiendo, sin nada que reconstituir.</li>\n<li>Sigue montándola en frío, en un bol limpio, a {meringue_chill} °C para un merengue.</li>\n</ul>\n<p>Lo que cambia es todo lo que rodea al envase:</p>\n<ul>\n<li><strong>Sin cadena de frío hasta que lo abre.</strong> Cerrado, el envase se conserva al menos {unopened_months} meses a temperatura ambiente, en el almacén seco. Un brik de clara líquida vive en la nevera desde el día que llega.</li>\n<li><strong>{opened_days} días una vez abierto,</strong> entre {opened_temp} °C, cerrado entre usos.</li>\n<li><strong>Sin huevo crudo en la cocina.</strong> La espuma y la emulsión son las mismas; desaparece la preocupación sanitaria de la clara cruda, y el plato es sin huevo para el cliente.</li>\n<li><strong>Estandarizada, siempre.</strong> El líquido se filtra, se refina y se estandariza para un resultado fiable en cada tanda.</li>\n</ul>"
      },
      {
        "id": "packs",
        "title": "Qué envase sustituye a su brik",
        "html": "<p>Tres envases de líquido, descritos por las claras que sustituyen y por la cocina que los vacía.</p>\n<table class=\"va-guide-grid va-guide-grid--wrap\">\n<thead><tr><th scope=\"col\">Envase</th><th scope=\"col\">Claras</th><th scope=\"col\">Quién lo vacía</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Envase\">Tetrapak de 1 L</td><td data-label=\"Claras\">{liquid_1l_whites}</td><td data-label=\"Quién lo vacía\">Una partida de pastelería, un bar con sours en la carta, un solo local</td></tr>\n<tr><td data-label=\"Envase\">Bag-in-box de 10 L</td><td data-label=\"Claras\">{bib_10l_whites}</td><td data-label=\"Quién lo vacía\">Una cocina central que saca kilos en cada turno</td></tr>\n<tr><td data-label=\"Envase\">IBC de 1 T</td><td data-label=\"Claras\">{ibc_1t_whites}</td><td data-label=\"Quién lo vacía\">Una línea que dosifica en continuo</td></tr>\n</tbody>\n</table>\n<p>En la práctica: {meringue_dose} g para una tanda de unos {meringue_yield} merengues, {macarons_dose} g para unas {macarons_yield} conchas de macaron, {mayonnaise_dose} g para {mayonnaise_oil} g de aceite en una mayonesa, {cocktails_dose} ml por sour. Las <a href=\"{index_href}\">guías de aplicación</a> recogen el método de cada una. Cada actividad tiene su propia página: <a href=\"{pastry_href}\">pastelería y panadería</a>, <a href=\"{bars_href}\">bares y cócteles</a>, <a href=\"{foodservice_href}\">restauración</a> e <a href=\"{industry_href}\">industria alimentaria</a>.</p>"
      },
      {
        "id": "opened",
        "title": "Qué hacer con lo que queda en un envase abierto",
        "html": "<p>Un envase abierto tiene {opened_days} días en la nevera. Si su ritmo lo termina a tiempo, ciérrelo entre usos y nada más. Si no, tiene dos opciones:</p>\n<ul>\n<li><strong>Congelarla.</strong> Racione en porciones de {portion} g, congele a {freeze_temp} °C hasta {freeze_months} meses, descongele en la nevera durante la noche y remueva hasta que quede homogénea antes de montar. Nunca se vuelve a congelar. Encontrará todo el manejo en la <a href=\"{storage_href}\">guía de conservación y congelación</a>.</li>\n<li><strong>O pasar esa receta al polvo.</strong> Seca y cerrada, una bolsa abierta se conserva hasta su fecha de consumo preferente, y sirve para la misma receta a la misma dosis. Vea <a href=\"{egg_white_powder_href}\">cuándo le conviene más la bolsa de polvo</a>.</li>\n</ul>\n<p>Diga lo que diga la fecha, un líquido abierto que huele mal, tiene burbujas o se ha separado se desecha.</p>"
      }
    ],
    "faq": [
      {
        "q": "¿La aquafaba se guarda como la clara líquida?",
        "a": "Antes de abrirla, no. Cerrada, se conserva al menos {unopened_months} meses a temperatura ambiente, así que espera en el almacén seco. Una vez abierta se guarda como su brik: entre {opened_temp} °C, y se usa en {opened_days} días."
      },
      {
        "q": "¿Cuánto líquido sustituye una clara de huevo?",
        "a": "{white_liquid} g, pesados. Un Tetrapak de 1 L equivale así a {liquid_1l_whites} claras, un bag-in-box de 10 L a {bib_10l_whites} y un IBC de 1 T a {ibc_1t_whites}."
      },
      {
        "q": "¿Se puede congelar?",
        "a": "Sí, en porciones de {portion} g a {freeze_temp} °C hasta {freeze_months} meses. Descongele en la nevera durante la noche y remueva hasta que quede homogénea antes de montar; nunca se vuelve a congelar."
      },
      {
        "q": "¿Dónde compro aquafaba líquida?",
        "a": "Los formatos y los canales actuales están en [nuestros productos]({products_href}). Para volúmenes profesionales, descríbalos en el formulario de consulta y le respondemos con la ficha técnica."
      }
    ],
    "links": [
      {
        "href": "{egg_white_href}",
        "label": "Cómo sustituir las claras por aquafaba"
      },
      {
        "href": "{egg_white_powder_href}",
        "label": "Aquafaba en polvo: la alternativa a la clara en polvo"
      },
      {
        "href": "{storage_href}",
        "label": "Cómo conservar y congelar la aquafaba"
      },
      {
        "href": "{pastry_href}",
        "label": "Pastelería y panadería"
      },
      {
        "href": "{bars_href}",
        "label": "Bares y cócteles"
      }
    ]
  },
  "egg-white-powder": {
    "title": "Aquafaba en polvo o clara en polvo | VERY AQUAFABA",
    "h1": "Aquafaba en polvo: la alternativa a la clara en polvo que se conserva",
    "crumb": "Clara en polvo",
    "enquiryLabel": "Alternativa a la clara en polvo",
    "description": "El polvo VERY AQUAFABA sustituye la clara en polvo: {white_powder} g más {white_water} ml de agua por clara, una bolsa de 200 g para {powder_200g_whites} claras, y cómo se conserva abierta.",
    "lead": "La clara en polvo se gana su sitio en el almacén esperando. El polvo VERY AQUAFABA hace lo mismo a partir del garbanzo, para cocina y repostería: {white_powder} g reconstituidos con {white_water} ml de agua sustituyen una clara, una bolsa de 200 g equivale a {powder_200g_whites}, y una bolsa abierta, seca y cerrada, se conserva hasta la fecha de consumo preferente de la bolsa. Aquí verá cómo reconstituirlo, cuándo la bolsa gana al brik y lo único que no hace.",
    "figures": true,
    "sections": [
      {
        "id": "makeup",
        "title": "Cómo reconstituirlo",
        "html": "<p>La regla se cuenta por clara, no por bolsa: {white_powder} g de polvo y {white_water} ml de agua dan {white_total} g de aquafaba, que se usan exactamente como el mismo peso de líquido. Para nuestras tandas:</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Tanda</th><th scope=\"col\">Polvo</th><th scope=\"col\">Agua</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Tanda\">Merengue, {meringue_eggs} claras</td><td data-label=\"Polvo\">{meringue_powder} g</td><td data-label=\"Agua\">{meringue_water} ml</td></tr>\n<tr><td data-label=\"Tanda\">Mayonesa, una tanda</td><td data-label=\"Polvo\">{mayonnaise_powder} g</td><td data-label=\"Agua\">{mayonnaise_water} ml</td></tr>\n<tr><td data-label=\"Tanda\">Un sour</td><td data-label=\"Polvo\">{cocktails_powder} g</td><td data-label=\"Agua\">{cocktails_water} ml</td></tr>\n</tbody>\n</table>\n<p>Reconstitúyalo antes de necesitarlo y enfríelo, a {meringue_chill} °C para un merengue, porque la aquafaba templada sube más despacio y da una espuma más débil. La <a href=\"{reconstitution_href}\">tabla de reconstitución</a> va de 1 a 20 claras.</p>"
      },
      {
        "id": "when",
        "title": "Cuándo la bolsa gana al brik",
        "html": "<p>Es el mismo ingrediente que el líquido, así que los motivos para preferirlo tienen que ver con el envase y el espacio, no con la receta:</p>\n<ul>\n<li><strong>Rotación irregular.</strong> Seca y cerrada, la bolsa abierta se conserva hasta su fecha de consumo preferente, mientras que un envase de líquido abierto tiene {opened_days} días en la nevera.</li>\n<li><strong>Sin espacio en frío.</strong> La bolsa vive en el almacén seco, y las baldas de la cámara quedan libres para lo que acaba de preparar.</li>\n<li><strong>Desplazamientos.</strong> Los eventos y el catering fuera lo llevan en seco, sin cadena de frío.</li>\n<li><strong>Premezclas secas.</strong> Un fabricante que mezcla una base seca de salsa o de horneado pone el polvo tal cual en la premezcla.</li>\n</ul>\n<p>Cerrada, una bolsa se conserva al menos {unopened_months} meses a temperatura ambiente, como el líquido. La diferencia empieza el día que la abre.</p>"
      },
      {
        "id": "not",
        "title": "Lo único que no hace el polvo",
        "html": "<p>No es un atajo de mezcla en seco para las recetas montadas. La aquafaba se monta sola primero, así que el polvo se reconstituye con agua y se enfría antes de acercarse a la harina de almendra, el azúcar glas o el azúcar extrafino. Solo en una premezcla seca entra tal cual.</p>\n<p>Y es un ingrediente culinario, no un suplemento de proteína: está hecho para el merengue que sostiene su azúcar, la mayonesa que admite su aceite y el bizcocho que liga, y se dosifica por la clara que sustituye la receta, no con un cacito.</p>"
      },
      {
        "id": "packs",
        "title": "Qué bolsa",
        "html": "<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Bolsa</th><th scope=\"col\">Claras</th><th scope=\"col\">Reconstituida, equivale a</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Bolsa\">30 g</td><td data-label=\"Claras\">{powder_30g_whites}</td><td data-label=\"Reconstituida, equivale a\">Una tanda de prueba, o un bar que prueba un sour</td></tr>\n<tr><td data-label=\"Bolsa\">200 g</td><td data-label=\"Claras\">{powder_200g_whites}</td><td data-label=\"Reconstituida, equivale a\">{meringue_batches_200g} tandas de merengue o {cocktails_batches_200g} sours</td></tr>\n<tr><td data-label=\"Bolsa\">3 kg</td><td data-label=\"Claras\">{powder_3kg_whites}</td><td data-label=\"Reconstituida, equivale a\">Una cocina profesional, o una premezcla seca en una línea</td></tr>\n</tbody>\n</table>\n<p>En <a href=\"{products_href}\">nuestros productos</a> encontrará las bolsas y lo que indica el envase. Las <a href=\"{index_href}\">guías de aplicación</a> dan la dosis por receta en los dos formatos, y la <a href=\"{professional_href}\">sección para profesionales</a> ordena los formatos por actividad.</p>"
      }
    ],
    "faq": [
      {
        "q": "¿Qué es la aquafaba en polvo?",
        "a": "VERY AQUAFABA deshidratada. {white_powder} g de polvo más {white_water} ml de agua dan {white_total} g de aquafaba, equivalentes al mismo peso de líquido, y sustituyen una clara."
      },
      {
        "q": "¿Cuánto dura una bolsa abierta?",
        "a": "Seca y cerrada, se conserva hasta la fecha de consumo preferente de la bolsa, por eso encaja en una cocina o un bar con rotación irregular. Cerrada, se conserva al menos {unopened_months} meses a temperatura ambiente."
      },
      {
        "q": "¿El polvo puede ir directamente en una mezcla seca?",
        "a": "En una premezcla seca, sí. En una receta montada, no: la aquafaba se monta sola primero, así que reconstitúyala con agua y enfríela antes de que se encuentre con los demás ingredientes secos."
      },
      {
        "q": "¿Cuántas claras hay en una bolsa de 200 g?",
        "a": "{powder_200g_whites}. La bolsa de 30 g equivale a {powder_30g_whites} y la de 3 kg a {powder_3kg_whites}."
      },
      {
        "q": "¿Es un suplemento de proteína?",
        "a": "No. Es un ingrediente culinario para espumas, emulsiones y repostería, dosificado por la clara que sustituye la receta, como explican las [guías de aplicación]({index_href})."
      }
    ],
    "links": [
      {
        "href": "{reconstitution_href}",
        "label": "Reconstitución del polvo: la regla por clara"
      },
      {
        "href": "{egg_white_href}",
        "label": "Cómo sustituir las claras por aquafaba"
      },
      {
        "href": "{liquid_egg_white_href}",
        "label": "De la clara líquida a la aquafaba"
      },
      {
        "href": "{meringue_href}",
        "label": "Merengue: ¿líquido o polvo?"
      },
      {
        "href": "{bars_href}",
        "label": "Bares y cócteles"
      }
    ]
  }
};
