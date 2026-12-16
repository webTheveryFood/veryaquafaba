// calculator pages: Spanish (full language, 16 December 2026). Written by seo/es-tr/import.mjs from the translated pieces;
// fix a sentence in seo/es-tr/local/ or fixed.json and run the import again, never here.
export default {
  "meringue": {
    "title": "Calculadora de aquafaba para merengue | VERY AQUAFABA",
    "h1": "¿Cuánta aquafaba para merengue? Calculadora de cantidades",
    "description": "Escale la receta de merengue VERY AQUAFABA a las tandas o merengues que necesite: aquafaba líquida, azúcar y su equivalente en polvo y agua.",
    "lead": "Cada tanda de merengue empieza con la misma pregunta: ¿cuánta aquafaba y cuánto azúcar? Indique a la calculadora cuántos merengues necesita y le responde las dos cosas, en líquido o en polvo con su agua, a partir de la receta de VERY AQUAFABA.",
    "example": {
      "batches": 5
    },
    "sections": [
      {
        "id": "scaling",
        "title": "¿Qué cambia con una tanda más grande, y qué no?",
        "html": "<p>La aquafaba, el azúcar, el polvo y el agua escalan en línea recta: el doble de merengues, el doble de cada cosa. Lo mismo el estabilizante opcional, 2 g de crémor tártaro o 1 g de ácido cítrico por tanda, que la calculadora deja fuera porque muchas cocinas no lo usan. Hay tres cosas que no escalan.</p>\n<ul>\n<li>El tiempo de montado. La tanda de referencia llega a picos suaves en {whip} minutos a velocidad alta. Un bol más lleno tarda más en subir, así que juzgue la espuma por los picos, no por el reloj.</li>\n<li>El secado. Las bandejas se secan a {bake} °C sin ventilador durante {bake_time} horas, sea cual sea el tamaño de la tanda. Más merengues son más bandejas, no un horno más caliente.</li>\n<li>La temperatura. La aquafaba entra en el bol a {chill} °C, y el polvo reconstituido se enfría al mismo punto, para una tanda o para diez.</li>\n</ul>\n<p>Monte lo que su bol admite con holgura y forme con la manga cada bol en cuanto esté listo: la espuma de aquafaba pierde volumen si espera mientras se monta el bol siguiente.</p>"
      },
      {
        "id": "packs",
        "title": "¿Cuántas tandas de merengue saldrán de un envase?",
        "html": "<p>Con sus tandas semanales a mano, esto es lo que rinde cada envase.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Envase</th><th scope=\"col\">Tandas</th><th scope=\"col\">Merengues, aprox.</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Envase\">Tetrapak de 1 L de líquido</td><td data-label=\"Tandas\">{batches_1l}</td><td data-label=\"Merengues, aprox.\">{pieces_1l}</td></tr>\n<tr><td data-label=\"Envase\">Bag-in-box de 10 L de líquido</td><td data-label=\"Tandas\">{batches_10l}</td><td data-label=\"Merengues, aprox.\">{pieces_10l}</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 200 g de polvo</td><td data-label=\"Tandas\">{batches_200g}</td><td data-label=\"Merengues, aprox.\">{pieces_200g}</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 3 kg de polvo</td><td data-label=\"Tandas\">{batches_3kg}</td><td data-label=\"Merengues, aprox.\">{pieces_3kg}</td></tr>\n</tbody>\n</table>\n<p>Comprar líquido o polvo es otra cuestión, y depende de cada cuánto llena el horno: un envase de líquido abierto dura {opened_days} días en la nevera, mientras que una bolsa abierta, seca y cerrada, se conserva hasta su fecha de consumo preferente. La <a href=\"{guide_href}\">guía del merengue</a> lo resuelve.</p>"
      },
      {
        "id": "example",
        "title": "Ejemplo: preparar {ex_pieces} merengues con aquafaba",
        "html": "<p>Supongamos que tiene un bufé por delante y necesita {ex_pieces} merengues pequeños. Son {ex_batches} tandas de la receta, y esto es lo que suponen:</p>\n<ul>\n<li>Líquido: {ex_dose} g de VERY AQUAFABA y {ex_sugar} g de azúcar extrafino, en lugar de {ex_eggs} claras de huevo.</li>\n<li>Polvo: {ex_powder} g de polvo reconstituidos con {ex_water} ml de agua, y después los mismos {ex_sugar} g de azúcar.</li>\n<li>Horno: {ex_batches} tandas formadas de 3 a 4 cm llenan varias bandejas, y cada bandeja se seca las {bake_time} horas completas a {bake} °C.</li>\n</ul>\n<p>Montado de una sola vez, ese volumen necesita una batidora planetaria grande. En una batidora de sobremesa, móntelo en {ex_batches} tandas separadas y forme cada una con la manga antes de empezar la siguiente.</p>"
      }
    ],
    "faq": [
      {
        "q": "¿Cuántos merengues salen de una tanda?",
        "a": "{yield} de 3 a 4 cm, con {dose} g de aquafaba y {sugar} g de azúcar. Si los forma más pequeños, salen más. Las cantidades no cambian."
      },
      {
        "q": "¿Cuánta aquafaba sustituye una clara de huevo?",
        "a": "{white_liquid} g de líquido, o {white_powder} g de polvo reconstituidos con {white_water} ml de agua. Una tanda de merengue sustituye {eggs} claras."
      },
      {
        "q": "¿Puedo hacer media tanda?",
        "a": "Sí. {half_dose} g de aquafaba y {half_sugar} g de azúcar dan unos {half_yield} merengues. Un volumen pequeño en un bol grande tarda más en montar, así que use el bol más pequeño de su batidora."
      },
      {
        "q": "¿Una tanda doble necesita el doble de tiempo de montado?",
        "a": "No. Necesita más tiempo que una tanda sencilla, pero no el doble. Monte hasta picos suaves, que en la tanda de referencia tardan {whip} minutos, y solo entonces añada el azúcar."
      },
      {
        "q": "¿Cuánta agua le añado al polvo?",
        "a": "{white_water} ml por cada {white_powder} g de polvo. Para una tanda de merengue son {powder_dose} g de polvo y {water_dose} ml de agua. La calculadora escala los dos."
      },
      {
        "q": "¿De dónde sale la cifra del azúcar?",
        "a": "De nuestra receta de merengue: el mismo peso, {sugar} g de azúcar por {dose} g de aquafaba. El método completo está en la [receta de merengue]({recipe_href})."
      }
    ]
  },
  "chocolate-mousse": {
    "title": "Calculadora de mousse de chocolate | VERY AQUAFABA",
    "h1": "¿Cuánta aquafaba para mousse de chocolate? Calculadora",
    "description": "Escale la receta de mousse de chocolate VERY AQUAFABA a las raciones que necesite: aquafaba líquida, azúcar, chocolate negro y su equivalente en polvo y agua.",
    "lead": "En esta mousse, la aquafaba montada hace el trabajo de las claras y de la nata, así que acertar con su cantidad es la mayor parte del trabajo. Indique a la calculadora cuántas raciones necesita y le da la aquafaba, el chocolate y el azúcar que corresponden, en líquido o en polvo con su agua, a partir de la receta de VERY AQUAFABA.",
    "example": {
      "batches": 5
    },
    "sections": [
      {
        "id": "scaling",
        "title": "¿Qué cambia al escalar la mousse, y qué no?",
        "html": "<p>La aquafaba, el azúcar, el chocolate, el polvo y el agua escalan en línea recta, igual que el estabilizante opcional, 2 g de crémor tártaro o 1 g de ácido cítrico por tanda, que la calculadora deja fuera. Las dos temperaturas y el tiempo de cuajado no escalan.</p>\n<ul>\n<li>El chocolate se funde a 45 a 50 °C y se deja bajar a {fold_temp} °C antes de incorporarlo, para una tanda o para diez. Un chocolate por encima de {fold_temp} °C derrite la espuma.</li>\n<li>Montar hasta picos suaves lleva unos {whip} minutos en la tanda de referencia. Un bol más lleno tarda más, así que juzgue por los picos.</li>\n<li>La mousse cuaja al menos {set_time} horas en la nevera sea cual sea la tanda, y se conserva {keep} días.</li>\n</ul>\n<p>¿Tandas grandes? Emulsione primero una parte del chocolate con un poco de aquafaba y después incorpore el resto de la espuma. Así las tandas grandes quedan homogéneas.</p>"
      },
      {
        "id": "packs",
        "title": "¿Cuántas raciones de mousse saldrán de un envase?",
        "html": "<p>Con las raciones que emplata por semana a mano, esto es lo que rinde cada envase.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Envase</th><th scope=\"col\">Tandas</th><th scope=\"col\">Raciones, aprox.</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Envase\">Tetrapak de 1 L de líquido</td><td data-label=\"Tandas\">{batches_1l}</td><td data-label=\"Raciones, aprox.\">{pieces_1l}</td></tr>\n<tr><td data-label=\"Envase\">Bag-in-box de 10 L de líquido</td><td data-label=\"Tandas\">{batches_10l}</td><td data-label=\"Raciones, aprox.\">{pieces_10l}</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 200 g de polvo</td><td data-label=\"Tandas\">{batches_200g}</td><td data-label=\"Raciones, aprox.\">{pieces_200g}</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 3 kg de polvo</td><td data-label=\"Tandas\">{batches_3kg}</td><td data-label=\"Raciones, aprox.\">{pieces_3kg}</td></tr>\n</tbody>\n</table>\n<p>Comprar líquido o polvo depende de cada cuánto está la mousse en la carta: un envase de líquido abierto dura {opened_days} días en la nevera, mientras que una bolsa abierta se mantiene seca y cerrada entre cartas y se conserva hasta su fecha de consumo preferente. La <a href=\"{guide_href}\">guía de la mousse de chocolate</a> lo resuelve.</p>"
      },
      {
        "id": "example",
        "title": "Ejemplo: preparar {ex_pieces} raciones de mousse para un banquete",
        "html": "<p>Supongamos que un banquete necesita {ex_pieces} raciones de mousse. Son {ex_batches} tandas de la receta, y esto es lo que suponen:</p>\n<ul>\n<li>Líquido: {ex_dose} g de VERY AQUAFABA, {ex_sugar} g de azúcar extrafino y {ex_chocolate} g de chocolate negro, en lugar de {ex_eggs} claras de huevo.</li>\n<li>Polvo: {ex_powder} g de polvo reconstituidos con {ex_water} ml de agua, y después el mismo azúcar y el mismo chocolate.</li>\n<li>Nevera: {ex_pieces} copas necesitan espacio en frío durante al menos {set_time} horas antes del servicio.</li>\n</ul>\n<p>Tenga todo el chocolate a {fold_temp} °C antes de montar el primer bol: la espuma no debe quedarse esperando.</p>"
      }
    ],
    "faq": [
      {
        "q": "¿Cuántas raciones salen de una tanda?",
        "a": "{yield}, con {dose} g de aquafaba, {sugar} g de azúcar y {chocolate} g de chocolate negro. Con copas más pequeñas salen más raciones. Las cantidades no cambian."
      },
      {
        "q": "¿Cuánta aquafaba sustituye una clara de huevo?",
        "a": "{white_liquid} g de líquido, o {white_powder} g de polvo reconstituidos con {white_water} ml de agua. Una tanda de mousse sustituye {eggs} claras y la nata."
      },
      {
        "q": "¿Puedo hacer media tanda?",
        "a": "Sí. {half_dose} g de aquafaba, {half_sugar} g de azúcar y {half_chocolate} g de chocolate dan unas {half_yield} raciones. Para un volumen pequeño, use el bol más pequeño de su batidora."
      },
      {
        "q": "¿La temperatura del chocolate cambia con el tamaño de la tanda?",
        "a": "No. Déjelo bajar a {fold_temp} °C antes de incorporarlo, sea cual sea la cantidad. Un chocolate por encima de {fold_temp} °C derrite la espuma y la mousse se hunde al entrar."
      },
      {
        "q": "¿Cuánta agua le añado al polvo?",
        "a": "{white_water} ml por cada {white_powder} g de polvo. Para una tanda de mousse son {powder_dose} g de polvo y {water_dose} ml de agua. La calculadora escala los dos."
      },
      {
        "q": "¿De dónde salen las cifras del chocolate y del azúcar?",
        "a": "De nuestra receta de mousse de chocolate: {chocolate} g de cobertura negra y {sugar} g de azúcar extrafino por {dose} g de aquafaba. El método completo está en la [receta de mousse de chocolate]({recipe_href})."
      }
    ]
  },
  "mayonnaise": {
    "title": "Mayonesa vegana con aquafaba: calculadora | VERY AQUAFABA",
    "h1": "¿Cuánta aquafaba para mayonesa vegana? Calculadora",
    "description": "Escale la receta de mayonesa VERY AQUAFABA a la mayonesa que necesite: aquafaba, aceite, mostaza, sal, zumo de limón y su equivalente en polvo y agua.",
    "lead": "La mayonesa es una proporción antes que una receta: tanto aceite por tanta aquafaba. Indique a la calculadora cuánta mayonesa necesita y le calcula la aquafaba y el aceite, además de la mostaza, la sal y el zumo de limón, en líquido o en polvo con su agua, a partir de la receta de VERY AQUAFABA.",
    "example": {
      "batches": 4
    },
    "sections": [
      {
        "id": "scaling",
        "title": "¿Qué cambia con una tanda de mayonesa más grande, y qué no?",
        "html": "<p>La aquafaba, el aceite, la mostaza, la sal, el zumo de limón, el polvo y el agua escalan en línea recta. Hay dos cosas que no.</p>\n<ul>\n<li>La temperatura. La aquafaba entra fría, a {chill} °C, para una tanda o para diez. Una aquafaba templada da una emulsión lenta e inestable.</li>\n<li>El cizallamiento. El aceite entra en un hilo fino y constante con la batidora a toda velocidad. Las tandas grandes necesitan una batidora de alto cizallamiento para controlar el tamaño de las gotas y mantener estable la emulsión.</li>\n</ul>\n<p>Hecha con higiene y refrigerada enseguida, la mayonesa se conserva hasta {keep} días en la nevera, sea cual sea el tamaño de la tanda.</p>"
      },
      {
        "id": "packs",
        "title": "¿Cuánta mayonesa saldrá de un envase?",
        "html": "<p>Con la mayonesa que prepara por semana a mano, esto es lo que rinde cada envase.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Envase</th><th scope=\"col\">Tandas</th><th scope=\"col\">Mayonesa, aprox.</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Envase\">Tetrapak de 1 L de líquido</td><td data-label=\"Tandas\">{batches_1l}</td><td data-label=\"Mayonesa, aprox.\">{pieces_1l} g</td></tr>\n<tr><td data-label=\"Envase\">Bag-in-box de 10 L de líquido</td><td data-label=\"Tandas\">{batches_10l}</td><td data-label=\"Mayonesa, aprox.\">{pieces_10l} g</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 200 g de polvo</td><td data-label=\"Tandas\">{batches_200g}</td><td data-label=\"Mayonesa, aprox.\">{pieces_200g} g</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 3 kg de polvo</td><td data-label=\"Tandas\">{batches_3kg}</td><td data-label=\"Mayonesa, aprox.\">{pieces_3kg} g</td></tr>\n</tbody>\n</table>\n<p>Una tanda usa tan poca aquafaba que incluso un envase de 1 L rinde mucho, así que la cuestión es si gasta uno abierto en {opened_days} días. Si no, elija el polvo: seca y cerrada, una bolsa abierta se conserva hasta su fecha de consumo preferente. La <a href=\"{guide_href}\">guía de la mayonesa vegana</a> lo resuelve.</p>"
      },
      {
        "id": "example",
        "title": "Ejemplo: preparar {ex_pieces_kg} de mayonesa para la semana",
        "html": "<p>Supongamos que su cocina gasta unos {ex_pieces_kg} de mayonesa por semana. Son {ex_batches} tandas de la receta, y esto es lo que suponen:</p>\n<ul>\n<li>Líquido: {ex_dose} g de VERY AQUAFABA, {ex_oil} g de aceite, {ex_mustard} g de mostaza, {ex_salt} g de sal y {ex_lemon} g de zumo de limón o vinagre: la aquafaba equivalente a {ex_eggs} claras.</li>\n<li>Polvo: {ex_powder} g de polvo reconstituidos con {ex_water} ml de agua, y después el mismo aceite, la misma mostaza, la misma sal y el mismo limón.</li>\n<li>Equipamiento: con este volumen, pase a una batidora de alto cizallamiento y vierta el aceite en un hilo fino y constante.</li>\n</ul>\n<p>Pásela a recipientes limpios y refrigérela enseguida: los {keep} días de vida útil cuentan desde ahí.</p>"
      }
    ],
    "faq": [
      {
        "q": "¿Cuánta mayonesa sale de una tanda?",
        "a": "{yield}, con {dose} g de aquafaba y {oil} g de aceite. Indique los gramos que necesita y la calculadora le da las tandas y cada ingrediente."
      },
      {
        "q": "¿Cuánta aquafaba sustituye al huevo en la mayonesa?",
        "a": "En esta receta la aquafaba sustituye a la yema: {dose} g de líquido por {oil} g de aceite, una proporción de {oil_ratio} en peso. En polvo, {powder_dose} g reconstituidos con {water_dose} ml de agua."
      },
      {
        "q": "¿Puedo hacer media tanda?",
        "a": "Sí. {half_dose} g de aquafaba y {half_oil} g de aceite dan unos {half_yield} g de mayonesa. Use un vaso alto y estrecho para que la batidora de mano mantenga un cizallamiento alto con un volumen pequeño."
      },
      {
        "q": "¿El aceite entra más rápido en una tanda grande?",
        "a": "No. El aceite entra siempre en un hilo fino y constante con la batidora a toda velocidad. Si la emulsión no arranca, el aceite entró demasiado rápido o el cizallamiento era demasiado bajo."
      },
      {
        "q": "¿Cuánta agua le añado al polvo?",
        "a": "{white_water} ml por cada {white_powder} g de polvo. Para una tanda de mayonesa son {powder_dose} g de polvo y {water_dose} ml de agua, pesados en una báscula de precisión. La calculadora escala los dos."
      },
      {
        "q": "¿De dónde salen las cifras del aceite y la mostaza?",
        "a": "De nuestra receta de mayonesa: {oil} g de aceite neutro, {mustard} g de mostaza de Dijon, {salt} g de sal y {lemon} g de zumo de limón o vinagre por {dose} g de aquafaba. El método completo está en la [receta de mayonesa]({recipe_href})."
      }
    ]
  },
  "baking": {
    "title": "Calculadora para sustituir el huevo | VERY AQUAFABA",
    "h1": "¿Cuánta aquafaba sustituye los huevos de su receta? Calculadora",
    "description": "Indique los huevos enteros, las claras y las yemas de su receta y obtenga la VERY AQUAFABA líquida o en polvo que los sustituye, con el agua del polvo.",
    "lead": "Sustituir los huevos de una receta se reduce a una suma. Escriba los huevos enteros, las claras y las yemas que pide su receta, y la calculadora le da la aquafaba que los reemplaza, en líquido o en polvo con su agua, con el aceite que sustituye a la yema.",
    "example": {
      "eggs": 3,
      "whites": 2
    },
    "sections": [
      {
        "id": "rule",
        "title": "Las cuatro equivalencias que usa",
        "html": "<ul>\n<li>Un huevo entero: {egg_liquid} g de aquafaba líquida, o {egg_powder} g de polvo reconstituidos con {egg_water} ml de agua.</li>\n<li>Una clara: {white_liquid} g de líquido, o {white_powder} g de polvo reconstituidos con {white_water} ml de agua.</li>\n<li>Una yema: {yolk_liquid} g de aquafaba más {yolk_oil} g de aceite, porque la aquafaba no aporta grasa.</li>\n</ul>\n<p>Salen de nuestros datos de producto y de nuestra guía de horneado, y la calculadora solo las suma para los huevos que usted indique.</p>"
      },
      {
        "id": "how",
        "title": "Cómo entra la aquafaba en la masa",
        "html": "<p>La aquafaba cumple tres funciones en el horneado: atrapa aire, liga y retiene humedad. Por eso se usa de dos maneras. Móntela cuando sustituye claras. Viértala tal cual cuando sustituye la función de ligar y la humedad de los huevos enteros.</p>\n<ul>\n<li>Bizcochos y genovesas: montada a {chill} °C, y después incorporada con suavidad y sin esperar.</li>\n<li>Pasteles, galletas y magdalenas: mezclada con el azúcar antes de que entre la grasa.</li>\n<li>Galletas y brownies: añadida directamente, sin montar, para ligar y aportar humedad.</li>\n<li>Brioche y bollos dulces: sin montar, con los líquidos de la masa.</li>\n</ul>\n<p>¿Sustituye huevos enteros? La aquafaba lleva más agua que el huevo. Reduzca un poco la leche o el agua, o aumente los ingredientes secos, y hornee por completo. Sustituir solo las claras normalmente no necesita ajustes. La <a href=\"{guide_href}\">guía de horneado</a> trata cada caso por separado.</p>"
      },
      {
        "id": "packs",
        "title": "¿Cuántos huevos sustituye un envase?",
        "html": "<p>Con los huevos que sustituye por semana a mano, esto es lo que rinde cada envase.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Envase</th><th scope=\"col\">Huevos enteros</th><th scope=\"col\">Claras</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Envase\">Tetrapak de 1 L de líquido</td><td data-label=\"Huevos enteros\">{eggs_1l}</td><td data-label=\"Claras\">{whites_1l}</td></tr>\n<tr><td data-label=\"Envase\">Bag-in-box de 10 L de líquido</td><td data-label=\"Huevos enteros\">{eggs_10l}</td><td data-label=\"Claras\">{whites_10l}</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 200 g de polvo</td><td data-label=\"Huevos enteros\">{eggs_200g}</td><td data-label=\"Claras\">{whites_200g}</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 3 kg de polvo</td><td data-label=\"Huevos enteros\">{eggs_3kg}</td><td data-label=\"Claras\">{whites_3kg}</td></tr>\n</tbody>\n</table>\n<p>Sin abrir, los dos formatos se conservan al menos {unopened_months} meses a temperatura ambiente. Un envase de líquido abierto dura {opened_days} días en la nevera. Una bolsa de polvo abierta solo tiene que mantenerse seca y cerrada, y se conserva hasta su fecha de consumo preferente.</p>"
      },
      {
        "id": "example",
        "title": "Ejemplo: un pastel con {ex_eggs} huevos y {ex_whites} claras",
        "html": "<p>Supongamos que su receta de pastel pide {ex_eggs} huevos enteros y {ex_whites} claras. Esto es lo que los sustituye:</p>\n<ul>\n<li>Líquido: {ex_liquid} g de VERY AQUAFABA en total. La parte de las claras se monta a {chill} °C. La parte de los huevos enteros entra tal cual, con el azúcar antes que la grasa.</li>\n<li>Polvo: {ex_powder} g de polvo reconstituidos con {ex_water} ml de agua, y después se usan igual.</li>\n<li>Ajuste: como se sustituyen huevos enteros, reduzca un poco la leche o el agua, o añada ingredientes secos, y hornee por completo.</li>\n</ul>"
      }
    ],
    "faq": [
      {
        "q": "¿Cuánta aquafaba sustituye un huevo entero?",
        "a": "{egg_liquid} g de VERY AQUAFABA líquida, o {egg_powder} g de polvo reconstituidos con {egg_water} ml de agua. Los huevos enteros aportan agua, así que reduzca un poco los demás líquidos."
      },
      {
        "q": "¿Cuánta aquafaba sustituye una clara?",
        "a": "{white_liquid} g de líquido, o {white_powder} g de polvo reconstituidos con {white_water} ml de agua. Sustituir solo las claras normalmente no necesita otro ajuste."
      },
      {
        "q": "¿La aquafaba puede sustituir la yema?",
        "a": "Para ligar y dar riqueza, {yolk_liquid} g de aquafaba más {yolk_oil} g de aceite sustituyen una yema. La calculadora añade el aceite cuando indica yemas."
      },
      {
        "q": "¿La monto o la echo tal cual?",
        "a": "Móntela, fría a {chill} °C, cuando sustituye claras en un bizcocho o en una masa con mucho azúcar. Échela sin montar cuando sustituye la función de ligar y la humedad de los huevos enteros en galletas, brownies y masas."
      },
      {
        "q": "¿Por qué mi masa queda floja después de cambiar los huevos?",
        "a": "Se sustituyeron los huevos enteros uno por uno sin reducir el agua. Reduzca un poco la leche o el agua, o añada ingredientes secos, y hornee por completo."
      },
      {
        "q": "¿De dónde salen estas equivalencias?",
        "a": "De nuestros datos de producto y de la [guía para hornear con aquafaba]({recipe_href}): {egg_liquid} g por huevo entero, {white_liquid} g por clara y {white_powder} g de polvo por clara."
      }
    ]
  },
  "cocktails": {
    "title": "Calculadora de aquafaba para cócteles | VERY AQUAFABA",
    "h1": "¿Cuánta aquafaba por cóctel? Calculadora de cantidades",
    "description": "Escale el whiskey sour VERY AQUAFABA a los sours de su servicio: aquafaba por copa, whiskey, limón y jarabe, y su equivalente en polvo y agua.",
    "lead": "Un sábado por la noche es más llevadero con la aquafaba ya preparada. Indique a la calculadora cuántos sours espera y le da la aquafaba para el servicio, con el whiskey, el limón y el jarabe para el pre-batch, en líquido o en polvo con su agua, a partir del whiskey sour de VERY AQUAFABA.",
    "example": {
      "batches": 40
    },
    "sections": [
      {
        "id": "scaling",
        "title": "¿Qué cambia con un servicio más lleno, y qué no?",
        "html": "<p>La aquafaba, el whiskey, el limón, el jarabe, el polvo y el agua escalan en línea recta con el número de copas. El polvo reconstituido se enfría antes del servicio, cubra las copas que cubra. Los agitados no escalan.</p>\n<ul>\n<li>Cada copa se agita al momento: un dry shake de {dry_shake} segundos sin hielo, donde se forma la espuma, y después {wet_shake} segundos con hielo para enfriar y diluir.</li>\n<li>¿Servicio lleno? Prepare en pre-batch el whiskey, el limón y el jarabe. Añada la aquafaba al agitar, nunca en el pre-batch: la aquafaba añadida al pre-batch ya no da altura a mitad de servicio.</li>\n<li>Mida {dose} ml con un jigger cada vez. Servir a ojo es lo que deja las copas desiguales.</li>\n</ul>"
      },
      {
        "id": "packs",
        "title": "¿Cuántos sours saldrán de un envase?",
        "html": "<p>Con sus sours semanales a mano, esto es lo que rinde cada envase.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Envase</th><th scope=\"col\">Cócteles</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Envase\">Tetrapak de 1 L de líquido</td><td data-label=\"Cócteles\">{batches_1l}</td></tr>\n<tr><td data-label=\"Envase\">Bag-in-box de 10 L de líquido</td><td data-label=\"Cócteles\">{batches_10l}</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 200 g de polvo</td><td data-label=\"Cócteles\">{batches_200g}</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 3 kg de polvo</td><td data-label=\"Cócteles\">{batches_3kg}</td></tr>\n</tbody>\n</table>\n<p>Comprar líquido o polvo depende de lo rápido que gasta un envase: un envase de 1 L abierto se usa en {opened_days} días, mientras que una bolsa abierta, seca y cerrada, se conserva hasta su fecha de consumo preferente. La <a href=\"{guide_href}\">guía de cócteles</a> lo resuelve.</p>"
      },
      {
        "id": "example",
        "title": "Ejemplo: preparar {ex_batches} sours para un sábado por la noche",
        "html": "<p>Supongamos que espera {ex_batches} sours un sábado por la noche. Esto es lo que debe tener listo:</p>\n<ul>\n<li>Líquido: {ex_dose} ml de VERY AQUAFABA, {ex_whiskey} ml de whiskey, {ex_lemon_juice} ml de zumo de limón y {ex_syrup} ml de jarabe simple.</li>\n<li>Polvo: {ex_powder} g de polvo reconstituidos con {ex_water} ml de agua antes del servicio, en frío.</li>\n<li>Pre-batch: el whiskey, el limón y el jarabe pueden prepararse antes. La aquafaba va a la coctelera copa a copa, al agitar.</li>\n</ul>"
      }
    ],
    "faq": [
      {
        "q": "¿Cuánta aquafaba uso por cóctel?",
        "a": "{dose} ml de aquafaba fría por copa, en lugar de la clara. Un Tetrapak de 1 L da {batches_1l} cócteles y una bolsa de 200 g de polvo da {batches_200g}."
      },
      {
        "q": "¿Puedo meter la aquafaba en el pre-batch con la base?",
        "a": "No. Prepare en pre-batch solo el whiskey, el limón y el jarabe, y añada la aquafaba copa a copa al agitar. La aquafaba en el pre-batch pierde su altura a mitad de servicio."
      },
      {
        "q": "¿Cuánta agua le añado al polvo?",
        "a": "{white_water} ml por cada {white_powder} g de polvo. Para una copa son {powder_dose} g de polvo y {water_dose} ml de agua. Para un servicio, la calculadora escala los dos."
      },
      {
        "q": "¿Un servicio más grande cambia el agitado?",
        "a": "No. Cada copa lleva su dry shake de {dry_shake} segundos y su agitado con hielo de {wet_shake} segundos. El número de copas cambia el stock, no el método."
      },
      {
        "q": "¿La aquafaba cambia el sabor del cóctel?",
        "a": "No. En el envase, VERY AQUAFABA tiene una ligera nota tostada de la cocción de los garbanzos, y una vez agitada en la copa desaparece: la espuma no aporta sabor propio, y el sabor queda en su whiskey, su limón y su jarabe."
      },
      {
        "q": "¿De dónde salen las cifras de la copa?",
        "a": "De nuestra receta de whiskey sour: {whiskey} ml de whiskey, {lemon_juice} ml de zumo de limón, {syrup} ml de jarabe simple y {dose} ml de aquafaba por copa. El método completo está en la [receta de whiskey sour]({recipe_href})."
      }
    ]
  },
  "macarons": {
    "title": "Calculadora de aquafaba para macarons | VERY AQUAFABA",
    "h1": "¿Cuánta aquafaba para macarons? Calculadora de cantidades",
    "description": "Escale la receta de macarons VERY AQUAFABA a los macarons que necesite: aquafaba líquida, azúcar extrafino, harina de almendra, azúcar glas y el polvo.",
    "lead": "Una concha de macaron perdona muy poco, así que la tanda tiene que estar bien calculada antes de que arranquen las varillas. Una tanda de la receta lleva {dose} g de aquafaba, o {powder_dose} g de polvo reconstituidos en {water_dose} ml de agua, y un litro de líquido cubre {batches_1l} tandas. Indique a la calculadora cuántos macarons necesita y le da la aquafaba, el azúcar extrafino, la harina de almendra y el azúcar glas para la producción, en líquido o en polvo con su agua, a partir de la receta de VERY AQUAFABA.",
    "example": {
      "batches": 5
    },
    "sections": [
      {
        "id": "scaling",
        "title": "¿Qué cambia con una tanda más grande, y qué no?",
        "html": "<p>La aquafaba, el azúcar extrafino, la harina de almendra, el azúcar glas, el polvo y el agua escalan en línea recta. El polvo reconstituido se enfría antes de montar, sea cual sea la tanda. Los tiempos y la temperatura no escalan.</p>\n<ul>\n<li>Reposo: las conchas formadas reposan a temperatura ambiente hasta que se forma una piel seca, {rest} minutos según la humedad, sea cual sea la tanda.</li>\n<li>Horneado: {bake} °C, sin ventilador, durante {bake_time} minutos por bandeja. Más macarons son más bandejas.</li>\n<li>Maduración: las conchas emparejadas y rellenas reposan {mature} horas en la nevera antes de servir.</li>\n</ul>"
      },
      {
        "id": "packs",
        "title": "¿Cuántos macarons saldrán de un envase?",
        "html": "<p>Con sus tandas semanales a mano, esto es lo que rinde cada envase.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Envase</th><th scope=\"col\">Tandas</th><th scope=\"col\">Macarons, aprox.</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Envase\">Tetrapak de 1 L de líquido</td><td data-label=\"Tandas\">{batches_1l}</td><td data-label=\"Macarons, aprox.\">{pieces_1l}</td></tr>\n<tr><td data-label=\"Envase\">Bag-in-box de 10 L de líquido</td><td data-label=\"Tandas\">{batches_10l}</td><td data-label=\"Macarons, aprox.\">{pieces_10l}</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 200 g de polvo</td><td data-label=\"Tandas\">{batches_200g}</td><td data-label=\"Macarons, aprox.\">{pieces_200g}</td></tr>\n<tr><td data-label=\"Envase\">Bolsa de 3 kg de polvo</td><td data-label=\"Tandas\">{batches_3kg}</td><td data-label=\"Macarons, aprox.\">{pieces_3kg}</td></tr>\n</tbody>\n</table>\n<p>Comprar líquido o polvo depende de cada cuánto forma conchas: un envase de líquido abierto dura {opened_days} días en la nevera, mientras que una bolsa abierta, seca y cerrada, se conserva hasta su fecha de consumo preferente. La <a href=\"{guide_href}\">guía de los macarons</a> lo resuelve.</p>"
      },
      {
        "id": "example",
        "title": "Ejemplo: preparar {ex_pieces} macarons para una boda",
        "html": "<p>Supongamos que entra un pedido de boda de {ex_pieces} macarons rellenos. Son {ex_batches} tandas de la receta, y esto es lo que suponen:</p>\n<ul>\n<li>Líquido: {ex_dose} g de VERY AQUAFABA, {ex_sugar} g de azúcar extrafino, {ex_almond} g de harina de almendra y {ex_icing_sugar} g de azúcar glas, en lugar de {ex_eggs} claras de huevo.</li>\n<li>Polvo: {ex_powder} g de polvo reconstituidos con {ex_water} ml de agua, y después los mismos azúcares y la misma harina.</li>\n<li>Planificación: las conchas se hornean {bake_time} minutos por bandeja a {bake} °C, y después se emparejan, se rellenan y maduran {mature} horas antes del día.</li>\n</ul>\n<p>Tamice y prepare las bandejas primero, y monte al final: la espuma tiene que aguantar el macaronado y el reposo, así que no debe esperar mientras se preparan los secos.</p>"
      }
    ],
    "faq": [
      {
        "q": "¿Cuántos macarons salen de una tanda?",
        "a": "{yield}, con {dose} g de aquafaba, {sugar} g de azúcar extrafino, {almond} g de harina de almendra y {icing_sugar} g de azúcar glas. Forme las conchas de 3 a 4 cm."
      },
      {
        "q": "¿Cuánta aquafaba sustituye una clara de huevo?",
        "a": "{white_liquid} g de líquido, o {white_powder} g de polvo reconstituidos con {white_water} ml de agua. Una tanda de macarons sustituye {eggs} claras."
      },
      {
        "q": "¿Puedo hacer media tanda?",
        "a": "Sí. {half_dose} g de aquafaba, {half_sugar} g de azúcar extrafino, {half_almond} g de harina de almendra y {half_icing_sugar} g de azúcar glas dan unos {half_yield} macarons. Use el bol más pequeño de su batidora."
      },
      {
        "q": "¿Una tanda más grande reposa u hornea más tiempo?",
        "a": "No. Cada bandeja reposa hasta que se forma una piel seca, {rest} minutos según la humedad, y se hornea {bake_time} minutos a {bake} °C. Una tanda más grande son más bandejas, no tiempos más largos."
      },
      {
        "q": "¿Cuánta agua le añado al polvo?",
        "a": "{white_water} ml por cada {white_powder} g de polvo. Para una tanda de macarons son {powder_dose} g de polvo y {water_dose} ml de agua. La calculadora escala los dos."
      },
      {
        "q": "¿De dónde salen las cifras de la almendra y el azúcar?",
        "a": "De nuestra receta de macarons: {almond} g de harina de almendra, {icing_sugar} g de azúcar glas y {sugar} g de azúcar extrafino por {dose} g de aquafaba. El método completo está en la [receta de macarons]({recipe_href})."
      }
    ]
  }
};
