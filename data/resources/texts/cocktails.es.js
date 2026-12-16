// cocktails pages: Spanish (full language, 16 December 2026). Written by seo/es-tr/import.mjs from the translated pieces;
// fix a sentence in seo/es-tr/local/ or fixed.json and run the import again, never here.
export default {
  "labels": {
    "dropsUnit": "gotas",
    "calcTitle": "Calculadora de aquafaba para {name}",
    "cocktailsGuide": "Aquafaba en cócteles: ¿líquida o en polvo para su bar?",
    "barsPage": "Aquafaba para bares y cócteles",
    "calculatorLink": "Calculadora de cantidades para este cóctel",
    "processLink": "Ficha de proceso para este cóctel",
    "perDrink": "Por copa",
    "equivNote": "A {dose} ml por copa, usa dos tercios de lo que equivale a una clara, así que 1 L da {drinks} copas en lugar de {whites}.",
    "drinks": "= {n} copas",
    "drinksUnit": "copas",
    "ingredients": {
      "pisco": "Pisco",
      "lime_juice": "Zumo de lima",
      "cane_syrup": "Jarabe de caña",
      "amaretto": "Amaretto",
      "lemon_juice": "Zumo de limón",
      "vanilla_syrup": "Jarabe de vainilla",
      "gin": "Ginebra",
      "triple_sec": "Triple seco",
      "vodka": "Vodka",
      "bergamot_liqueur": "Licor de bergamota",
      "raspberry_syrup": "Jarabe de frambuesa",
      "orange_blossom": "Agua de azahar",
      "rum": "Ron",
      "vanilla_tonka_syrup": "Jarabe de vainilla y haba tonka"
    },
    "responsible": "Beba con responsabilidad",
    "moreCocktails": "Más cócteles con aquafaba",
    "cardAlt": "{name} con espuma de aquafaba"
  },
  "guides": {
    "pisco-sour": {
      "title": "Pisco sour con aquafaba: receta sin huevo | VERY AQUAFABA",
      "h1": "Cómo hacer un pisco sour con aquafaba",
      "crumb": "Pisco sour",
      "card": "Pisco, lima y una rodaja de limón deshidratado",
      "eyebrow": "Guía de cócteles",
      "description": "Prepare un pisco sour con {dose} ml de VERY AQUAFABA en lugar de clara. Receta, orden de agitado, consejos de servicio y formatos para bares profesionales.",
      "lead": "Algunas copas se recuerdan por su sabor. El pisco sour se recuerda por el momento en que llega a la mesa: esa espuma pálida y alta asomando sobre el vaso antes incluso del primer sorbo. Cambie la clara por {dose} ml de VERY AQUAFABA y conserva el aspecto que hace inconfundible al cóctel, junto con la lima viva y el cuerpo suave y sedoso de debajo. Lo que cuenta entonces no es cambiar la receta, sino acertar con el agitado, así que esta guía recorre el montaje, el orden de los dos agitados y los controles que mantienen la espuma como debe estar.",
      "sections": [
        {
          "id": "tin",
          "title": "¿Qué va en la coctelera?",
          "html": "<ul>\n<li>{pisco} ml de pisco</li>\n<li>{lime_juice} ml de zumo de lima recién exprimido</li>\n<li>{cane_syrup} ml de jarabe de caña</li>\n<li>{dose} ml de VERY AQUAFABA, fría</li>\n<li>Un vaso old fashioned, y una rodaja de limón deshidratado para decorar</li>\n</ul>\n<p>Aquí no hay ningún cóctel nuevo que aprender. El único cambio es el ingrediente espumante: use {dose} ml de VERY AQUAFABA y mantenga el resto de la receta tal como está.</p>"
        },
        {
          "id": "shake",
          "title": "¿Cómo se agita?",
          "html": "<p>Si ya conoce un sour, esto le resultará familiar. Lo que cuenta es hacer los dos agitados en el orden correcto.</p>\n<ol>\n<li>Monte todo en la coctelera: pisco, lima, jarabe y la aquafaba recién sacada de la nevera.</li>\n<li>Agite con energía sin hielo. En este dry shake se forma la espuma. Al abrir la coctelera, el líquido debería verse pálido y espeso, casi como un batido.</li>\n<li>Añada {ice} cubitos de hielo y vuelva a agitar hasta que la coctelera se escarche por fuera. Este agitado enfría el cóctel y lo diluye.</li>\n<li>Cuele en el vaso old fashioned. La espuma sube mientras se asienta, así que espere unos segundos antes de decorar.</li>\n<li>Coloque la rodaja de limón deshidratado sobre la espuma.</li>\n</ol>"
        },
        {
          "id": "tips",
          "title": "Consejos para un pisco sour con aquafaba",
          "html": "<p>El dry shake tiene una sola función: formar la espuma antes de que el cóctel se enfríe y se diluya. Una vez formada esa espuma, el segundo agitado con hielo lleva el cóctel a la temperatura de servicio. Si invierte el orden, la espuma sale más fina.</p>\n<p>Puede quitarse casi todas las mediciones del servicio preparando en pre-batch el pisco, la lima y el jarabe antes de abrir. Guarde la aquafaba aparte en la nevera y añada {dose} ml a cada coctelera cuando entra la comanda. La espuma se sigue haciendo copa a copa, pero el montaje es mucho más rápido, y la <a href=\"{process_href}\">ficha de proceso del pisco sour</a> reúne todos los pasos en una sola hoja para el puesto.</p>"
        },
        {
          "id": "fix",
          "title": "Cómo corregir una espuma fina en un pisco sour",
          "html": "<table class=\"va-guide-grid va-guide-grid--fix\">\n<thead><tr><th scope=\"col\">Lo que ve</th><th scope=\"col\">Causa</th><th scope=\"col\">Solución</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Lo que ve\">Espuma fina, o ninguna</td><td data-label=\"Causa\">El hielo entró antes del dry shake</td><td data-label=\"Solución\">Primero el dry shake, después el hielo</td></tr>\n<tr><td data-label=\"Lo que ve\">Espuma lenta y floja</td><td data-label=\"Causa\">La aquafaba estaba a temperatura ambiente</td><td data-label=\"Solución\">Mantenga el envase en la nevera hasta el agitado</td></tr>\n<tr><td data-label=\"Lo que ve\">La espuma baja antes de que la copa llegue al cliente</td><td data-label=\"Causa\">La copa esperó en el pase</td><td data-label=\"Solución\">Agite al momento y sirva de inmediato</td></tr>\n<tr><td data-label=\"Lo que ve\">Sin altura a mitad de servicio</td><td data-label=\"Causa\">La aquafaba entró en el pre-batch</td><td data-label=\"Solución\">Prepare en pre-batch solo el pisco, la lima y el jarabe, y añada la aquafaba copa a copa</td></tr>\n</tbody>\n</table>"
        },
        {
          "id": "format",
          "title": "¿Cuántos pisco sours salen de su barra?",
          "html": "<p>Un Tetrapak de 1 L le da {drinks_1l} pisco sours. Una vez abierto, se conserva en la nevera entre {opened_temp} °C y se usa en {opened_days} días. Si {drinks_1l} copas entran sin problema en ese ritmo, el líquido es la opción sencilla: nevera, medida, coctelera.</p>\n<p>Si los pisco sours son pedidos ocasionales, el polvo le da más flexibilidad. Use {powder} g con {water} ml de agua por copa y mantenga la bolsa abierta seca y cerrada entre servicios. La <a href=\"{calculator_href}\">calculadora de cantidades del pisco sour</a> escala la receta completa cuando sabe cuántas copas tiene previstas.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿La aquafaba cambia el sabor de un pisco sour?",
          "a": "No. En el envase, VERY AQUAFABA tiene una ligera nota tostada de la cocción de los garbanzos. Una vez agitada en la copa, desaparece: la espuma no aporta sabor propio, y el sabor queda en el pisco y la lima."
        },
        {
          "q": "¿Puedo hacer un pisco sour vegano?",
          "a": "La espuma, sí: VERY AQUAFABA es de origen vegetal y sin huevo, así que la espuma no aporta huevo a la copa. El pisco, la lima y el jarabe tienen sus propias etiquetas."
        },
        {
          "q": "¿Cuánta aquafaba uso por pisco sour?",
          "a": "{dose} ml de líquido, o {powder} g de polvo reconstituidos con {water} ml de agua."
        },
        {
          "q": "¿La aquafaba es más segura que la clara cruda en los cócteles?",
          "a": "Un sour nunca se cocina, así que la clara llega cruda a la copa. VERY AQUAFABA es de origen vegetal y presenta menos riesgos sanitarios que la clara cruda, como la listeria o la salmonela."
        },
        {
          "q": "¿Tengo que cambiar mi receta de pisco sour?",
          "a": "No. El pisco, la lima y el jarabe de caña se quedan como están, y {dose} ml de aquafaba ocupan el lugar de la clara."
        },
        {
          "q": "¿Puedo preparar pisco sours en pre-batch con aquafaba?",
          "a": "Sí, la base. El pisco, la lima y el jarabe van a una botella antes del servicio, y la aquafaba se añade a cada coctelera al agitar."
        },
        {
          "q": "¿Cuánto dura un envase de aquafaba abierto en la barra?",
          "a": "El líquido abierto se conserva en la nevera, entre {opened_temp} °C, y se usa en {opened_days} días. Una bolsa de polvo abierta, seca y cerrada, se conserva hasta la fecha de consumo preferente de la bolsa, y los envases cerrados se conservan al menos {unopened_months} meses a temperatura ambiente."
        },
        {
          "q": "¿Dónde puedo comprar aquafaba para pisco sours?",
          "a": "Depende de dónde esté su bar: puede [comprar aquafaba para cócteles]({where_to_buy_page_href}) en Amazon en Estados Unidos y Alemania, en InstantChef en Francia, y mediante el formulario de consulta en la mayoría de los demás países."
        }
      ]
    },
    "amaretto-sour": {
      "title": "Amaretto sour sin clara: {dose} ml de aquafaba",
      "h1": "Cómo hacer un amaretto sour con aquafaba",
      "crumb": "Amaretto sour",
      "card": "Amaretto, limón y jarabe de vainilla",
      "eyebrow": "Guía de cócteles",
      "description": "Un amaretto sour sin clara: {amaretto} ml de amaretto, {lemon_juice} ml de limón, {vanilla_syrup} ml de jarabe de vainilla y {dose} ml de aquafaba, con dos agitados.",
      "lead": "El amaretto sour siempre llega con algo más de generosidad que el resto: más licor en la coctelera, más redondez en la copa, y una espuma blanca que impide que el cóctel se vaya demasiado hacia el dulzor. Con {dose} ml de VERY AQUAFABA en lugar de la clara, ese equilibrio se mantiene. Sigue teniendo la base rica en almendra, el limón que la atraviesa y la capa suave de arriba que hace que el cóctel se sienta terminado. A continuación, el montaje completo, el método de dos agitados y qué vigilar cuando la espuma se ve más débil de lo que el cóctel merece.",
      "sections": [
        {
          "id": "tin",
          "title": "¿Qué va en la coctelera?",
          "html": "<ul>\n<li>{amaretto} ml de amaretto</li>\n<li>{lemon_juice} ml de zumo de limón</li>\n<li>{vanilla_syrup} ml de jarabe de vainilla</li>\n<li>{dose} ml de VERY AQUAFABA, fría</li>\n<li>Un vaso old fashioned, y una rodaja de limón deshidratado para decorar</li>\n</ul>\n<p>La medida de {amaretto} ml de amaretto es lo que distingue esta receta de los demás sours de estas guías.</p>"
        },
        {
          "id": "shake",
          "title": "¿Cómo se agita?",
          "html": "<ol>\n<li>Vierta en la coctelera el amaretto, el limón, el jarabe de vainilla y la aquafaba fría.</li>\n<li>Agite con energía sin hielo: aquí se forma la espuma.</li>\n<li>Añada {ice} cubitos de hielo y vuelva a agitar para enfriar y diluir el cóctel.</li>\n<li>Cuele en el vaso old fashioned.</li>\n<li>Coloque la rodaja de limón deshidratado sobre la espuma y sirva el cóctel de inmediato.</li>\n</ol>\n<p>Solo hay dos puntos de técnica que mantener constantes: usar la aquafaba fría y reservar el hielo para el segundo agitado.</p>"
        },
        {
          "id": "tips",
          "title": "Consejos para equilibrar un amaretto sour con aquafaba",
          "html": "<p>El amaretto es la cifra que cambia el ritmo de este cóctel. A {amaretto} ml por comanda, un servicio lleno gasta el licor mucho más rápido que la aquafaba. El jarabe de vainilla se queda en {vanilla_syrup} ml, y VERY AQUAFABA mantiene la misma dosis de {dose} ml que en todas estas recetas de sours.</p>\n<p>Prepare en pre-batch el amaretto, el limón y el jarabe de vainilla antes de abrir. Así cada comanda necesita la base preparada más {dose} ml de aquafaba fría antes del dry shake. Deje la aquafaba fuera de la botella para que la espuma se siga formando al momento en cada coctelera, y tenga la <a href=\"{process_href}\">ficha de proceso del amaretto sour</a> en el libro de barra para los controles.</p>"
        },
        {
          "id": "flat",
          "title": "Cómo corregir un amaretto sour sin espuma",
          "html": "<table class=\"va-guide-grid va-guide-grid--fix\">\n<thead><tr><th scope=\"col\">Lo que ve</th><th scope=\"col\">Causa</th><th scope=\"col\">Solución</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Lo que ve\">Espuma fina desde la primera copa</td><td data-label=\"Causa\">El hielo entró antes del dry shake</td><td data-label=\"Solución\">Primero el dry shake, después el hielo</td></tr>\n<tr><td data-label=\"Lo que ve\">Una espuma que sube despacio y queda floja</td><td data-label=\"Causa\">La aquafaba se quedó a temperatura ambiente</td><td data-label=\"Solución\">Mantenga el envase en la nevera hasta el agitado</td></tr>\n<tr><td data-label=\"Lo que ve\">Bien en la barra, plana en la mesa</td><td data-label=\"Causa\">La copa esperó en el pase</td><td data-label=\"Solución\">Agite al momento y sirva de inmediato</td></tr>\n</tbody>\n</table>"
        },
        {
          "id": "format",
          "title": "¿Cada cuánto sirve amaretto sours?",
          "html": "<p>Empiece con una pregunta: ¿servirá {drinks_1l} amaretto sours en {opened_days} días? Es lo que le da un Tetrapak de 1 L a {dose} ml por copa, y el envase abierto se conserva en la nevera entre {opened_temp} °C durante ese tiempo.</p>\n<p>Para una carta que rota más despacio, el polvo es más fácil de mantener entre servicios. Una bolsa de 200 g da {drinks_200g} copas a {powder} g por copa, reconstituidos con {water} ml de agua. Use la <a href=\"{calculator_href}\">calculadora de cantidades del amaretto sour</a> para convertir los cubiertos previstos en la lista de compra completa de la noche.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Qué uso en lugar de la clara en un amaretto sour?",
          "a": "{dose} ml de VERY AQUAFABA líquida, o {powder} g de polvo reconstituidos con {water} ml de agua."
        },
        {
          "q": "¿La aquafaba sabe a garbanzo en un amaretto sour?",
          "a": "En el envase, VERY AQUAFABA tiene una ligera nota tostada de la cocción de los garbanzos. Una vez agitada en la copa, desaparece: la espuma no aporta sabor propio, y el cóctel sabe al amaretto, al limón y a la vainilla."
        },
        {
          "q": "¿En qué vaso sirvo un amaretto sour?",
          "a": "En un vaso old fashioned, con una rodaja de limón deshidratado sobre la espuma como decoración."
        },
        {
          "q": "¿Puedo preparar amaretto sours en pre-batch antes del servicio?",
          "a": "Sí, el amaretto, el limón y el jarabe de vainilla. La aquafaba se añade a cada coctelera al agitar, nunca al pre-batch."
        },
        {
          "q": "¿Cuántos amaretto sours salen de un envase de 1 L?",
          "a": "{drinks_1l} copas de {dose} ml cada una. Una vez abierto, el envase se conserva en la nevera, entre {opened_temp} °C, y se usa en {opened_days} días."
        },
        {
          "q": "¿Un amaretto sour con aquafaba es vegano?",
          "a": "La espuma, sí: VERY AQUAFABA es de origen vegetal y sin huevo, así que la espuma no aporta huevo a la copa."
        }
      ]
    },
    "gin-fizz": {
      "title": "Gin fizz con aquafaba: receta sin huevo | VERY AQUAFABA",
      "h1": "Cómo hacer un gin fizz con aquafaba",
      "crumb": "Gin fizz",
      "card": "Ginebra y limón, completado con tónica",
      "eyebrow": "Guía de cócteles",
      "description": "Un gin fizz con VERY AQUAFABA en lugar de clara: agitado con {dose} ml de aquafaba, colado en un vaso highball y completado con tónica.",
      "lead": "El gin fizz tiene algo de espectáculo. Empieza como un sour en la coctelera y luego se estira hacia arriba en el vaso, terminado con tónica y una espuma blanca flotando encima. Eso solo funciona si el orden es el correcto. Use {dose} ml de VERY AQUAFABA en lugar de la clara, forme primero la espuma y deje que el highball se haga highball después del colado. Esta guía muestra la receta completa, el agitado, el completado y los pequeños detalles que mantienen el cóctel vivo en lugar de plano.",
      "sections": [
        {
          "id": "tin",
          "title": "¿Qué va en la coctelera, y qué va en el vaso?",
          "html": "<ul>\n<li>{gin} ml de ginebra</li>\n<li>{lemon_juice} ml de zumo de limón</li>\n<li>{cane_syrup} ml de jarabe de caña</li>\n<li>{dose} ml de VERY AQUAFABA, fría</li>\n<li>Tónica para completar, en un vaso highball</li>\n<li>Una rodaja de limón deshidratado para decorar</li>\n</ul>\n<p>Tenga la tónica junto al vaso, no junto a la coctelera. Todo lo demás se agita primero.</p>"
        },
        {
          "id": "build",
          "title": "¿Cómo se monta?",
          "html": "<ol>\n<li>Vierta en la coctelera la ginebra, el limón, el jarabe de caña y la aquafaba.</li>\n<li>Agite con energía sin hielo para formar la espuma.</li>\n<li>Añada {ice} cubitos de hielo y vuelva a agitar para enfriar el cóctel.</li>\n<li>Cuele en el vaso highball.</li>\n<li>Complete con tónica.</li>\n<li>Coloque la rodaja de limón deshidratado sobre la espuma.</li>\n</ol>"
        },
        {
          "id": "tips",
          "title": "Consejos para un gin fizz con aquafaba",
          "html": "<p>La espuma se forma antes de que la tónica entre en el cóctel. Haga el dry shake de la ginebra, el limón, el jarabe y la aquafaba, vuelva a agitar con hielo y cuele. La tónica entra después en el highball, así que la parte larga del cóctel se construye en el vaso, no en la coctelera.</p>\n<p>Prepare en pre-batch la ginebra, el limón y el jarabe, y cada comanda queda en unos pocos gestos claros. Sirva la base, añada {dose} ml de aquafaba fría, agite dos veces, cuele y complete con tónica. Dejar la aquafaba y la tónica fuera del pre-batch protege las dos cosas que este cóctel necesita al final: su espuma y su burbuja. La <a href=\"{process_href}\">ficha de proceso del gin fizz</a> reúne ese orden en una sola hoja.</p>"
        },
        {
          "id": "thin",
          "title": "Cómo corregir una espuma fina en un gin fizz",
          "html": "<table class=\"va-guide-grid va-guide-grid--fix\">\n<thead><tr><th scope=\"col\">Lo que ve</th><th scope=\"col\">Causa</th><th scope=\"col\">Solución</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Lo que ve\">Espuma fina antes de que entre la tónica</td><td data-label=\"Causa\">El hielo entró antes del dry shake</td><td data-label=\"Solución\">Primero el dry shake, después el hielo</td></tr>\n<tr><td data-label=\"Lo que ve\">Una espuma floja que sube despacio</td><td data-label=\"Causa\">La aquafaba estaba a temperatura ambiente</td><td data-label=\"Solución\">Manténgala en la nevera hasta el agitado</td></tr>\n<tr><td data-label=\"Lo que ve\">La espuma ha desaparecido cuando el cóctel llega a la mesa</td><td data-label=\"Causa\">La copa esperó en el pase</td><td data-label=\"Solución\">Agite, complete y sirva de inmediato</td></tr>\n</tbody>\n</table>"
        },
        {
          "id": "format",
          "title": "¿A qué ritmo salen los gin fizz?",
          "html": "<p>Un Tetrapak de 1 L da {drinks_1l} gin fizz y un bag-in-box de 10 L da {drinks_10l}. Una vez abierto, el líquido se conserva en la nevera entre {opened_temp} °C y se usa en {opened_days} días, así que el envase correcto es el que su servicio puede gastar de verdad.</p>\n<p>Si los pedidos de gin fizz son menos previsibles, use {powder} g de polvo con {water} ml de agua por copa. Reconstituya lo que necesita antes del servicio, enfríelo y mantenga el resto de la bolsa seco y cerrado. La <a href=\"{calculator_href}\">calculadora de cantidades del gin fizz</a> le calcula la noche.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Puedo hacer un gin fizz sin clara de huevo?",
          "a": "Sí. Agite {dose} ml de VERY AQUAFABA con la ginebra, el limón y el jarabe en lugar de la clara, y después complete con tónica."
        },
        {
          "q": "¿Cuándo añado la tónica a un gin fizz?",
          "a": "Después de colar el cóctel en el vaso highball. La tónica se vierte encima, nunca se agita."
        },
        {
          "q": "¿Cuánta aquafaba lleva un gin fizz?",
          "a": "{dose} ml de líquido, o {powder} g de polvo reconstituidos con {water} ml de agua."
        },
        {
          "q": "¿La aquafaba cambia el sabor de la ginebra?",
          "a": "No. En el envase, VERY AQUAFABA tiene una ligera nota tostada de la cocción de los garbanzos, y una vez agitada en la copa desaparece. La espuma no aporta sabor propio, así que el sabor lo llevan la ginebra, el limón y la tónica."
        },
        {
          "q": "¿Puedo reconstituir el polvo antes del servicio?",
          "a": "Sí. Reconstituya {powder} g de polvo con {water} ml de agua por copa antes del servicio y manténgalo en frío hasta el agitado."
        },
        {
          "q": "¿Cuántos gin fizz salen de un bag-in-box de 10 L?",
          "a": "{drinks_10l} copas de {dose} ml cada una. Una vez abierto, el bag-in-box se conserva en la nevera, entre {opened_temp} °C, y se usa en {opened_days} días."
        }
      ]
    },
    "white-lady": {
      "title": "White lady con aquafaba: receta sin huevo | VERY AQUAFABA",
      "h1": "Cómo hacer un white lady con aquafaba",
      "crumb": "White lady",
      "card": "Ginebra, triple seco y limón, en copa",
      "eyebrow": "Guía de cócteles",
      "description": "Un white lady con VERY AQUAFABA en lugar de clara: ginebra, triple seco, limón y {dose} ml de aquafaba, con dos agitados y servido en copa de cóctel.",
      "lead": "El white lady es pura elegancia hasta que la espuma falla. Servido en copa, con flores secas sobre la espuma, no tiene dónde esconder un agitado débil ni una capa floja. Sustituya la clara por {dose} ml de VERY AQUAFABA y el cóctel conserva su espuma blanca y limpia, con la ginebra, el triple seco y el limón haciendo debajo exactamente lo que deben. Así se monta, así se agita y así se mantiene ese acabado pálido y pulido desde la barra hasta la mesa.",
      "sections": [
        {
          "id": "tin",
          "title": "¿Qué va en la coctelera?",
          "html": "<ul>\n<li>{gin} ml de ginebra</li>\n<li>{triple_sec} ml de triple seco</li>\n<li>{lemon_juice} ml de zumo de limón</li>\n<li>{cane_syrup} ml de jarabe de caña</li>\n<li>{dose} ml de VERY AQUAFABA, fría</li>\n<li>Una copa de cóctel o de margarita, y unas flores secas para decorar</li>\n</ul>\n<p>Esta receta lleva dos componentes alcohólicos: {gin} ml de ginebra y {triple_sec} ml de triple seco. Con el limón y el jarabe, eso le da una base de {batch_pour} ml antes de que entren los {dose} ml de aquafaba.</p>"
        },
        {
          "id": "shake",
          "title": "¿Cómo se agita?",
          "html": "<ol>\n<li>Vierta en la coctelera la ginebra, el triple seco, el limón, el jarabe y la aquafaba recién sacada de la nevera.</li>\n<li>Agite con energía sin hielo. Este primer agitado forma la espuma, y el líquido sale pálido y espeso.</li>\n<li>Añada {ice} cubitos de hielo y vuelva a agitar, hasta que la coctelera se escarche por fuera.</li>\n<li>Cuele en la copa de cóctel o de margarita. No hay hielo en la copa, así que el cóctel sale tan frío como lo dejó el segundo agitado.</li>\n<li>Reparta unas flores secas sobre la espuma.</li>\n</ol>"
        },
        {
          "id": "tips",
          "title": "Consejos para un white lady con aquafaba",
          "html": "<p>En la copa no hay hielo que sostenga la presentación. La espuma se apoya directamente sobre el cóctel, con las flores secas encima, así que el resultado se ve al instante. Si la decoración se hunde, vuelva al dry shake y a la temperatura de la aquafaba antes de cambiar nada más.</p>\n<p>La ginebra, el triple seco, el limón y el jarabe pueden compartir una botella antes del servicio, y cada sour de la carta puede <a href=\"{pre_batching_page_href}\">prepararse en pre-batch de la misma forma</a>. Así la comanda queda en una base de {batch_pour} ml más {dose} ml de aquafaba fría. Añada la aquafaba solo cuando vaya a agitar, para que la espuma se forme para esa copa en lugar de quedarse en el pre-batch. La <a href=\"{process_href}\">ficha de proceso del white lady</a> reúne los cinco pasos en una sola hoja.</p>"
        },
        {
          "id": "fix",
          "title": "Cuando la espuma no sostiene la decoración",
          "html": "<table class=\"va-guide-grid va-guide-grid--fix\">\n<thead><tr><th scope=\"col\">Lo que ve</th><th scope=\"col\">Causa</th><th scope=\"col\">Solución</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Lo que ve\">Las flores se hunden en el cóctel</td><td data-label=\"Causa\">La espuma es fina: el hielo entró antes del dry shake</td><td data-label=\"Solución\">Primero el dry shake, después el hielo</td></tr>\n<tr><td data-label=\"Lo que ve\">Una espuma lenta que nunca se afirma</td><td data-label=\"Causa\">La aquafaba estaba a temperatura ambiente</td><td data-label=\"Solución\">Mantenga el envase en la nevera hasta el agitado</td></tr>\n<tr><td data-label=\"Lo que ve\">La espuma ha bajado cuando la copa llega al cliente</td><td data-label=\"Causa\">La copa esperó en el pase</td><td data-label=\"Solución\">Agite al momento y decore de inmediato</td></tr>\n<tr><td data-label=\"Lo que ve\">Sin altura a mitad de servicio</td><td data-label=\"Causa\">La aquafaba entró en el pre-batch</td><td data-label=\"Solución\">Prepare en pre-batch solo la ginebra, el triple seco, el limón y el jarabe</td></tr>\n</tbody>\n</table>"
        },
        {
          "id": "format",
          "title": "¿White ladies todas las noches, o para el fin de semana?",
          "html": "<p>Un Tetrapak de 1 L cubre {drinks_1l} white ladies. Una vez abierto, consérvelo en la nevera entre {opened_temp} °C y úselo en {opened_days} días. Si su carta puede despachar esas {drinks_1l} copas en ese tiempo, el líquido mantiene el puesto sencillo.</p>\n<p>Si el white lady se vende más despacio o es un cóctel de eventos ocasionales, el polvo espera mejor entre servicios. Use {powder} g con {water} ml de agua por copa. Una bolsa de 200 g da {drinks_200g}. La <a href=\"{calculator_href}\">calculadora de cantidades del white lady</a> escala toda la receta cuando sabe el número de copas.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Qué uso en lugar de la clara en un white lady?",
          "a": "{dose} ml de VERY AQUAFABA líquida, o {powder} g de polvo reconstituidos con {water} ml de agua."
        },
        {
          "q": "¿En qué copa se sirve un white lady?",
          "a": "En una copa de cóctel o de margarita, con unas flores secas sobre la espuma."
        },
        {
          "q": "¿Cuánto triple seco lleva un white lady?",
          "a": "{triple_sec} ml, con {gin} ml de ginebra, {lemon_juice} ml de zumo de limón, {cane_syrup} ml de jarabe de caña y {dose} ml de aquafaba."
        },
        {
          "q": "¿La aquafaba cambia el sabor de un white lady?",
          "a": "No. En el envase, VERY AQUAFABA tiene una ligera nota tostada de la cocción de los garbanzos. Una vez agitada en la copa, desaparece: la espuma no aporta sabor propio, así que el cóctel lo llevan la ginebra, el triple seco y el limón."
        },
        {
          "q": "¿Puedo preparar white ladies en pre-batch antes del servicio?",
          "a": "Sí, la ginebra, el triple seco, el limón y el jarabe. La aquafaba se añade a cada coctelera al agitar, nunca al pre-batch."
        },
        {
          "q": "¿Cuántos white ladies salen de un envase de 1 L?",
          "a": "{drinks_1l} copas de {dose} ml cada una. Una vez abierto, el envase se conserva en la nevera, entre {opened_temp} °C, y se usa en {opened_days} días."
        }
      ]
    },
    "la-rosee": {
      "title": "Cóctel La Rosée con aquafaba: receta | VERY AQUAFABA",
      "h1": "Cómo hacer La Rosée, un sour rosa con aquafaba",
      "crumb": "La Rosée",
      "card": "Vodka, bergamota y frambuesa, en copa coupe",
      "eyebrow": "Guía de cócteles",
      "description": "La Rosée con VERY AQUAFABA: vodka, licor de bergamota, frambuesa y {dose} ml de aquafaba, con dos agitados y servido en copa coupe.",
      "lead": "La Rosée es de esos cócteles que llaman la atención antes de que nadie pregunte qué lleva. Rosa en la copa, pálido arriba, con la menta apoyada sobre la espuma, pide que lo miren antes de probarlo. Eso también significa que cualquier fallo se ve. Con {dose} ml de VERY AQUAFABA en lugar de la clara, el cóctel conserva su capa blanca y limpia sobre el color de la frambuesa, mientras el vodka, el licor de bergamota y las {orange_blossom} gotas de agua de azahar se mantienen en equilibrio. Esta guía le lleva por el montaje, el agitado y los detalles que hacen que el cóctel resulte preciso y no solo bonito.",
      "sections": [
        {
          "id": "tin",
          "title": "¿Qué va en la coctelera?",
          "html": "<ul>\n<li>{vodka} ml de vodka</li>\n<li>{bergamot_liqueur} ml de licor de bergamota</li>\n<li>{lemon_juice} ml de zumo de limón</li>\n<li>{raspberry_syrup} ml de jarabe de frambuesa</li>\n<li>{orange_blossom} gotas de agua de azahar</li>\n<li>{dose} ml de VERY AQUAFABA, fría</li>\n<li>Una copa coupe, y una ramita de menta para decorar</li>\n</ul>\n<p>La mayoría de las medidas son las habituales de barra. La excepción es el agua de azahar: {orange_blossom} gotas por copa, contadas en lugar de vertidas.</p>"
        },
        {
          "id": "shake",
          "title": "¿Cómo se agita?",
          "html": "<ol>\n<li>Monte en la coctelera el vodka, el licor de bergamota, el limón, el jarabe de frambuesa, el agua de azahar y la aquafaba fría.</li>\n<li>Agite con energía sin hielo para formar la espuma.</li>\n<li>Añada {ice} cubitos de hielo y vuelva a agitar para enfriar y diluir.</li>\n<li>Cuele en la copa coupe.</li>\n<li>Coloque una ramita de menta sobre la espuma.</li>\n</ol>"
        },
        {
          "id": "tips",
          "title": "Consejos para hacer La Rosée con aquafaba",
          "html": "<p>La Rosée pide cuidado en dos puntos. El primero es el agua de azahar: {orange_blossom} gotas por copa, contadas con un gotero en lugar de vertidas. En {ex_batches} copas son {ex_orange_blossom} gotas, y la <a href=\"{calculator_href}\">calculadora de cantidades de La Rosée</a> las cuenta junto con las medidas más grandes.</p>\n<p>El segundo es la espuma. El jarabe de frambuesa tiñe todo el cóctel, así que una espuma fina deja ver el rosa enseguida. Haga el dry shake antes de que entre el hielo, y la menta de arriba le da un último control una vez el cóctel está en la copa.</p>\n<p>Para un servicio lleno, prepare en pre-batch el vodka, el licor de bergamota, el limón, el jarabe de frambuesa y el agua de azahar. Así cada comanda empieza con una medida de {batch_pour} ml, y las gotas ya están medidas en el pre-batch. Mantenga la aquafaba fría y aparte hasta el agitado, y tenga la <a href=\"{process_href}\">ficha de proceso de La Rosée</a> junto a las copas para los controles.</p>"
        },
        {
          "id": "fix",
          "title": "Cómo corregir una espuma fina en La Rosée",
          "html": "<table class=\"va-guide-grid va-guide-grid--fix\">\n<thead><tr><th scope=\"col\">Lo que ve</th><th scope=\"col\">Causa</th><th scope=\"col\">Solución</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Lo que ve\">Se ve el rosa a través de una espuma fina</td><td data-label=\"Causa\">El hielo entró antes del dry shake</td><td data-label=\"Solución\">Primero el dry shake, después el hielo</td></tr>\n<tr><td data-label=\"Lo que ve\">Una espuma floja que sube despacio</td><td data-label=\"Causa\">La aquafaba estaba a temperatura ambiente</td><td data-label=\"Solución\">Manténgala en la nevera hasta el agitado</td></tr>\n<tr><td data-label=\"Lo que ve\">La menta se hunde antes de que el cóctel llegue a la mesa</td><td data-label=\"Causa\">La copa esperó en el pase</td><td data-label=\"Solución\">Agite al momento y sirva de inmediato</td></tr>\n<tr><td data-label=\"Lo que ve\">El azahar domina el cóctel</td><td data-label=\"Causa\">Entraron más de {orange_blossom} gotas</td><td data-label=\"Solución\">Mídalo con un frasco gotero</td></tr>\n</tbody>\n</table>"
        },
        {
          "id": "format",
          "title": "¿La Rosée es un fijo de la carta o una sugerencia?",
          "html": "<p>Un Tetrapak de 1 L da {drinks_1l} La Rosée y, una vez abierto, se conserva en la nevera entre {opened_temp} °C durante {opened_days} días. Eso funciona cuando el cóctel tiene un lugar fijo en la carta. Si aparece como sugerencia o se vende con menos frecuencia, use {powder} g de polvo con {water} ml de agua por copa y mantenga el resto de la bolsa seco y cerrado.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Qué es La Rosée?",
          "a": "Un sour rosa de vodka, licor de bergamota, limón, jarabe de frambuesa y agua de azahar, agitado con {dose} ml de aquafaba y servido en copa coupe con una ramita de menta."
        },
        {
          "q": "¿Cuánta agua de azahar lleva La Rosée?",
          "a": "{orange_blossom} gotas por copa, con {vodka} ml de vodka, {bergamot_liqueur} ml de licor de bergamota, {lemon_juice} ml de zumo de limón y {raspberry_syrup} ml de jarabe de frambuesa."
        },
        {
          "q": "¿Puedo hacer La Rosée sin clara de huevo?",
          "a": "Sí. En la receta de VERY AQUAFABA la espuma sale de {dose} ml de aquafaba, así que el cóctel no lleva huevo."
        },
        {
          "q": "¿En qué copa se sirve La Rosée?",
          "a": "En una copa coupe, con una ramita de menta sobre la espuma."
        },
        {
          "q": "¿Cuánta aquafaba en polvo lleva cada La Rosée?",
          "a": "{powder} g de polvo reconstituidos con {water} ml de agua, para una copa."
        },
        {
          "q": "¿Cuántas La Rosée salen de un envase de 1 L?",
          "a": "{drinks_1l} copas de {dose} ml cada una. Una vez abierto, el envase se conserva en la nevera, entre {opened_temp} °C, y se usa en {opened_days} días."
        }
      ]
    },
    "the-sunset": {
      "title": "Cóctel The Sunset con aquafaba: receta | VERY AQUAFABA",
      "h1": "Cómo hacer The Sunset, un sour largo con aquafaba",
      "crumb": "The Sunset",
      "card": "Ron y amaretto, completado con ginger beer",
      "eyebrow": "Guía de cócteles",
      "description": "The Sunset con VERY AQUAFABA: ron, amaretto, limón y jarabe de vainilla y haba tonka agitados con {dose} ml de aquafaba, completado con ginger beer.",
      "lead": "The Sunset suena a cóctel de terraza desde la primera lectura de la receta. El ron, un toque de amaretto, el limón y el jarabe se agitan cortos, y después todo se abre en el vaso con ginger beer y una espuma blanca flotando encima. Con {dose} ml de VERY AQUAFABA en lugar de la clara, conserva esa capa suave sin cambiar la forma del cóctel. Lo importante es el orden: primero la espuma, después el alargado. A continuación, el método completo, por qué la ginger beer espera al vaso y qué revisar cuando la espuma empieza a desaparecer en el cóctel.",
      "sections": [
        {
          "id": "tin",
          "title": "¿Qué va en la coctelera, y qué va en el vaso?",
          "html": "<ul>\n<li>{rum} ml de ron</li>\n<li>{amaretto} ml de amaretto</li>\n<li>{lemon_juice} ml de zumo de limón</li>\n<li>{vanilla_tonka_syrup} ml de jarabe de vainilla y haba tonka</li>\n<li>{dose} ml de VERY AQUAFABA, fría</li>\n<li>Ginger beer para completar, en un vaso highball</li>\n<li>Unas flores secas para decorar</li>\n</ul>\n<p>Piense en la ginger beer como parte del servicio, no del agitado. Solo entra cuando el cóctel ya está en el highball.</p>"
        },
        {
          "id": "build",
          "title": "¿Cómo se monta?",
          "html": "<ol>\n<li>Vierta en la coctelera el ron, el amaretto, el limón, el jarabe de vainilla y haba tonka y la aquafaba.</li>\n<li>Agite con energía sin hielo: aquí se forma la espuma.</li>\n<li>Añada {ice} cubitos de hielo y vuelva a agitar para enfriar.</li>\n<li>Cuele en el vaso highball.</li>\n<li>Complete con ginger beer.</li>\n<li>Reparta unas flores secas sobre la espuma.</li>\n</ol>"
        },
        {
          "id": "tips",
          "title": "Consejos para hacer The Sunset con aquafaba",
          "html": "<p>Forme la espuma antes de que llegue la parte larga del cóctel. Primero dry shake, agitado con hielo y colado. Después, la ginger beer en el vaso. El orden es el mismo que en el <a href=\"{gin_fizz_href}\">gin fizz</a>, pero aquí se completa con ginger beer en lugar de tónica.</p>\n<p>El amaretto son {amaretto} ml por copa y el jarabe de vainilla y haba tonka, {vanilla_tonka_syrup} ml. Son medidas pequeñas en un highball, pero a lo largo de un servicio suman rápido, así que mida las dos con el jigger y cuéntelas en el pre-batch en lugar de servirlas a ojo.</p>\n<p>Prepare en pre-batch el ron, el amaretto, el limón y el jarabe antes del servicio. Guarde la aquafaba fría para la coctelera y la ginger beer para el vaso. Así cada comanda sigue el mismo orden: base, aquafaba, dos agitados, colado, completado. La <a href=\"{process_href}\">ficha de proceso del Sunset</a> reúne ese orden en una sola hoja.</p>"
        },
        {
          "id": "fix",
          "title": "Cómo corregir una espuma que se hunde en la ginger beer",
          "html": "<table class=\"va-guide-grid va-guide-grid--fix\">\n<thead><tr><th scope=\"col\">Lo que ve</th><th scope=\"col\">Causa</th><th scope=\"col\">Solución</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Lo que ve\">Espuma fina antes de completar</td><td data-label=\"Causa\">El hielo entró antes del dry shake</td><td data-label=\"Solución\">Primero el dry shake, después el hielo</td></tr>\n<tr><td data-label=\"Lo que ve\">La espuma se hunde al entrar la ginger beer</td><td data-label=\"Causa\">La ginger beer entró en la coctelera</td><td data-label=\"Solución\">Primero cuele, después complete en el vaso</td></tr>\n<tr><td data-label=\"Lo que ve\">Una espuma floja que sube despacio</td><td data-label=\"Causa\">La aquafaba estaba a temperatura ambiente</td><td data-label=\"Solución\">Manténgala en la nevera hasta el agitado</td></tr>\n<tr><td data-label=\"Lo que ve\">La espuma ha desaparecido cuando el cóctel llega a la mesa</td><td data-label=\"Causa\">La copa esperó en el pase</td><td data-label=\"Solución\">Agite, complete y sirva de inmediato</td></tr>\n</tbody>\n</table>"
        },
        {
          "id": "format",
          "title": "¿Sunsets toda la temporada, o de vez en cuando?",
          "html": "<p>Un Tetrapak de 1 L da {drinks_1l} Sunsets y un bag-in-box de 10 L da {drinks_10l}. Una vez abierto, el líquido se conserva en la nevera entre {opened_temp} °C y se usa en {opened_days} días, así que elija el tamaño según el número que de verdad puede servir en ese plazo.</p>\n<p>Para pedidos ocasionales, use {powder} g de polvo con {water} ml de agua por copa. Seca y cerrada, la bolsa abierta se conserva hasta su fecha de consumo preferente, y la <a href=\"{calculator_href}\">calculadora de cantidades del Sunset</a> calcula el servicio completo a partir del número de copas que espera.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Cuándo entra la ginger beer en The Sunset?",
          "a": "Después de colar el cóctel en el vaso highball. La ginger beer se vierte encima, nunca se agita."
        },
        {
          "q": "¿Puedo hacer The Sunset sin clara de huevo?",
          "a": "Sí. La espuma sale de {dose} ml de VERY AQUAFABA, agitados con el ron, el amaretto, el limón y el jarabe."
        },
        {
          "q": "¿Cuánto amaretto lleva The Sunset?",
          "a": "{amaretto} ml, con {rum} ml de ron, {lemon_juice} ml de zumo de limón, {vanilla_tonka_syrup} ml de jarabe de vainilla y haba tonka y {dose} ml de aquafaba."
        },
        {
          "q": "¿Cuánta aquafaba en polvo lleva cada Sunset?",
          "a": "{powder} g de polvo reconstituidos con {water} ml de agua, para una copa."
        },
        {
          "q": "¿Puedo preparar The Sunset en pre-batch antes del servicio?",
          "a": "Prepare en pre-batch el ron, el amaretto, el limón y el jarabe. La aquafaba entra al agitar y la ginger beer, en el vaso."
        },
        {
          "q": "¿Cuántos Sunsets salen de un bag-in-box de 10 L?",
          "a": "{drinks_10l} copas de {dose} ml cada una. Una vez abierto, el bag-in-box se conserva en la nevera, entre {opened_temp} °C, y se usa en {opened_days} días."
        }
      ]
    }
  },
  "topics": {
    "where-to-buy": {
      "title": "Dónde comprar aquafaba para cócteles | VERY AQUAFABA",
      "h1": "Dónde comprar aquafaba para cócteles",
      "crumb": "Dónde comprar",
      "eyebrow": "Cócteles",
      "description": "Dónde comprar VERY AQUAFABA para su bar: Amazon en Estados Unidos, Alemania y Austria, InstantChef en Francia, Siradis en Suiza, Qualifirst en Canadá.",
      "lead": "Cuando la aquafaba se gana un sitio en la barra, empiezan las preguntas prácticas. ¿Puede conseguirla cerca? ¿Quiere líquido listo para servir, o polvo que pueda esperar en la estantería entre semanas más tranquilas? VERY AQUAFABA se vende por canales distintos según el país, y el formato adecuado depende sobre todo de lo rápido que va a gastar un envase abierto.",
      "sections": [
        {
          "id": "countries",
          "title": "Dónde comprar aquafaba en su país",
          "html": "<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Dónde está</th><th scope=\"col\">Dónde comprar</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Dónde está\"><a href=\"{united_states_en_href}\">Estados Unidos</a></td><td data-label=\"Dónde comprar\">Amazon, incluida la ficha para cócteles</td></tr>\n<tr><td data-label=\"Dónde está\"><a href=\"{germany_en_href}\">Alemania</a></td><td data-label=\"Dónde comprar\">Amazon</td></tr>\n<tr><td data-label=\"Dónde está\"><a href=\"{france_en_href}\">Francia</a></td><td data-label=\"Dónde comprar\">InstantChef</td></tr>\n<tr><td data-label=\"Dónde está\"><a href=\"{austria_en_href}\">Austria</a></td><td data-label=\"Dónde comprar\">Amazon Alemania</td></tr>\n<tr><td data-label=\"Dónde está\"><a href=\"{switzerland_en_href}\">Suiza</a></td><td data-label=\"Dónde comprar\">Siradis</td></tr>\n<tr><td data-label=\"Dónde está\"><a href=\"{canada_en_href}\">Canadá</a></td><td data-label=\"Dónde comprar\">Qualifirst</td></tr>\n<tr><td data-label=\"Dónde está\"><a href=\"{united_kingdom_en_href}\">Reino Unido</a>, <a href=\"{belgium_en_href}\">Bélgica</a>, <a href=\"{netherlands_en_href}\">Países Bajos</a> y cualquier otro país</td><td data-label=\"Dónde comprar\">El formulario de consulta de abajo</td></tr>\n</tbody>\n</table>\n<p>La vía de compra cambia según el mercado, así que empiece por su país y no por el tamaño del envase.</p>"
        },
        {
          "id": "choose",
          "title": "¿A qué ritmo gastará un envase abierto?",
          "html": "<p>La decisión de compra es más fácil cuando sabe <a href=\"{cocktails_href}\">a qué ritmo gastará un envase abierto</a>. El líquido se sirve directamente de la nevera y, una vez abierto, se conserva entre {opened_temp} °C durante {opened_days} días. El polvo puede esperar seco y cerrado entre servicios, y eso lo hace útil cuando los sours se piden con menos frecuencia.</p>"
        },
        {
          "id": "packs",
          "title": "Pase su número de sours a un tamaño de envase",
          "html": "<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Envase</th><th scope=\"col\">Copas de {dose} ml</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Envase\">Tetrapak de 1 L</td><td data-label=\"Copas de {dose} ml\">{drinks_1l}</td></tr>\n<tr><td data-label=\"Envase\">Bag-in-box de 10 L</td><td data-label=\"Copas de {dose} ml\">{drinks_10l}</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 30 g</td><td data-label=\"Copas de {dose} ml\">{drinks_30g}</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 200 g</td><td data-label=\"Copas de {dose} ml\">{drinks_200g}</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 3 kg</td><td data-label=\"Copas de {dose} ml\">{drinks_3kg}</td></tr>\n</tbody>\n</table>\n<p>Estas cifras usan la dosis de {dose} ml del <a href=\"{pisco_sour_href}\">pisco sour</a>, el <a href=\"{amaretto_sour_href}\">amaretto sour</a>, el <a href=\"{gin_fizz_href}\">gin fizz</a> y las demás recetas de cócteles. Si trabaja con polvo, cada copa usa {powder} g de polvo reconstituidos con {water} ml de agua.</p>"
        },
        {
          "id": "groups",
          "title": "Pedidos para varios locales",
          "html": "<p>Si pide para varios locales o un volumen mayor que un solo envase, use el formulario de consulta profesional indicando el número de locales y los formatos que está considerando. Así tenemos el contexto suficiente para responder al pedido y enviarle la ficha técnica con él. Antes de pedir, puede <a href=\"{bars_href}\">organizar el puesto de aquafaba de su bar</a>.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Dónde puedo comprar aquafaba para cócteles en Estados Unidos?",
          "a": "En Amazon, incluida una ficha para cócteles: [comprar VERY AQUAFABA en Estados Unidos]({united_states_en_href})."
        },
        {
          "q": "¿Puedo comprar VERY AQUAFABA en el Reino Unido?",
          "a": "Mediante el formulario de consulta de abajo: deje sus datos y los formatos que necesita, y le respondemos sobre el pedido."
        },
        {
          "q": "¿Dónde la compro en Francia?",
          "a": "En InstantChef, líquida y en polvo: [comprar VERY AQUAFABA en Francia]({france_en_href})."
        },
        {
          "q": "¿Qué envase debería comprar un bar?",
          "a": "Cuente sus sours. Si gasta un envase abierto en {opened_days} días, el líquido es la opción fácil. Si no, elija el polvo: seca y cerrada, una bolsa abierta se conserva hasta su fecha de consumo preferente."
        },
        {
          "q": "¿Cuántos cócteles salen de un envase de 1 L?",
          "a": "{drinks_1l} copas de {dose} ml cada una, la dosis de todos los cócteles de VERY AQUAFABA."
        },
        {
          "q": "¿Puedo recibir la ficha técnica antes de pedir?",
          "a": "Sí. Pídala mediante el formulario de consulta profesional de abajo o el [formulario de contacto]({contact_href})."
        }
      ]
    },
    "powder": {
      "title": "¿Puedo usar aquafaba en polvo en cócteles? | VERY AQUAFABA",
      "h1": "¿Puedo usar aquafaba en polvo en cócteles?",
      "crumb": "Aquafaba en polvo en cócteles",
      "eyebrow": "Cócteles",
      "description": "Sí: {powder} g de polvo VERY AQUAFABA reconstituidos con {water} ml de agua por copa, en frío, y se agita como el líquido. Cuándo lo eligen los bares.",
      "lead": "El polvo tiene más sentido cuando los pedidos de sours llegan por oleadas y no todas las noches. Reconstituye lo que necesita el servicio, lo enfría, y el resto de la bolsa se queda seco y cerrado hasta la próxima vez. Para una copa, use {powder} g de polvo VERY AQUAFABA con {water} ml de agua. Una vez reconstituido, va a la misma coctelera y sigue el mismo método de dos agitados que el líquido.",
      "sections": [
        {
          "id": "why",
          "title": "El polvo conviene cuando los sours son ocasionales",
          "html": "<p>Mantenga la bolsa abierta seca y cerrada, y se conserva hasta la fecha de consumo preferente de la bolsa. Así puede reconstituir solo la cantidad que pide el servicio del día y dejar el resto intacto para el siguiente.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Copas esta noche</th><th scope=\"col\">Polvo</th><th scope=\"col\">Agua</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Copas esta noche\">10</td><td data-label=\"Polvo\">{p10} g</td><td data-label=\"Agua\">{w10} ml</td></tr>\n<tr><td data-label=\"Copas esta noche\">{ex_batches}</td><td data-label=\"Polvo\">{ex_powder} g</td><td data-label=\"Agua\">{ex_water} ml</td></tr>\n</tbody>\n</table>\n<p>Para una copa, son {powder} g de polvo en {water} ml de agua, en frío antes de ir a la coctelera. Estas dosis salen de la regla del polvo: {white_powder} g de polvo y {white_water} ml de agua dan {white_total} g de aquafaba, lo mismo que el líquido.</p>"
        },
        {
          "id": "make",
          "title": "Reconstituya solo lo que necesita esta noche",
          "html": "<p>Pese el polvo para el número de copas que espera, añada el agua que corresponde y enfríe la aquafaba reconstituida antes del servicio. Manténgala en la nevera hasta que vaya a la coctelera. La misma <a href=\"{reconstitution_href}\">regla de polvo y agua</a> escala desde una sola copa hasta un servicio completo.</p>"
        },
        {
          "id": "pouch",
          "title": "Qué bolsa tener en la estantería de atrás",
          "html": "<p>A {dose} ml por copa, una bolsa de 30 g da {drinks_30g} cócteles, una de 200 g da {drinks_200g} y una de 3 kg da {drinks_3kg}. Las bolsas cerradas se conservan al menos {unopened_months} meses a temperatura ambiente, así que puede ajustar el pedido a su volumen real de cócteles y no a los próximos días de servicio.</p>\n<p>Si quiere probar el método con una receta conocida, empiece por el <a href=\"{pisco_sour_href}\">pisco sour</a>, el <a href=\"{amaretto_sour_href}\">amaretto sour</a> o el <a href=\"{gin_fizz_href}\">gin fizz</a>, y después <a href=\"{where_to_buy_page_href}\">elija el formato en polvo disponible en su país</a>.</p>"
        },
        {
          "id": "mistakes",
          "title": "Tres errores que aplanan la espuma",
          "html": "<ul>\n<li><strong>Hielo en la coctelera desde el principio.</strong> La espuma sale fina. Agite primero en seco y después con hielo.</li>\n<li><strong>Aquafaba reconstituida olvidada en la barra.</strong> Una aquafaba templada da una espuma lenta y floja. Manténgala en frío hasta el agitado.</li>\n<li><strong>Aquafaba en el pre-batch.</strong> A mitad de servicio ya no hay altura. Prepare en pre-batch el destilado, los cítricos y el jarabe, y añada la aquafaba copa a copa.</li>\n</ul>"
        }
      ],
      "faq": [
        {
          "q": "¿Cuánta aquafaba en polvo uso por cóctel?",
          "a": "{powder} g de polvo VERY AQUAFABA reconstituidos con {water} ml de agua, para un cóctel que lleva {dose} ml de líquido."
        },
        {
          "q": "¿La aquafaba en polvo hace espuma como la líquida?",
          "a": "Sí. Una vez reconstituida y en frío, va a la coctelera y pasa por los dos agitados igual que el líquido."
        },
        {
          "q": "¿Cuánto se conserva una bolsa abierta?",
          "a": "Manténgala seca y cerrada, y se conserva hasta la fecha de consumo preferente de la bolsa. Cerrada, se conserva al menos {unopened_months} meses a temperatura ambiente."
        },
        {
          "q": "¿Puedo reconstituir el polvo antes del servicio?",
          "a": "Sí. Reconstituya lo que necesita la noche antes del servicio y manténgalo en la nevera hasta el agitado."
        },
        {
          "q": "¿Qué bolsa debería comprar un bar?",
          "a": "Una bolsa de 30 g da {drinks_30g} copas, una de 200 g {drinks_200g} y una de 3 kg {drinks_3kg}, a {dose} ml por copa."
        },
        {
          "q": "¿Dónde puedo comprar aquafaba en polvo para cócteles?",
          "a": "Depende de su país: [pida aquafaba en polvo para su bar]({where_to_buy_page_href}) en Amazon, InstantChef o mediante nuestro formulario de consulta."
        }
      ]
    },
    "how-to-make": {
      "title": "Cómo hacer cócteles con aquafaba | VERY AQUAFABA",
      "h1": "¿Cómo hago cócteles con aquafaba?",
      "crumb": "Cómo hacer cócteles con aquafaba",
      "eyebrow": "Cócteles",
      "description": "Cambie la clara por {dose} ml de VERY AQUAFABA y mantenga su receta: un solo método para todos los sours, y siete sours para probarlo.",
      "lead": "La aquafaba cambia un ingrediente, no la forma de pensar un sour. Si ya sabe montar, hacer el dry shake y terminar un cóctel con clara, la técnica le resulta familiar desde la primera comanda. Use {dose} ml de VERY AQUAFABA por copa, reserve el hielo para el segundo agitado, y el mismo método sirve desde un pisco sour hasta un white lady, La Rosée o un gin fizz largo.",
      "sections": [
        {
          "id": "method",
          "title": "Un solo método, y el cóctel decide el final",
          "html": "<ol>\n<li>Vierta en la coctelera el destilado, los cítricos, el jarabe y la aquafaba.</li>\n<li>Agite con energía sin hielo. Aquí se forma la espuma.</li>\n<li>Añada {ice} cubitos de hielo y vuelva a agitar para enfriar.</li>\n<li>Cuele en el vaso y decore.</li>\n</ol>\n<p>Dos de los siete cócteles de abajo son largos: el gin fizz lleva tónica y The Sunset, ginger beer, las dos vertidas en el vaso después del colado y nunca en la coctelera.</p>"
        },
        {
          "id": "recipes",
          "title": "Siete sours para probarlo",
          "html": "<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Cóctel</th><th scope=\"col\">Base</th><th scope=\"col\">Vaso</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Cóctel\"><a href=\"{whiskey_recipe_href}\">Whiskey sour</a></td><td data-label=\"Base\">Bourbon o whiskey irlandés</td><td data-label=\"Vaso\">Old fashioned</td></tr>\n<tr><td data-label=\"Cóctel\"><a href=\"{pisco_sour_href}\">Pisco sour</a></td><td data-label=\"Base\">Pisco</td><td data-label=\"Vaso\">Old fashioned</td></tr>\n<tr><td data-label=\"Cóctel\"><a href=\"{amaretto_sour_href}\">Amaretto sour</a></td><td data-label=\"Base\">Amaretto, con jarabe de vainilla</td><td data-label=\"Vaso\">Old fashioned</td></tr>\n<tr><td data-label=\"Cóctel\"><a href=\"{gin_fizz_href}\">Gin fizz</a></td><td data-label=\"Base\">Ginebra, con tónica encima</td><td data-label=\"Vaso\">Highball</td></tr>\n<tr><td data-label=\"Cóctel\"><a href=\"{white_lady_href}\">White lady</a></td><td data-label=\"Base\">Ginebra y triple seco</td><td data-label=\"Vaso\">Copa de cóctel o de margarita</td></tr>\n<tr><td data-label=\"Cóctel\"><a href=\"{la_rosee_href}\">La Rosée</a></td><td data-label=\"Base\">Vodka y licor de bergamota, con frambuesa</td><td data-label=\"Vaso\">Coupe</td></tr>\n<tr><td data-label=\"Cóctel\"><a href=\"{the_sunset_href}\">The Sunset</a></td><td data-label=\"Base\">Ron y amaretto, con ginger beer encima</td><td data-label=\"Vaso\">Highball</td></tr>\n</tbody>\n</table>\n<p>Los siete usan {dose} ml de VERY AQUAFABA por copa, y cada uno de los seis que siguen al whiskey sour tiene su propia calculadora de cantidades y su ficha de proceso. Así el puesto tiene una sola medida de aquafaba que recordar, aunque los destilados, la cristalería, la decoración y el completado cambien de un cóctel a otro.</p>"
        },
        {
          "id": "order",
          "title": "Qué hacen los dos agitados",
          "html": "<p>El primer agitado es para la espuma. El segundo, para enfriar y diluir. Separar esas dos funciones es la razón por la que el dry shake va primero en todas las recetas de esta serie.</p>"
        },
        {
          "id": "fix",
          "title": "Cuando la espuma sale fina",
          "html": "<table class=\"va-guide-grid va-guide-grid--fix\">\n<thead><tr><th scope=\"col\">Lo que ve</th><th scope=\"col\">Causa</th><th scope=\"col\">Solución</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Lo que ve\">Espuma fina, o ninguna</td><td data-label=\"Causa\">El hielo entró desde el principio</td><td data-label=\"Solución\">Primero el dry shake, después el hielo</td></tr>\n<tr><td data-label=\"Lo que ve\">Espuma lenta y floja</td><td data-label=\"Causa\">La aquafaba estaba a temperatura ambiente</td><td data-label=\"Solución\">Manténgala en la nevera hasta el agitado</td></tr>\n<tr><td data-label=\"Lo que ve\">Sin altura a mitad de servicio</td><td data-label=\"Causa\">La aquafaba entró en el pre-batch</td><td data-label=\"Solución\">Prepare en pre-batch el resto y añada la aquafaba copa a copa</td></tr>\n<tr><td data-label=\"Lo que ve\">Un cóctel largo que perdió la espuma</td><td data-label=\"Causa\">La tónica o la ginger beer entraron en la coctelera</td><td data-label=\"Solución\">Primero cuele, después complete en el vaso</td></tr>\n<tr><td data-label=\"Lo que ve\">La espuma baja antes de que la copa llegue al cliente</td><td data-label=\"Causa\">La copa esperó en el pase</td><td data-label=\"Solución\">Agite al momento y sirva de inmediato</td></tr>\n</tbody>\n</table>"
        },
        {
          "id": "next",
          "title": "Empiece con un sour que ya conoce",
          "html": "<p>Empiece con un sour que ya prepara. Cambie la clara por {dose} ml de aquafaba, mantenga el resto de la receta y consiga un ritmo constante en los dos agitados antes de pasar a los demás cócteles. Para un servicio lleno, <a href=\"{pre_batching_page_href}\">prepare en pre-batch los destilados, los cítricos y el jarabe</a>, pero reserve la aquafaba para cada agitado.</p>\n<p>Cuando sepa más o menos cuántos sours sirve, esa misma cifra le dice si le conviene <a href=\"{powder_page_href}\">trabajar con la bolsa de polvo</a> y qué <a href=\"{where_to_buy_page_href}\">envase pedir para su bar</a>.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Puedo usar aquafaba en lugar de clara en cualquier sour?",
          "a": "En los siete sours que publicamos, sí: {dose} ml de aquafaba ocupan el lugar de la clara, y el resto de la receta se queda como está."
        },
        {
          "q": "¿Tengo que cambiar mi forma de agitar?",
          "a": "No. Agite una vez sin hielo para formar la espuma y otra con {ice} cubitos de hielo para enfriar, como haría con la clara."
        },
        {
          "q": "¿La aquafaba sabe a garbanzo en un cóctel?",
          "a": "En el envase, VERY AQUAFABA tiene una ligera nota tostada de la cocción de los garbanzos. Una vez agitada en la copa, desaparece: la espuma no aporta sabor propio, y el cóctel sabe a su destilado, sus cítricos y su jarabe."
        },
        {
          "q": "¿Cuánta aquafaba en polvo sustituye al líquido en un sour?",
          "a": "{powder} g de polvo reconstituidos con {water} ml de agua, para un cóctel que lleva {dose} ml de líquido."
        },
        {
          "q": "¿Puedo hacer cócteles largos con espuma?",
          "a": "Sí. El gin fizz y The Sunset se agitan con aquafaba, se cuelan en un highball y se completan en el vaso con tónica o ginger beer."
        },
        {
          "q": "¿Dónde compro aquafaba para cócteles?",
          "a": "Puede [pedir aquafaba para su bar]({where_to_buy_page_href}) en Amazon en Estados Unidos y Alemania, en InstantChef en Francia, o mediante el formulario de consulta en cualquier otro país."
        }
      ]
    },
    "pre-batching": {
      "title": "¿Puedo hacer pre-batch de sours con aquafaba?",
      "h1": "¿Puedo preparar sours en pre-batch con aquafaba?",
      "crumb": "Sours en pre-batch",
      "eyebrow": "Cócteles",
      "description": "Sí, todo menos la aquafaba: prepare el destilado, los cítricos y el jarabe antes del servicio y añada {dose} ml de VERY AQUAFABA a cada coctelera al agitar.",
      "lead": "El pre-batch es lo que convierte una racha de sours de varias botellas por comanda en una sola medida limpia. El destilado, los cítricos y el jarabe pueden estar listos antes del servicio. La aquafaba es lo que se guarda aparte: añada {dose} ml de VERY AQUAFABA cuando entra la comanda y forme la espuma al momento en la coctelera. Así tiene la rapidez del pre-batch sin pedirle a la espuma que espere horas.",
      "sections": [
        {
          "id": "batch",
          "title": "Un pre-batch para {ex_batches} pisco sours",
          "html": "<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">En el pre-batch</th><th scope=\"col\">Aparte, en la nevera</th></tr></thead>\n<tbody>\n<tr><td data-label=\"En el pre-batch\">Pisco: {ex_pisco} ml</td><td data-label=\"Aparte, en la nevera\">VERY AQUAFABA líquida: {ex_dose} ml</td></tr>\n<tr><td data-label=\"En el pre-batch\">Zumo de lima: {ex_lime_juice} ml</td><td data-label=\"Aparte, en la nevera\">o polvo reconstituido: {ex_powder} g + {ex_water} ml de agua</td></tr>\n<tr><td data-label=\"En el pre-batch\">Jarabe de caña: {ex_cane_syrup} ml</td><td data-label=\"Aparte, en la nevera\"></td></tr>\n</tbody>\n</table>\n<p>Al agitar, cada copa toma una medida de {batch_pour} ml de la botella y {dose} ml de aquafaba de la nevera. El resto del método no cambia: dry shake, {ice} cubitos de hielo, segundo agitado, colado. Las cifras son las del <a href=\"{pisco_sour_href}\">pisco sour con aquafaba</a>.</p>"
        },
        {
          "id": "out",
          "title": "Dos cosas esperan a que entre la comanda",
          "html": "<p>Mantenga la aquafaba aparte para que cada copa forme su espuma en la coctelera. En los cócteles largos, mantenga aparte también el completado con gas: la tónica del <a href=\"{gin_fizz_href}\">gin fizz</a> y la ginger beer de <a href=\"{the_sunset_href}\">The Sunset</a> van al vaso después del colado.</p>\n<p>El resto de la base puede prepararse con antelación, incluidos los dos destilados del <a href=\"{white_lady_href}\">white lady</a>, el jarabe de vainilla del <a href=\"{amaretto_sour_href}\">amaretto sour</a> y el jarabe de frambuesa de <a href=\"{la_rosee_href}\">La Rosée</a>.</p>"
        },
        {
          "id": "station",
          "title": "Cómo queda el puesto durante el servicio",
          "html": "<p>Tenga la botella del pre-batch junto a las cocteleras y la aquafaba en frío debajo del puesto. Cada comanda queda en una medida de base, {dose} ml de aquafaba, un dry shake y un segundo agitado con hielo. Monte el cóctel cuando entra la comanda en lugar de llenar cocteleras por adelantado.</p>"
        },
        {
          "id": "events",
          "title": "Pre-batch para un evento",
          "html": "<p>Para un evento, decida primero el número de copas y deje que la calculadora del <a href=\"{pisco_sour_calc_href}\">pisco sour</a>, del <a href=\"{gin_fizz_calc_href}\">gin fizz</a> o del <a href=\"{white_lady_calc_href}\">white lady</a> fije el pre-batch. Un Tetrapak de 1 L cubre {drinks_1l} cócteles de {dose} ml. Una vez abierto, consérvelo en la nevera entre {opened_temp} °C y úselo en {opened_days} días. Si usa polvo, reconstituya la cantidad que necesita el evento antes de abrir y manténgala en frío para el servicio.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Puedo añadir la aquafaba al pre-batch de mi sour?",
          "a": "No. Añada {dose} ml a cada coctelera al agitar: la espuma se hace copa a copa."
        },
        {
          "q": "¿Qué va en la botella del pre-batch?",
          "a": "El destilado, los cítricos y el jarabe. Para {ex_batches} pisco sours: {ex_pisco} ml de pisco, {ex_lime_juice} ml de zumo de lima y {ex_cane_syrup} ml de jarabe de caña."
        },
        {
          "q": "¿Puedo preparar en pre-batch cócteles largos como el gin fizz?",
          "a": "Sí, la parte que se agita. La tónica o la ginger beer van a cada vaso después del colado."
        },
        {
          "q": "¿Puedo reconstituir el polvo con antelación para un servicio con pre-batch?",
          "a": "Sí. Reconstituya {ex_powder} g de polvo con {ex_water} ml de agua para {ex_batches} copas antes del servicio y manténgalo en frío hasta el agitado."
        },
        {
          "q": "¿Cuánto se conserva un envase de aquafaba abierto durante un evento?",
          "a": "El líquido abierto se conserva en la nevera, entre {opened_temp} °C, y se usa en {opened_days} días. Escriba la fecha de apertura en el Tetrapak."
        }
      ]
    }
  },
  "calculator": {
    "pisco-sour": {
      "title": "Calculadora de aquafaba para pisco sour | VERY AQUAFABA",
      "h1": "¿Cuánta aquafaba por pisco sour? Calculadora de cantidades",
      "description": "Calcule la VERY AQUAFABA, el pisco, la lima y el jarabe para cualquier número de pisco sours, en líquido o en polvo con su agua.",
      "lead": "Indique a la calculadora cuántos pisco sours tiene previstos y le calcula el pisco, el zumo de lima, el jarabe y la VERY AQUAFABA que necesita, en líquido o en polvo. Para {ex_batches} pisco sours, son {ex_pisco} ml de pisco, {ex_lime_juice} ml de zumo de lima recién exprimido y {ex_dose} ml de aquafaba.",
      "sections": [
        {
          "id": "scaling",
          "title": "Qué escala, y qué sigue siendo copa a copa",
          "html": "<p>El doble de copas es el doble de pisco, lima, jarabe y aquafaba. Lo que no puede adelantar es la espuma: cada copa sigue necesitando su propio dry shake, seguido de {ice} cubitos de hielo para el segundo agitado. Planifique los ingredientes en conjunto, pero mantenga el montaje final copa a copa.</p>"
        },
        {
          "id": "packs",
          "title": "Cuántos pisco sours salen de un envase",
          "html": "<ul>\n<li><strong>Tetrapak de 1 L:</strong> {drinks_1l} pisco sours.</li>\n<li><strong>Bag-in-box de 10 L:</strong> {drinks_10l} pisco sours.</li>\n<li><strong>Bolsa de 200 g:</strong> {drinks_200g} pisco sours.</li>\n<li><strong>Bolsa de 3 kg:</strong> {drinks_3kg} pisco sours.</li>\n</ul>\n<p>Un envase de líquido abierto se conserva en la nevera, entre {opened_temp} °C, y se usa en {opened_days} días, así que elija el envase según lo que sirve en ese tiempo. Una bolsa abierta, seca y cerrada, se conserva hasta su fecha de consumo preferente.</p>"
        },
        {
          "id": "example",
          "title": "{ex_batches} pisco sours: lo que debe tener listo",
          "html": "<p>Para {ex_batches} pisco sours, prepare {ex_pisco} ml de pisco, {ex_lime_juice} ml de zumo de lima, {ex_cane_syrup} ml de jarabe de caña y {ex_dose} ml de VERY AQUAFABA. También necesitará {ex_ice} cubitos de hielo para los segundos agitados. Un Tetrapak de 1 L cubre la aquafaba y deja {ex_left_1l} ml para usar en lo que queda de los {opened_days} días del envase abierto.</p>\n<p>¿Usa polvo? Reconstituya {ex_powder} g con {ex_water} ml de agua antes del servicio y manténgalo en frío. Las cantidades pueden prepararse con antelación, pero cada copa sigue llevando el mismo <a href=\"{guide_href}\">servicio de dos agitados</a>, y la <a href=\"{process_href}\">ficha de proceso del pisco sour</a> le da al puesto los controles.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Cuánta aquafaba necesito para un pisco sour?",
          "a": "{dose} ml de VERY AQUAFABA líquida, o {powder} g de polvo con {water} ml de agua."
        },
        {
          "q": "¿Cuánto pisco y cuánta lima para {ex_batches} copas?",
          "a": "{ex_pisco} ml de pisco y {ex_lime_juice} ml de zumo de lima, con {ex_cane_syrup} ml de jarabe de caña y {ex_dose} ml de aquafaba."
        },
        {
          "q": "¿La calculadora cuenta el hielo?",
          "a": "No, solo los líquidos. Cuente {ice} cubitos de hielo por copa para el segundo agitado."
        },
        {
          "q": "¿Reconstituyo todo el polvo de una vez?",
          "a": "Reconstituya lo que necesita el servicio antes de abrir y manténgalo en frío. Una bolsa abierta se conserva seca y cerrada para el siguiente servicio."
        }
      ]
    },
    "amaretto-sour": {
      "title": "Calculadora de aquafaba para amaretto sour | VERY AQUAFABA",
      "h1": "¿Cuánta aquafaba por amaretto sour? Calculadora de cantidades",
      "description": "Escale un amaretto sour con VERY AQUAFABA: la aquafaba, el amaretto, el limón y el jarabe de vainilla para cualquier número de copas, líquida o en polvo.",
      "lead": "Indique el número de amaretto sours que piensa servir y la calculadora le calcula el amaretto, el zumo de limón, el jarabe de vainilla y la VERY AQUAFABA, en líquido o en polvo. Mire primero el amaretto: a {amaretto} ml por copa, {ex_batches} amaretto sours llevan {ex_amaretto} ml.",
      "sections": [
        {
          "id": "scaling",
          "title": "Mire primero la botella de amaretto",
          "html": "<p>A {amaretto} ml por copa, el amaretto es la cifra que más rápido crece. El limón, el jarabe de vainilla y la aquafaba escalan con él, pero el servicio sigue siendo copa a copa: dry shake en cada copa, y después {ice} cubitos de hielo y un segundo agitado.</p>"
        },
        {
          "id": "packs",
          "title": "Cuántos amaretto sours salen de un envase",
          "html": "<ul>\n<li><strong>Tetrapak de 1 L:</strong> {drinks_1l} copas, que se usan en {opened_days} días una vez abierto.</li>\n<li><strong>Bag-in-box de 10 L:</strong> {drinks_10l} copas, para locales de mucho volumen o varios bares que comparten un envase.</li>\n<li><strong>Bolsa de 200 g:</strong> {drinks_200g} copas, seca y cerrada hasta la fecha de consumo preferente una vez abierta.</li>\n<li><strong>Bolsa de 3 kg:</strong> {drinks_3kg} copas.</li>\n</ul>\n<p>En una semana tranquila, reconstituya solo lo que necesita la noche: {p10} g de polvo en {w10} ml de agua cubren diez amaretto sours, y el resto de la bolsa se queda seco y cerrado para el siguiente servicio.</p>"
        },
        {
          "id": "example",
          "title": "{ex_batches} amaretto sours: la lista del servicio",
          "html": "<p>Para {ex_batches} copas, reserve {ex_amaretto} ml de amaretto, {ex_lemon_juice} ml de zumo de limón, {ex_vanilla_syrup} ml de jarabe de vainilla y {ex_dose} ml de VERY AQUAFABA. Con polvo, son {ex_powder} g reconstituidos con {ex_water} ml de agua.</p>\n<p>Prepare en pre-batch el amaretto, el limón y el jarabe antes del evento. Mantenga la aquafaba fría y aparte para que cada comanda siga <a href=\"{guide_href}\">formando su espuma en la coctelera</a>, y la <a href=\"{process_href}\">ficha de proceso del amaretto sour</a> muestra cómo debe verse cada paso.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Cuánto amaretto para {ex_batches} amaretto sours?",
          "a": "{ex_amaretto} ml de amaretto, con {ex_lemon_juice} ml de zumo de limón, {ex_vanilla_syrup} ml de jarabe de vainilla y {ex_dose} ml de aquafaba."
        },
        {
          "q": "¿Cuánta aquafaba en polvo por amaretto sour?",
          "a": "{powder} g de polvo reconstituidos con {water} ml de agua, para una copa."
        },
        {
          "q": "¿El jarabe de vainilla escala con las copas?",
          "a": "Sí, {vanilla_syrup} ml por copa, en línea recta como los demás ingredientes."
        },
        {
          "q": "¿Qué envase conviene para un amaretto sour que se vende unas pocas veces por semana?",
          "a": "El polvo: una bolsa de 200 g da {drinks_200g} copas y, una vez abierta, se conserva seca y cerrada hasta la fecha de consumo preferente de la bolsa."
        }
      ]
    },
    "gin-fizz": {
      "title": "Calculadora de aquafaba para gin fizz | VERY AQUAFABA",
      "h1": "¿Cuánta aquafaba por gin fizz? Calculadora de cantidades",
      "description": "Calcule la VERY AQUAFABA, la ginebra, el limón y el jarabe de caña para cualquier número de gin fizz, en líquido o en polvo con su agua.",
      "lead": "Escriba el número de gin fizz y la calculadora le calcula todo lo que va en la coctelera: ginebra, zumo de limón, jarabe de caña y VERY AQUAFABA, en líquido o en polvo. La tónica no está incluida, porque la cantidad depende de su vaso.",
      "sections": [
        {
          "id": "tonic",
          "title": "Lo que la calculadora deja fuera",
          "html": "<p>La tabla se detiene antes del completado final. La tónica se añade en el highball después del colado, así que la cantidad depende de su vaso y no de una medida fija de la receta. El hielo también queda fuera de la calculadora: cuente {ice} cubitos por copa para el segundo agitado.</p>"
        },
        {
          "id": "packs",
          "title": "Cuántos gin fizz salen de un envase",
          "html": "<ul>\n<li><strong>Tetrapak de 1 L:</strong> {drinks_1l} gin fizz.</li>\n<li><strong>Bag-in-box de 10 L:</strong> {drinks_10l} gin fizz, para locales de mucho volumen o varios bares que comparten un envase.</li>\n<li><strong>Bolsa de 200 g:</strong> {drinks_200g} gin fizz.</li>\n<li><strong>Bolsa de 3 kg:</strong> {drinks_3kg} gin fizz.</li>\n</ul>\n<p>Una vez abierto, un envase de líquido se conserva en la nevera, entre {opened_temp} °C, y se usa en {opened_days} días. Una bolsa, seca y cerrada, se conserva hasta su fecha de consumo preferente.</p>"
        },
        {
          "id": "example",
          "title": "{ex_batches} gin fizz: lo que va detrás de la barra",
          "html": "<p>Para {ex_batches} gin fizz, prepare {ex_gin} ml de ginebra, {ex_lemon_juice} ml de zumo de limón, {ex_cane_syrup} ml de jarabe de caña y {ex_dose} ml de VERY AQUAFABA. Si usa polvo, reconstituya {ex_powder} g con {ex_water} ml de agua antes del servicio.</p>\n<p>La tónica queda fuera del pre-batch y fuera de la calculadora, porque el <a href=\"{guide_href}\">gin fizz se completa en el vaso</a>. Agite cada copa, cuélela en el highball y complétela según el servicio de la casa, en el orden que marca la <a href=\"{process_href}\">ficha de proceso del gin fizz</a>.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Cuánta aquafaba necesito para un gin fizz?",
          "a": "{dose} ml de VERY AQUAFABA líquida, o {powder} g de polvo con {water} ml de agua."
        },
        {
          "q": "¿Por qué la tónica no está en la calculadora?",
          "a": "Va encima de cada copa después del colado, así que la cantidad depende del vaso. Todo lo que va en la coctelera está en la tabla."
        },
        {
          "q": "¿Cuánta ginebra para {ex_batches} gin fizz?",
          "a": "{ex_gin} ml de ginebra, con {ex_lemon_juice} ml de zumo de limón, {ex_cane_syrup} ml de jarabe de caña y {ex_dose} ml de aquafaba."
        },
        {
          "q": "¿Qué envase conviene a un bar que vende gin fizz todas las noches?",
          "a": "Un Tetrapak de 1 L: da {drinks_1l} copas y se usa en {opened_days} días una vez abierto. El bag-in-box de 10 L ({drinks_10l} copas) conviene a locales de mucho volumen o a varios bares que comparten un envase."
        }
      ]
    },
    "white-lady": {
      "title": "Calculadora de aquafaba para white lady | VERY AQUAFABA",
      "h1": "¿Cuánta aquafaba por white lady? Calculadora de cantidades",
      "description": "Calcule la VERY AQUAFABA, la ginebra, el triple seco, el limón y el jarabe de caña para cualquier número de white ladies, del Tetrapak o de la bolsa.",
      "lead": "Indique cuántos white ladies piensa servir y la calculadora le calcula la ginebra, el triple seco, el zumo de limón, el jarabe de caña y la VERY AQUAFABA, en líquido o en polvo. Con dos destilados en la coctelera, mire las dos botellas: {ex_batches} white ladies llevan {ex_gin} ml de ginebra y {ex_triple_sec} ml de triple seco.",
      "sections": [
        {
          "id": "spirits",
          "title": "La ginebra se gasta el doble de rápido que el triple seco",
          "html": "<p>Cada white lady usa {gin} ml de ginebra y {triple_sec} ml de triple seco, así que la ginebra se acaba el doble de rápido. El limón, el jarabe y la aquafaba escalan en la misma línea recta. El agitado sigue siendo copa a copa, con {ice} cubitos de hielo para el segundo.</p>"
        },
        {
          "id": "packs",
          "title": "Elija el envase de aquafaba según el número de invitados",
          "html": "<ul>\n<li><strong>Tetrapak de 1 L:</strong> {drinks_1l} white ladies.</li>\n<li><strong>Bag-in-box de 10 L:</strong> {drinks_10l} white ladies.</li>\n<li><strong>Bolsa de 200 g:</strong> {drinks_200g} white ladies.</li>\n<li><strong>Bolsa de 3 kg:</strong> {drinks_3kg} white ladies.</li>\n</ul>\n<p>Un envase de líquido abierto se conserva en la nevera, entre {opened_temp} °C, y se usa en {opened_days} días. Una bolsa abierta, seca y cerrada, se conserva hasta su fecha de consumo preferente.</p>"
        },
        {
          "id": "example",
          "title": "{ex_batches} white ladies: las cifras de una boda",
          "html": "<p>Para {ex_batches} white ladies, prepare {ex_gin} ml de ginebra, {ex_triple_sec} ml de triple seco, {ex_lemon_juice} ml de zumo de limón, {ex_cane_syrup} ml de jarabe de caña y {ex_dose} ml de VERY AQUAFABA. Un Tetrapak de 1 L cubre la aquafaba y le sobran {ex_left_1l} ml. Con polvo, reconstituya {ex_powder} g con {ex_water} ml de agua antes del servicio.</p>\n<p>El pre-batch le ahorra tiempo de medición, pero no la técnica final. Cada copa sigue necesitando <a href=\"{guide_href}\">el dry shake antes del hielo</a> si las flores han de quedarse sobre la espuma, y la <a href=\"{process_href}\">ficha de proceso del white lady</a> tiene los controles de cada paso.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Cuánta aquafaba necesito para un white lady?",
          "a": "{dose} ml de VERY AQUAFABA líquida, o {powder} g de polvo con {water} ml de agua."
        },
        {
          "q": "¿Cuánta ginebra y cuánto triple seco para {ex_batches} white ladies?",
          "a": "{ex_gin} ml de ginebra y {ex_triple_sec} ml de triple seco, con {ex_lemon_juice} ml de zumo de limón, {ex_cane_syrup} ml de jarabe de caña y {ex_dose} ml de aquafaba."
        },
        {
          "q": "¿La calculadora cuenta el hielo?",
          "a": "No, solo lo que va en la coctelera. Cuente {ice} cubitos de hielo por copa para el segundo agitado."
        },
        {
          "q": "¿Qué envase conviene para un white lady en la carta del fin de semana?",
          "a": "El polvo: una bolsa de 200 g da {drinks_200g} copas y, una vez abierta, se conserva seca y cerrada hasta la fecha de consumo preferente de la bolsa."
        }
      ]
    },
    "la-rosee": {
      "title": "Calculadora de aquafaba para La Rosée | VERY AQUAFABA",
      "h1": "¿Cuánta aquafaba por La Rosée? Calculadora de cantidades",
      "description": "Escale La Rosée con VERY AQUAFABA: aquafaba, vodka, licor de bergamota, limón, jarabe de frambuesa y gotas de azahar para las copas que necesite.",
      "lead": "Indique a la calculadora cuántas copas de La Rosée tiene previstas y le calcula el vodka, el licor de bergamota, el zumo de limón, el jarabe de frambuesa, el agua de azahar y la VERY AQUAFABA, en líquido o en polvo. Las gotas también escalan: {ex_batches} copas necesitan {ex_orange_blossom} gotas de agua de azahar.",
      "sections": [
        {
          "id": "drops",
          "title": "La medida en gotas también escala",
          "html": "<p>Las gotas parecen poca cosa hasta que se multiplican las comandas. {ex_batches} La Rosée necesitan {ex_orange_blossom} gotas, y la calculadora lleva esa cuenta junto a las medidas más grandes. Al planificar el puesto, añada {ice} cubitos de hielo por copa para el segundo agitado.</p>"
        },
        {
          "id": "packs",
          "title": "El tamaño del envase sigue al número de copas",
          "html": "<ul>\n<li><strong>Tetrapak de 1 L:</strong> {drinks_1l} copas, que se usan en {opened_days} días una vez abierto.</li>\n<li><strong>Bag-in-box de 10 L:</strong> {drinks_10l} copas, para locales de mucho volumen o varios bares que comparten un envase.</li>\n<li><strong>Bolsa de 200 g:</strong> {drinks_200g} copas, seca y cerrada hasta la fecha de consumo preferente una vez abierta.</li>\n<li><strong>Bolsa de 3 kg:</strong> {drinks_3kg} copas.</li>\n</ul>"
        },
        {
          "id": "example",
          "title": "{ex_batches} La Rosée: todas las medidas en un solo sitio",
          "html": "<p>Para {ex_batches} copas, prepare {ex_vodka} ml de vodka, {ex_bergamot_liqueur} ml de licor de bergamota, {ex_lemon_juice} ml de zumo de limón, {ex_raspberry_syrup} ml de jarabe de frambuesa, {ex_orange_blossom} gotas de agua de azahar y {ex_dose} ml de VERY AQUAFABA. Con polvo, reconstituya {ex_powder} g con {ex_water} ml de agua.</p>\n<p>Prepare en pre-batch el vodka, el licor, el limón, la frambuesa y el agua de azahar antes del servicio. Mantenga la aquafaba aparte para que cada copa tenga <a href=\"{guide_href}\">su propio dry shake</a>, y la <a href=\"{process_href}\">ficha de proceso de La Rosée</a> muestra cómo debe verse el cóctel en cada paso.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Cuánta agua de azahar para {ex_batches} La Rosée?",
          "a": "{ex_orange_blossom} gotas, a razón de {orange_blossom} gotas por copa."
        },
        {
          "q": "¿Cuánta aquafaba necesito para una La Rosée?",
          "a": "{dose} ml de VERY AQUAFABA líquida, o {powder} g de polvo con {water} ml de agua."
        },
        {
          "q": "¿Cuánto vodka y cuánto jarabe de frambuesa para {ex_batches} copas?",
          "a": "{ex_vodka} ml de vodka y {ex_raspberry_syrup} ml de jarabe de frambuesa, con {ex_bergamot_liqueur} ml de licor de bergamota, {ex_lemon_juice} ml de zumo de limón y {ex_dose} ml de aquafaba."
        },
        {
          "q": "¿Qué envase conviene para La Rosée como sugerencia ocasional?",
          "a": "El polvo: una bolsa de 200 g da {drinks_200g} copas y, una vez abierta, se conserva seca y cerrada hasta la fecha de consumo preferente de la bolsa."
        }
      ]
    },
    "the-sunset": {
      "title": "Calculadora de aquafaba para The Sunset | VERY AQUAFABA",
      "h1": "¿Cuánta aquafaba por Sunset? Calculadora de cantidades",
      "description": "Calcule la VERY AQUAFABA, el ron, el amaretto, el limón y el jarabe de vainilla y haba tonka para cualquier número de Sunsets, del Tetrapak o de la bolsa.",
      "lead": "Indique el número de Sunsets que piensa servir y la calculadora le calcula el ron, el amaretto, el zumo de limón, el jarabe de vainilla y haba tonka y la VERY AQUAFABA, en líquido o en polvo. Hasta las medidas pequeñas cuentan: {ex_batches} Sunsets llevan {ex_amaretto} ml de amaretto y {ex_vanilla_tonka_syrup} ml de jarabe.",
      "sections": [
        {
          "id": "small",
          "title": "Las medidas pequeñas son las que antes suman",
          "html": "<p>Cuando llega a {ex_batches} Sunsets, el amaretto ya suma {ex_amaretto} ml y el jarabe de vainilla y haba tonka, {ex_vanilla_tonka_syrup} ml. La ginger beer queda fuera de la tabla porque completa cada highball después del colado y depende de su vaso. Añada {ice} cubitos de hielo por copa para el segundo agitado.</p>"
        },
        {
          "id": "packs",
          "title": "Ajuste el envase de aquafaba al ritmo de la terraza",
          "html": "<p>Un Tetrapak de 1 L da {drinks_1l} Sunsets y un bag-in-box de 10 L, {drinks_10l}, el tamaño para locales de mucho volumen o varios bares que comparten un envase. Cualquiera de los dos, una vez abierto, se conserva en la nevera entre {opened_temp} °C y se usa en {opened_days} días. En las bolsas, la de 200 g da {drinks_200g} Sunsets y la de 3 kg, {drinks_3kg}, y una bolsa abierta, seca y cerrada, se conserva hasta su fecha de consumo preferente.</p>"
        },
        {
          "id": "example",
          "title": "{ex_batches} Sunsets: la base antes de que llegue el primer cliente",
          "html": "<p>Para {ex_batches} Sunsets, prepare en pre-batch {ex_rum} ml de ron, {ex_amaretto} ml de amaretto, {ex_lemon_juice} ml de zumo de limón y {ex_vanilla_tonka_syrup} ml de jarabe de vainilla y haba tonka. Tenga al lado {ex_dose} ml de VERY AQUAFABA en frío, o reconstituya {ex_powder} g de polvo con {ex_water} ml de agua.</p>\n<p>Así el servicio queda en una medida de base, la aquafaba, dos agitados y la ginger beer en el vaso. Deje siempre ese último paso fuera de la coctelera: <a href=\"{guide_href}\">monte The Sunset</a> en ese orden, con la <a href=\"{process_href}\">ficha de proceso del Sunset</a> en el puesto para los controles.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Cuánta aquafaba necesito para un Sunset?",
          "a": "{dose} ml de VERY AQUAFABA líquida, o {powder} g de polvo con {water} ml de agua."
        },
        {
          "q": "¿Cuánta ginger beer necesito?",
          "a": "La ginger beer completa cada highball después del colado, sin una medida fija, así que depende de su vaso. La calculadora cubre todo lo que va en la coctelera."
        },
        {
          "q": "¿Cuánto ron y cuánto amaretto para {ex_batches} Sunsets?",
          "a": "{ex_rum} ml de ron y {ex_amaretto} ml de amaretto, con {ex_lemon_juice} ml de zumo de limón, {ex_vanilla_tonka_syrup} ml de jarabe de vainilla y haba tonka y {ex_dose} ml de aquafaba."
        },
        {
          "q": "¿Qué envase conviene a un bar que sirve Sunsets todos los días?",
          "a": "Un Tetrapak de 1 L ({drinks_1l} copas) si sirve esa cantidad en {opened_days} días desde que lo abre, conservado en la nevera entre {opened_temp} °C. El bag-in-box de 10 L ({drinks_10l} copas) conviene a locales de mucho volumen o a varios bares que comparten un envase."
        }
      ]
    }
  },
  "process": {
    "pisco-sour": {
      "title": "Ficha de proceso del pisco sour con aquafaba | VERY AQUAFABA",
      "h1": "Cómo agitar un pisco sour con aquafaba: la ficha paso a paso",
      "description": "El pisco sour con aquafaba en una sola hoja: montaje, dry shake, agitado con hielo, colado y decoración, con qué revisar en cada paso y las soluciones.",
      "lead": "Un buen pisco sour tiene un ritmo muy concreto: montar, dry shake, hielo, segundo agitado, colar. Cuando ese ritmo se pierde, se ve enseguida en la espuma. Esta ficha reúne los cinco pasos con los que trabajar, junto con las señales que hay que mirar cuando la espuma empieza a salir más fina de lo que debería.",
      "powderNote": "Polvo: para una copa, {powder} g de polvo VERY AQUAFABA + {water} ml de agua, reconstituidos antes del servicio y en frío.",
      "steps": [
        {
          "step": "Montar",
          "reference": "{pisco} ml de pisco, {lime_juice} ml de lima, {cane_syrup} ml de jarabe, {dose} ml de VERY AQUAFABA, fría"
        },
        {
          "step": "Dry shake",
          "reference": "Con energía, sin hielo: el líquido queda pálido y espeso"
        },
        {
          "step": "Con hielo",
          "reference": "{ice} cubitos, segundo agitado: la coctelera se escarcha por fuera"
        },
        {
          "step": "Colar",
          "reference": "En un vaso old fashioned: la espuma sube y queda firme"
        },
        {
          "step": "Decorar",
          "reference": "Una rodaja de limón deshidratado sobre la espuma"
        }
      ],
      "checks": [
        {
          "see": "Espuma fina",
          "check": "El hielo entró desde el principio",
          "fix": "Primero el dry shake, después el hielo"
        },
        {
          "see": "Espuma lenta y floja",
          "check": "Aquafaba a temperatura ambiente",
          "fix": "Mantenerla en frío hasta el agitado"
        },
        {
          "see": "Sin altura a mitad de servicio",
          "check": "Se añadió aquafaba al pre-batch",
          "fix": "Solo la base en el pre-batch, la aquafaba copa a copa"
        },
        {
          "see": "La espuma baja antes de llegar al cliente",
          "check": "La copa esperó en el pase",
          "fix": "Agitar al momento y servir de inmediato"
        }
      ],
      "sections": [
        {
          "id": "use",
          "title": "Cuando un pisco sour sale plano",
          "html": "<p>Guarde la ficha con las recetas de la barra, junto al <a href=\"{guide_href}\">método del pisco sour</a>. Cuando una espuma sale fina o baja pronto, compare la copa con los cinco pasos en orden. Empiece por dos comprobaciones sencillas: ¿estaba fría la aquafaba?, ¿entró el hielo solo después del dry shake?</p>"
        },
        {
          "id": "before",
          "title": "Prepare el puesto antes de la primera comanda",
          "html": "<ul>\n<li><strong>Aquafaba fría.</strong> El envase vive en la nevera, y uno abierto se usa en {opened_days} días, conservado entre {opened_temp} °C.</li>\n<li><strong>Polvo reconstituido.</strong> Si trabaja con polvo, reconstituya lo que necesita la noche y enfríelo.</li>\n<li><strong>La fecha de apertura en el envase.</strong> Escríbala en el Tetrapak en cuanto lo abra.</li>\n<li><strong>La base en pre-batch.</strong> Pisco, lima y jarabe en una botella. La aquafaba queda aparte.</li>\n</ul>"
        },
        {
          "id": "signs",
          "title": "Lea el cóctel sobre la marcha",
          "html": "<p>Después del dry shake, el líquido se ve pálido y espeso, casi como un batido. Después del agitado con hielo, la coctelera está escarchada por fuera. En el vaso, la espuma sube mientras se asienta y queda lo bastante firme para sostener la rodaja de limón deshidratado. Si falta una de estas señales, la tabla de controles de arriba le indica qué paso corregir. Para planificar una noche completa, la <a href=\"{calculator_href}\">calculadora de cantidades del pisco sour</a> le da todas las cantidades para el número de copas que espera.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Por qué agito primero sin hielo?",
          "a": "El dry shake forma la espuma. Con hielo en la coctelera desde el principio, el cóctel se enfría y se diluye antes de que se forme la espuma, y la espuma sale fina."
        },
        {
          "q": "¿Cuánto dura un envase abierto en la barra?",
          "a": "El líquido abierto se conserva en la nevera, entre {opened_temp} °C, y se usa en {opened_days} días. Escriba la fecha de apertura en el Tetrapak."
        },
        {
          "q": "¿El polvo sigue la misma ficha?",
          "a": "Sí. Reconstituya {powder} g de polvo con {water} ml de agua por copa antes del servicio, enfríelo y siga los mismos cinco pasos."
        },
        {
          "q": "¿Puedo añadir la aquafaba a mi pre-batch?",
          "a": "No. Prepare en pre-batch el pisco, la lima y el jarabe, y añada la aquafaba a cada coctelera al agitar, copa a copa."
        }
      ]
    },
    "amaretto-sour": {
      "title": "Ficha del amaretto sour con aquafaba | VERY AQUAFABA",
      "h1": "Cómo agitar un amaretto sour con aquafaba: la ficha paso a paso",
      "description": "El amaretto sour con aquafaba en una sola hoja: montaje, dry shake, agitado con hielo, colado y decoración, con qué revisar cuando la espuma queda plana.",
      "lead": "Un amaretto sour no disimula bien una espuma débil. Sobre ese cuerpo rico y ambarino, una espuma blanda o que se adelgaza se nota en cuanto se cuela el cóctel. Esta ficha mantiene el montaje igual de una copa a otra y le da una forma rápida de encontrar el problema cuando el cóctel no sale del puesto como debería.",
      "powderNote": "Polvo: para una copa, {powder} g de polvo VERY AQUAFABA + {water} ml de agua, reconstituidos antes del servicio y en frío.",
      "steps": [
        {
          "step": "Montar",
          "reference": "{amaretto} ml de amaretto, {lemon_juice} ml de limón, {vanilla_syrup} ml de jarabe de vainilla, {dose} ml de VERY AQUAFABA, fría"
        },
        {
          "step": "Dry shake",
          "reference": "Con energía, sin hielo: el líquido queda pálido y espeso"
        },
        {
          "step": "Con hielo",
          "reference": "{ice} cubitos, segundo agitado hasta que la coctelera se escarche"
        },
        {
          "step": "Colar",
          "reference": "En un vaso old fashioned, y servir de inmediato"
        },
        {
          "step": "Decorar",
          "reference": "Una rodaja de limón deshidratado sobre la espuma"
        }
      ],
      "checks": [
        {
          "see": "Espuma fina desde la primera copa",
          "check": "El hielo entró antes del dry shake",
          "fix": "Primero el dry shake, después el hielo"
        },
        {
          "see": "La espuma sube despacio y queda floja",
          "check": "Aquafaba olvidada a temperatura ambiente",
          "fix": "Mantener el envase en la nevera hasta el agitado"
        },
        {
          "see": "Sin altura más tarde en la noche",
          "check": "Se añadió aquafaba al pre-batch de amaretto y limón",
          "fix": "Solo el amaretto, el limón y el jarabe en el pre-batch"
        },
        {
          "see": "Plana cuando llega a la mesa",
          "check": "La copa esperó en el pase",
          "fix": "Agitar al momento y servir de inmediato"
        }
      ],
      "sections": [
        {
          "id": "use",
          "title": "Cómo rastrear una espuma débil en un amaretto sour",
          "html": "<p>Guárdela con las recetas de la barra, junto al <a href=\"{guide_href}\">método del amaretto sour</a>. Va del montaje a la rodaja de limón deshidratado en el vaso old fashioned, así que cuando una espuma sale débil puede recorrer los cinco pasos hacia atrás y encontrar el que falló.</p>"
        },
        {
          "id": "before",
          "title": "Prepare el puesto antes de la primera comanda",
          "html": "<ul>\n<li><strong>El pre-batch.</strong> Amaretto, limón y jarabe de vainilla en una botella, la aquafaba aparte.</li>\n<li><strong>La aquafaba.</strong> Fría, y un envase abierto se usa en {opened_days} días, conservado entre {opened_temp} °C.</li>\n<li><strong>El polvo, si lo usa.</strong> Reconstituido para la noche y guardado en la nevera.</li>\n</ul>"
        },
        {
          "id": "signs",
          "title": "Lo que debe ver antes de servirlo",
          "html": "<p>Después del dry shake, el líquido está pálido y espeso. Después del agitado con hielo, la coctelera se escarcha. En el vaso old fashioned, la espuma queda firme sobre el amaretto y sostiene la rodaja de limón deshidratado. Si la espuma está fina o floja, la tabla de controles de arriba le indica qué paso corregir. Para planificar una noche completa, use la <a href=\"{calculator_href}\">calculadora de cantidades del amaretto sour</a>.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿En qué vaso cuelo un amaretto sour?",
          "a": "En un vaso old fashioned. La decoración que sigue al colado es una rodaja de limón deshidratado sobre la espuma."
        },
        {
          "q": "¿Por qué mi amaretto sour pierde la espuma?",
          "a": "Normalmente el hielo entró antes del dry shake, la aquafaba estaba templada o la copa esperó en el pase. Los controles de esta ficha cubren las tres causas."
        },
        {
          "q": "¿Puedo usar el polvo para amaretto sours?",
          "a": "Sí. Reconstituya {powder} g de polvo con {water} ml de agua por copa antes del servicio y manténgalo en frío."
        },
        {
          "q": "¿La aquafaba puede ir en el pre-batch de amaretto y limón?",
          "a": "No. Añádala a cada coctelera al agitar, copa a copa."
        }
      ]
    },
    "gin-fizz": {
      "title": "Ficha de proceso del gin fizz con aquafaba | VERY AQUAFABA",
      "h1": "Cómo montar un gin fizz con aquafaba: la ficha paso a paso",
      "description": "El gin fizz con aquafaba en una sola hoja: montaje, dry shake, agitado con hielo, colado, tónica y decoración, con los controles para una espuma fina.",
      "lead": "El gin fizz es sencillo hasta los últimos segundos. Puede formar una buena espuma en la coctelera y aun así perderla si la tónica entra en el momento equivocado. Esta ficha mantiene los seis pasos en el orden correcto, del dry shake al completado, con los controles para cuando el cóctel llega al highball sin la altura que esperaba.",
      "powderNote": "Polvo: para una copa, {powder} g de polvo VERY AQUAFABA + {water} ml de agua, reconstituidos antes del servicio y en frío.",
      "steps": [
        {
          "step": "Montar",
          "reference": "{gin} ml de ginebra, {lemon_juice} ml de limón, {cane_syrup} ml de jarabe de caña, {dose} ml de VERY AQUAFABA, fría"
        },
        {
          "step": "Dry shake",
          "reference": "Con energía, sin hielo: aquí se forma la espuma"
        },
        {
          "step": "Con hielo",
          "reference": "{ice} cubitos, segundo agitado para enfriar"
        },
        {
          "step": "Colar",
          "reference": "En un vaso highball"
        },
        {
          "step": "Completar",
          "reference": "Tónica, vertida encima, nunca agitada"
        },
        {
          "step": "Decorar",
          "reference": "Una rodaja de limón deshidratado sobre la espuma"
        }
      ],
      "checks": [
        {
          "see": "Espuma fina antes de completar",
          "check": "El hielo entró antes del dry shake",
          "fix": "Primero el dry shake, después el hielo"
        },
        {
          "see": "Espuma floja",
          "check": "Aquafaba a temperatura ambiente",
          "fix": "Mantenerla en frío hasta el agitado"
        },
        {
          "see": "El cóctel largo sin espuma",
          "check": "La tónica entró en la coctelera",
          "fix": "Primero colar, después completar con tónica en el vaso"
        },
        {
          "see": "Sin espuma al llegar a la mesa",
          "check": "La copa esperó en el pase",
          "fix": "Agitar, completar y servir de inmediato"
        }
      ],
      "sections": [
        {
          "id": "use",
          "title": "Cuando un gin fizz pierde la espuma",
          "html": "<p>Téngala donde se montan los highballs, con el <a href=\"{guide_href}\">método del gin fizz</a> en el libro de barra. Si el cóctel llega al vaso sin una buena espuma, revise primero el orden de los agitados. Si la espuma desaparece después, compruebe que la tónica entró en el vaso y no en la coctelera.</p>"
        },
        {
          "id": "before",
          "title": "Prepare el puesto antes de la primera comanda",
          "html": "<ul>\n<li><strong>Base en pre-batch.</strong> Ginebra, limón y jarabe de caña en una botella. La aquafaba y la tónica quedan aparte.</li>\n<li><strong>Aquafaba fría.</strong> Un envase abierto se conserva en la nevera, entre {opened_temp} °C, y se usa en {opened_days} días.</li>\n<li><strong>Highballs listos.</strong> El cóctel pasa directamente del colado al completado.</li>\n</ul>"
        },
        {
          "id": "signs",
          "title": "Lo que el vaso le debe decir",
          "html": "<p>Después del dry shake, el líquido está pálido y espeso. Después del agitado con hielo, la coctelera se escarcha. Colado en el highball, el cóctel lleva su espuma. La tónica lo alarga por debajo y el limón deshidratado queda encima. La <a href=\"{calculator_href}\">calculadora de cantidades del gin fizz</a> le calcula la ginebra, el limón, el jarabe y la aquafaba de la noche.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Cuándo entra la tónica en un gin fizz?",
          "a": "Después del colado, vertida en el highball sobre el cóctel. Nunca va en la coctelera."
        },
        {
          "q": "¿Por qué mi gin fizz queda plano?",
          "a": "Revise el orden: primero el dry shake, después el hielo, después el colado y por último la tónica. Una aquafaba templada o una copa olvidada en el pase también pierden la espuma."
        },
        {
          "q": "¿El polvo sirve para el gin fizz?",
          "a": "Sí. Reconstituya {powder} g de polvo con {water} ml de agua por copa antes del servicio y manténgalo en frío."
        },
        {
          "q": "¿Puedo preparar gin fizz en pre-batch?",
          "a": "Prepare en pre-batch la ginebra, el limón y el jarabe. La aquafaba entra al agitar y la tónica, en el vaso."
        }
      ]
    },
    "white-lady": {
      "title": "Ficha de proceso del white lady con aquafaba | VERY AQUAFABA",
      "h1": "Cómo agitar un white lady con aquafaba: la ficha paso a paso",
      "description": "El white lady con aquafaba en una sola hoja: montaje, dry shake, agitado con hielo, colado en copa de pie y decoración, con los controles de la espuma.",
      "lead": "La decoración lo dice todo. Si las flores secas quedan bien posadas sobre la espuma, el cóctel ha hecho su trabajo. Si se hunden, algo falló antes en el montaje. Esta ficha le da un método de cinco pasos y los controles que hacer cuando el white lady pierde el acabado firme que necesita.",
      "powderNote": "Polvo: para una copa, {powder} g de polvo VERY AQUAFABA + {water} ml de agua, reconstituidos antes del servicio y en frío.",
      "steps": [
        {
          "step": "Montar",
          "reference": "{gin} ml de ginebra, {triple_sec} ml de triple seco, {lemon_juice} ml de limón, {cane_syrup} ml de jarabe de caña, {dose} ml de VERY AQUAFABA, fría"
        },
        {
          "step": "Dry shake",
          "reference": "Con energía, sin hielo: el líquido queda pálido y espeso"
        },
        {
          "step": "Con hielo",
          "reference": "{ice} cubitos, segundo agitado hasta que la coctelera se escarche"
        },
        {
          "step": "Colar",
          "reference": "En una copa de cóctel o de margarita, sin hielo en la copa"
        },
        {
          "step": "Decorar",
          "reference": "Unas flores secas sobre la espuma"
        }
      ],
      "checks": [
        {
          "see": "Las flores se hunden en el cóctel",
          "check": "El hielo entró antes del dry shake",
          "fix": "Primero el dry shake, después el hielo"
        },
        {
          "see": "Espuma lenta y floja",
          "check": "Aquafaba a temperatura ambiente",
          "fix": "Mantenerla en frío hasta el agitado"
        },
        {
          "see": "Sin altura a mitad de servicio",
          "check": "Se añadió aquafaba al pre-batch",
          "fix": "Solo la ginebra, el triple seco, el limón y el jarabe en el pre-batch"
        },
        {
          "see": "La espuma baja antes de llegar al cliente",
          "check": "La copa esperó en el pase",
          "fix": "Agitar al momento y decorar enseguida"
        }
      ],
      "sections": [
        {
          "id": "use",
          "title": "Cuando la espuma no sostiene las flores",
          "html": "<p>Guárdela junto a la cristalería o en el libro de barra, al lado del <a href=\"{guide_href}\">método del white lady</a>. Si las flores se hunden, recorra el camino desde la copa hacia atrás: revise la espuma, después el segundo agitado y por último si el dry shake se hizo antes de que entrara el hielo.</p>"
        },
        {
          "id": "before",
          "title": "Prepare el puesto antes de la primera comanda",
          "html": "<ul>\n<li><strong>El pre-batch.</strong> Ginebra, triple seco, limón y jarabe en una botella, la aquafaba aparte.</li>\n<li><strong>La aquafaba.</strong> En la nevera, y un envase abierto se usa en {opened_days} días, conservado entre {opened_temp} °C.</li>\n<li><strong>Las copas.</strong> Copas de cóctel o de margarita listas, y las flores secas a mano.</li>\n<li><strong>El polvo, si lo usa.</strong> Reconstituido para la noche y en frío.</li>\n</ul>"
        },
        {
          "id": "signs",
          "title": "Lo que la copa le debe decir",
          "html": "<p>Después del dry shake, el líquido está pálido y espeso, casi como un batido. Después del agitado con hielo, la coctelera está escarchada por fuera. En la copa, la espuma queda plana y lo bastante firme para sostener las flores encima. Si falta una de estas señales, la tabla de controles de arriba le indica qué paso corregir. La <a href=\"{calculator_href}\">calculadora de cantidades del white lady</a> le calcula las cantidades de una noche completa.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Por qué se hunden las flores secas?",
          "a": "La espuma es demasiado fina para sostenerlas, normalmente porque el hielo entró antes del dry shake. Agite primero sin hielo y después con hielo."
        },
        {
          "q": "¿El white lady se sirve con hielo?",
          "a": "No. Se cuela en una copa de cóctel o de margarita, sin hielo en la copa."
        },
        {
          "q": "¿El polvo sigue la misma ficha?",
          "a": "Sí. Reconstituya {powder} g de polvo con {water} ml de agua por copa antes del servicio, enfríelo y siga los mismos cinco pasos."
        },
        {
          "q": "¿Puedo añadir la aquafaba al pre-batch de ginebra y triple seco?",
          "a": "No. Añádala a cada coctelera al agitar, copa a copa."
        }
      ]
    },
    "la-rosee": {
      "title": "Ficha de proceso de La Rosée con aquafaba | VERY AQUAFABA",
      "h1": "Cómo agitar La Rosée con aquafaba: la ficha paso a paso",
      "description": "La Rosée en una sola hoja: montaje con {orange_blossom} gotas de agua de azahar, dry shake, agitado con hielo, colado en coupe y decoración con menta.",
      "lead": "La Rosée avisa enseguida cuando algo no va bien. El rosa empieza a asomar a través de una espuma fina, la menta se hunde o el azahar se impone demasiado. Esta ficha reúne los cinco pasos del cóctel en un solo sitio y le da una forma rápida de ver qué falló antes de que la siguiente coupe salga de la barra.",
      "powderNote": "Polvo: para una copa, {powder} g de polvo VERY AQUAFABA + {water} ml de agua, reconstituidos antes del servicio y en frío.",
      "steps": [
        {
          "step": "Montar",
          "reference": "{vodka} ml de vodka, {bergamot_liqueur} ml de licor de bergamota, {lemon_juice} ml de limón, {raspberry_syrup} ml de jarabe de frambuesa, {orange_blossom} gotas de agua de azahar, {dose} ml de VERY AQUAFABA, fría"
        },
        {
          "step": "Dry shake",
          "reference": "Con energía, sin hielo: aquí se forma la espuma"
        },
        {
          "step": "Con hielo",
          "reference": "{ice} cubitos, segundo agitado para enfriar"
        },
        {
          "step": "Colar",
          "reference": "En una copa coupe: espuma pálida sobre un cóctel rosa"
        },
        {
          "step": "Decorar",
          "reference": "Una ramita de menta sobre la espuma"
        }
      ],
      "checks": [
        {
          "see": "El rosa asoma a través de la espuma",
          "check": "El hielo entró antes del dry shake",
          "fix": "Primero el dry shake, después el hielo"
        },
        {
          "see": "Espuma floja",
          "check": "Aquafaba a temperatura ambiente",
          "fix": "Mantenerla en frío hasta el agitado"
        },
        {
          "see": "El azahar se impone",
          "check": "Entraron más de {orange_blossom} gotas",
          "fix": "Medir con un frasco cuentagotas"
        },
        {
          "see": "La menta se hunde antes de llegar a la mesa",
          "check": "La copa esperó en el pase",
          "fix": "Agitar al momento y servir de inmediato"
        }
      ],
      "sections": [
        {
          "id": "use",
          "title": "Cuando el rosa asoma",
          "html": "<p>Téngala junto al puesto de las coupes, con el <a href=\"{guide_href}\">método de La Rosée</a>. Si el rosa empieza a asomar a través de la espuma, use la ficha para rastrear el problema hacia atrás, por el colado, el segundo agitado y el dry shake, antes de tocar la receta.</p>"
        },
        {
          "id": "before",
          "title": "Prepare el puesto antes de la primera comanda",
          "html": "<ul>\n<li><strong>Base en pre-batch.</strong> Vodka, licor de bergamota, limón, jarabe de frambuesa y agua de azahar en una botella. La aquafaba queda aparte.</li>\n<li><strong>Frasco cuentagotas.</strong> Si el agua de azahar entra copa a copa, téngala en un frasco cuentagotas en el puesto.</li>\n<li><strong>Aquafaba fría.</strong> Un envase abierto se conserva entre {opened_temp} °C y se usa en {opened_days} días.</li>\n<li><strong>Coupes y menta listas.</strong> El cóctel pasa directamente del colado a la decoración.</li>\n</ul>"
        },
        {
          "id": "signs",
          "title": "Lo que debe ver en la coupe",
          "html": "<p>Después del dry shake, el líquido está rosa pálido y espeso. Después del agitado con hielo, la coctelera se escarcha. En la coupe, una espuma pálida se asienta sobre el cóctel rosa con una línea clara entre los dos, y la menta queda encima sin hundirse. La <a href=\"{calculator_href}\">calculadora de cantidades de La Rosée</a> le calcula el pre-batch, gotas incluidas.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿Por qué se ve el rosa a través de la espuma?",
          "a": "La espuma es fina. La causa habitual es el hielo en la coctelera antes del dry shake. Una aquafaba templada también da una espuma floja."
        },
        {
          "q": "¿El agua de azahar puede ir en el pre-batch?",
          "a": "Sí, a razón de {orange_blossom} gotas por copa, con el vodka, el licor de bergamota, el limón y el jarabe de frambuesa. La aquafaba queda fuera del pre-batch."
        },
        {
          "q": "¿El polvo sirve para La Rosée?",
          "a": "Sí. Reconstituya {powder} g de polvo con {water} ml de agua por copa antes del servicio y manténgalo en frío."
        },
        {
          "q": "¿Qué copa y qué decoración lleva La Rosée?",
          "a": "Una copa coupe y una ramita de menta sobre la espuma."
        }
      ]
    },
    "the-sunset": {
      "title": "Ficha de proceso de The Sunset con aquafaba | VERY AQUAFABA",
      "h1": "Cómo montar The Sunset con aquafaba: la ficha paso a paso",
      "description": "The Sunset en una sola hoja: montaje, dry shake, agitado con hielo, colado en highball, ginger beer y decoración, con los controles de la espuma.",
      "lead": "The Sunset tiene un relevo decisivo: el cóctel sale de la coctelera y después la ginger beer toma el control en el vaso. Si ese orden se confunde, la espuma suele ser lo primero que sufre. Esta ficha mantiene los seis pasos en orden y le da los controles para cuando el cóctel sale plano, blando o con la espuma hundiéndose.",
      "powderNote": "Polvo: para una copa, {powder} g de polvo VERY AQUAFABA + {water} ml de agua, reconstituidos antes del servicio y en frío.",
      "steps": [
        {
          "step": "Montar",
          "reference": "{rum} ml de ron, {amaretto} ml de amaretto, {lemon_juice} ml de limón, {vanilla_tonka_syrup} ml de jarabe de vainilla y tonka, {dose} ml de VERY AQUAFABA, fría"
        },
        {
          "step": "Dry shake",
          "reference": "Con energía, sin hielo, hasta que el líquido quede pálido y espeso"
        },
        {
          "step": "Con hielo",
          "reference": "{ice} cubitos, segundo agitado hasta que la coctelera se escarche"
        },
        {
          "step": "Colar",
          "reference": "En un vaso highball, con la espuma ya encima"
        },
        {
          "step": "Completar",
          "reference": "Ginger beer en el vaso, nunca en la coctelera"
        },
        {
          "step": "Decorar",
          "reference": "Unas flores secas esparcidas sobre la espuma"
        }
      ],
      "checks": [
        {
          "see": "Espuma ya fina en el highball",
          "check": "El hielo entró primero",
          "fix": "Agitar sin hielo y después con hielo"
        },
        {
          "see": "La espuma se hunde al entrar la ginger beer",
          "check": "Ginger beer agitada con el resto",
          "fix": "Reservarla para el vaso, después del colado"
        },
        {
          "see": "La espuma sube despacio y queda blanda",
          "check": "Aquafaba fuera de la nevera",
          "fix": "Mantenerla en frío hasta el momento del agitado"
        },
        {
          "see": "Las flores se hunden antes de llegar al cliente",
          "check": "Esperó en el pase",
          "fix": "Completar y servir enseguida"
        }
      ],
      "sections": [
        {
          "id": "use",
          "title": "Cuando The Sunset pierde la espuma",
          "html": "<p>Téngala en el puesto de los highballs, con el <a href=\"{guide_href}\">método de The Sunset</a> en el libro de barra. Si un Sunset llega al cliente sin espuma, revise tres cosas en orden: si el dry shake fue antes del hielo, si la aquafaba estaba fría y si la ginger beer quedó fuera de la coctelera.</p>"
        },
        {
          "id": "before",
          "title": "El puesto antes de abrir",
          "html": "<ul>\n<li><strong>Una botella de base.</strong> Ron, amaretto, limón y jarabe de vainilla y tonka, juntos en pre-batch.</li>\n<li><strong>Dos cosas aparte.</strong> La aquafaba en la nevera, con un envase abierto que se usa en {opened_days} días, conservado entre {opened_temp} °C, y la ginger beer, fría.</li>\n<li><strong>Vasos y decoración.</strong> Highballs y flores secas al alcance del colado.</li>\n</ul>"
        },
        {
          "id": "signs",
          "title": "Lo que debe ver antes de la ginger beer",
          "html": "<p>Pálido y espeso después del dry shake, la coctelera escarchada después del segundo agitado y una espuma blanca sobre el cóctel una vez colado. Después entra la ginger beer por debajo, la espuma sube con ella y se ponen las flores. Para planificar una noche completa, la <a href=\"{calculator_href}\">calculadora de cantidades de The Sunset</a> le calcula la base para cualquier número de copas.</p>"
        }
      ],
      "faq": [
        {
          "q": "¿La ginger beer puede ir en la coctelera?",
          "a": "No. Va en el highball después del colado, una vez formada la espuma."
        },
        {
          "q": "¿Cómo debe verse The Sunset antes de la ginger beer?",
          "a": "Colado en el highball con una espuma blanca ya encima. Después la ginger beer alarga el cóctel por debajo."
        },
        {
          "q": "¿El polvo sirve para The Sunset?",
          "a": "Sí: {powder} g de polvo en {water} ml de agua por copa, reconstituidos antes del servicio y en frío, y después los mismos seis pasos."
        },
        {
          "q": "¿Qué partes de The Sunset puedo preparar en pre-batch?",
          "a": "El ron, el amaretto, el limón y el jarabe de vainilla y tonka. La aquafaba entra al agitar y la ginger beer, en el vaso."
        }
      ]
    }
  }
};
