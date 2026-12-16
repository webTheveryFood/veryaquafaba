// application guides: Spanish (full language, 16 December 2026). Written by seo/es-tr/import.mjs from the translated pieces;
// fix a sentence in seo/es-tr/local/ or fixed.json and run the import again, never here.
export default {
  "cocktails": {
    "lead": "La aquafaba aporta a sus sours una espuma estable y sedosa, sin clara de huevo cruda en barra. Solo necesita {dose} ml por bebida y dos shakes. A continuación encontrará el método, qué hacer si la espuma no sube y cómo elegir entre líquido y polvo según el funcionamiento de su bar.",
    "glance": {
      "note": null,
      "groups": [
        {
          "title": "Líquida",
          "items": [
            {
              "value": "{dose} ml",
              "label": "por cóctel"
            },
            {
              "value": "{batches_1l} cócteles",
              "label": "por Tetrapak de 1 L"
            }
          ]
        },
        {
          "title": "En polvo",
          "items": [
            {
              "value": "{powder_dose} g",
              "label": "por cóctel, mezclada con agua"
            },
            {
              "value": "{batches_200g} cócteles",
              "label": "por bolsa de 200 g"
            }
          ]
        }
      ]
    },
    "sections": [
      {
        "id": "how",
        "title": "Cómo hacer un sour con aquafaba",
        "html": "<p>Su receta no cambia, salvo por un ingrediente: la aquafaba sustituye la clara de huevo.</p>\n<ol>\n<li>Prepare sin hielo: 50 ml de whiskey, 25 ml de zumo de limón fresco, 20 ml de sirope simple y {dose} ml de aquafaba fría.</li>\n<li>Haga un dry shake intenso durante {dry_shake} segundos. Aquí se forma la espuma.</li>\n<li>Añada hielo y haga otro shake durante {wet_shake} segundos para enfriar y diluir.</li>\n<li>Haga un doble colado fino en una copa coupe fría. La espuma queda lo bastante firme para sostener unas gotas de bitters.</li>\n</ol>\n<p>¿Servicio intenso? Prepare un pre-batch de whiskey, limón y sirope. Añada la aquafaba al hacer el shake, nunca al pre-batch.</p>\n<p><a href=\"{recipe_href}\">Ver la receta completa de Whiskey Sour</a></p>"
      },
      {
        "id": "decide",
        "title": "¿Líquida o en polvo? Empiece por sus sours",
        "html": "<p>Sin abrir, ambos formatos se conservan en estantería a temperatura ambiente durante al menos {unopened_months} meses. La elección empieza el día que abre el envase. Una vez abierta, la aquafaba líquida se conserva en la nevera y se usa en un plazo de {opened_days} días. Una vez abierta, la aquafaba en polvo solo debe mantenerse seca y cerrada, y se conserva hasta la fecha de consumo preferente indicada en la bolsa.</p>\n<p>Un Tetrapak de 1 L equivale a {whites_1l} claras de huevo, pero con {dose} ml por bebida usa el equivalente a dos tercios de una clara, por lo que 1 L rinde {batches_1l} sours.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Su bar</th><th scope=\"col\">Elija</th><th scope=\"col\">Por qué</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Your bar\">Sours en carta, pedidos en cada servicio</td><td data-label=\"Pick\">Líquida, Tetrapak de 1 L</td><td data-label=\"Why\">{batches_1l} bebidas por envase, terminado mucho antes de {opened_days} días</td></tr>\n<tr><td data-label=\"Your bar\">Unos pocos sours a la semana</td><td data-label=\"Pick\">En polvo, bolsa de 200 g</td><td data-label=\"Why\">Mezcle lo que necesite esa noche. El resto se conserva seco y cerrado hasta la fecha de consumo preferente indicada en la bolsa</td></tr>\n<tr><td data-label=\"Your bar\">Sin espacio libre en la nevera</td><td data-label=\"Pick\">En polvo</td><td data-label=\"Why\">Se conserva en una estantería seca</td></tr>\n<tr><td data-label=\"Your bar\">Eventos y catering fuera del local</td><td data-label=\"Pick\">En polvo</td><td data-label=\"Why\">Se transporta seca, sin cadena de frío</td></tr>\n<tr><td data-label=\"Your bar\">Fines de semana intensos, días laborables tranquilos</td><td data-label=\"Pick\">Ambas</td><td data-label=\"Why\">Líquida para los momentos de mayor actividad, en polvo para el resto</td></tr>\n<tr><td data-label=\"Your bar\">Grupo hotelero, bases de sour embotelladas, línea de bebidas</td><td data-label=\"Pick\">Líquida, bag-in-box de 10 L o IBC de 1 T</td><td data-label=\"Why\">Uso continuo, por lo que el tiempo desde la apertura nunca importa</td></tr>\n</tbody>\n</table>\n<p>¿Prefiere la líquida pero no puede terminar un envase a tiempo? Congélela en porciones pequeñas, descongélela en la nevera y remueva antes de usarla.</p>"
      },
      {
        "id": "formats",
        "title": "Uso de cada formato",
        "html": "<div class=\"va-guide-cols\">\n<div>\n<h3>Líquida</h3>\n<ul>\n<li>Lista para servir, directamente de la nevera a la coctelera.</li>\n<li>Ciérrela y vuelva a guardarla en la nevera entre servicios.</li>\n<li>Deséchela si tiene un olor extraño, presenta burbujas o se ha separado.</li>\n</ul>\n</div>\n<div>\n<h3>En polvo</h3>\n<ul>\n<li>{white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma cantidad de aquafaba líquida. {white_powder} g de polvo sustituyen 1 clara de huevo.</li>\n<li>Para una bebida: {powder_dose} g de polvo + {water_dose} ml de agua.</li>\n<li>Reconstituya antes del servicio y enfríe. La aquafaba fría forma espuma más rápido y la mantiene durante más tiempo.</li>\n</ul>\n</div>\n</div>"
      },
      {
        "id": "fix",
        "title": "Cuando la espuma no sube",
        "html": "<table class=\"va-guide-grid va-guide-grid--fix\">\n<thead><tr><th scope=\"col\">Lo que ve</th><th scope=\"col\">Por qué</th><th scope=\"col\">Solución</th></tr></thead>\n<tbody>\n<tr><td data-label=\"What you see\">Espuma fina</td><td data-label=\"Why\">El hielo se añadió desde el principio</td><td data-label=\"Fix\">Primero dry shake, después hielo</td></tr>\n<tr><td data-label=\"What you see\">Espuma lenta y floja</td><td data-label=\"Why\">Aquafaba a temperatura ambiente</td><td data-label=\"Fix\">Manténgala fría hasta el shake</td></tr>\n<tr><td data-label=\"What you see\">Sin altura a mitad del servicio</td><td data-label=\"Why\">La aquafaba se añadió al pre-batch</td><td data-label=\"Fix\">Prepare solo la base en el pre-batch, añada aquafaba a cada bebida</td></tr>\n<tr><td data-label=\"What you see\">La espuma baja antes de llegar al cliente</td><td data-label=\"Why\">La bebida esperó en el pase</td><td data-label=\"Fix\">Haga el shake al pedirla y sírvala de inmediato</td></tr>\n<tr><td data-label=\"What you see\">Resultado desigual de una bebida a otra</td><td data-label=\"Why\">Vertido a ojo</td><td data-label=\"Fix\">Mida {dose} ml con un jigger en cada ocasión</td></tr>\n</tbody>\n</table>"
      }
    ],
    "faq": [
      {
        "q": "¿Cuánta aquafaba necesito por cóctel?",
        "a": "{dose} ml de aquafaba fría por bebida, en lugar de clara de huevo. Un Tetrapak de 1 L rinde {batches_1l} cócteles y una bolsa de 200 g de polvo rinde {batches_200g}."
      },
      {
        "q": "¿Mi bar debería comprar líquida o en polvo?",
        "a": "Cuente sus sours. Si termina un envase abierto de 1 L en un plazo de {opened_days} días, la líquida es la opción sencilla porque se vierte directamente en la coctelera. Si no, el polvo es más seguro: manténgalo seco y cerrado, y se conserva hasta la fecha de consumo preferente indicada en la bolsa."
      },
      {
        "q": "¿Cuánto dura un envase abierto en barra?",
        "a": "Una vez abierta, la aquafaba líquida se conserva cerrada en la nevera, entre {opened_temp} °C, y se usa en un plazo de {opened_days} días. Una vez abierto, el polvo, si se mantiene seco y cerrado, se conserva hasta la fecha de consumo preferente indicada en la bolsa. Sin abrir, ambos duran al menos {unopened_months} meses a temperatura ambiente."
      },
      {
        "q": "¿Puede un bar tener ambos formatos?",
        "a": "Sí, algunos lo hacen. La líquida cubre la actividad intensa del fin de semana, y el polvo los días laborables tranquilos y los eventos fuera del local, donde se transporta seco sin necesidad de nevera."
      },
      {
        "q": "¿Cómo reconstituyo el polvo para el servicio?",
        "a": "Dosifique según el número de claras de huevo: {powder_dose} g de polvo y {water_dose} ml de agua para una bebida. Reconstitúyalo con antelación y enfríelo antes del servicio. La proporción por clara de huevo es: {white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma cantidad de aquafaba líquida. {white_powder} g de polvo sustituyen 1 clara de huevo."
      },
      {
        "q": "¿La aquafaba cambia el sabor de la bebida?",
        "a": "No. En el envase, VERY AQUAFABA tiene una ligera nota tostada procedente de la cocción de los garbanzos. Una vez montada en una bebida, desaparece: la espuma no aporta sabor propio y el sabor sigue siendo el de su whiskey, limón y sirope."
      },
      {
        "q": "¿Es más segura que la clara de huevo?",
        "a": "Un sour nunca se cocina, por lo que la clara de huevo cruda es una preocupación conocida en barra. La aquafaba es vegetal y sin huevo, lo que también hace que la bebida sea apta para clientes veganos."
      },
      {
        "q": "¿El polvo forma espuma igual que la líquida?",
        "a": "Sí. Reconstituida con agua y fría, forma la misma espuma en el dry shake. El orden de los shakes y la temperatura importan más que el formato del que procede."
      },
      {
        "q": "¿Dónde consigo especificaciones para un programa de bebidas?",
        "a": "Solicite la ficha técnica mediante nuestro [formulario de contacto]({contact_href}). Para volúmenes de bag-in-box o IBC, indíquenos su ritmo de servicio y volumen mensual, y le responderemos."
      }
    ]
  },
  "meringue": {
    "lead": "La aquafaba se monta en merengues crujientes y brillantes, sin clara de huevo. Solo necesita dos ingredientes en el mismo peso: {dose} g de aquafaba y {sugar} g de azúcar. Aquí encontrará el método paso a paso, qué hacer cuando una tanda sale mal y cómo elegir entre líquido y polvo.",
    "glance": {
      "note": "Una tanda rinde {yield}.",
      "groups": [
        {
          "title": "Líquida",
          "items": [
            {
              "value": "{dose} g",
              "label": "por tanda, en lugar de {eggs} claras de huevo"
            },
            {
              "value": "{batches_1l} tandas",
              "label": "de un Tetrapak de 1 L"
            }
          ]
        },
        {
          "title": "En polvo",
          "items": [
            {
              "value": "{powder_dose} g",
              "label": "por tanda, mezclada con agua"
            },
            {
              "value": "{batches_200g} tandas",
              "label": "de una bolsa de 200 g"
            }
          ]
        }
      ]
    },
    "sections": [
      {
        "id": "how",
        "title": "Cómo hacer merengue de aquafaba",
        "html": "<p>La receta es sencilla, pero el orden importa. Siga los pasos en este orden y no se apresure con el azúcar.</p>\n<ol>\n<li>Enfríe la aquafaba a {chill} °C. La aquafaba fría se monta más rápido e incorpora más aire.</li>\n<li>Monte {dose} g a velocidad alta en un bol limpio y sin grasa hasta obtener picos suaves, unos {whip} minutos.</li>\n<li>Estabilizante opcional, añádalo mientras monta: 2 g de crémor tártaro o 1 g de ácido cítrico.</li>\n<li>Baje a velocidad media y añada {sugar} g de azúcar extrafino, una cucharada cada vez, dejando que se disuelva cada una. Vuelva a velocidad alta hasta que quede brillante y con picos firmes.</li>\n<li>Forme enseguida piezas de 3 a 4 cm con la manga pastelera y séquelas a {bake} °C, sin ventilador, durante {bake_time} horas, hasta que estén completamente secas.</li>\n<li>Deje enfriar por completo en la bandeja. Guarde en un recipiente hermético a temperatura ambiente, con una bolsa desecante si dispone de ella.</li>\n</ol>\n<p><a href=\"{recipe_href}\">Ver la receta completa de merengue</a></p>"
      },
      {
        "id": "decide",
        "title": "¿Líquida o en polvo? Empiece por la frecuencia de uso del horno",
        "html": "<p>El formato adecuado depende de la frecuencia con la que hornee merengues. Sin abrir, ambos formatos se conservan al menos {unopened_months} meses a temperatura ambiente. Una vez abierta, la aquafaba líquida se guarda en la nevera, mientras que la aquafaba en polvo se mantiene seca y cerrada hasta la fecha de consumo preferente indicada en la bolsa. Un envase de 1 L rinde {batches_1l} tandas de merengues. Si no va a hornear esa cantidad durante los {opened_days} días posteriores a abrirlo, le conviene más el polvo.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Su cocina</th><th scope=\"col\">Elija</th><th scope=\"col\">Motivo</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Your kitchen\">Partida de pastelería que forma merengues con manga la mayoría de los días</td><td data-label=\"Pick\">Líquida, Tetrapak de 1 L</td><td data-label=\"Why\">{batches_1l} tandas por envase, se utiliza de sobra dentro de los {opened_days} días</td></tr>\n<tr><td data-label=\"Your kitchen\">Restaurante con un postre de merengue de temporada</td><td data-label=\"Pick\">En polvo, bolsa de 200 g</td><td data-label=\"Why\">{batches_200g} tandas por bolsa, se mantiene seca y cerrada hasta la fecha de consumo preferente</td></tr>\n<tr><td data-label=\"Your kitchen\">No dispone de espacio refrigerado adicional</td><td data-label=\"Pick\">En polvo</td><td data-label=\"Why\">Sus merengues ya se guardan en el almacén seco, igual que la bolsa</td></tr>\n<tr><td data-label=\"Your kitchen\">Quiere recibir la concentración lista antes de llegar a la mesa de trabajo</td><td data-label=\"Pick\">Líquida</td><td data-label=\"Why\">Llega con una densidad fija, sin necesidad de reconstituirla</td></tr>\n<tr><td data-label=\"Your kitchen\">Línea que seca merengues todos los días laborables</td><td data-label=\"Pick\">Líquida, bag-in-box de 10 L o IBC de 1 T</td><td data-label=\"Why\">Uso continuo y sin paso de reconstitución</td></tr>\n</tbody>\n</table>\n<p>¿Prefiere la líquida, pero hornea de forma irregular? Congélela en porciones, descongélela durante la noche en la nevera y remueva hasta homogeneizar antes de montarla.</p>"
      },
      {
        "id": "formats",
        "title": "Cómo trabajar con cada formato",
        "html": "<div class=\"va-guide-cols\">\n<div>\n<h3>Líquida</h3>\n<ul>\n<li>Pasa de la nevera al bol, ya a la temperatura para montarla.</li>\n<li>Un envase rinde {batches_1l} tandas, así que ábralo al inicio de varios días de horno.</li>\n<li>Deséchela si tiene mal olor, presenta burbujas o se ha separado.</li>\n</ul>\n</div>\n<div>\n<h3>En polvo</h3>\n<ul>\n<li>{white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma masa de aquafaba líquida. {white_powder} g de polvo sustituyen 1 clara de huevo.</li>\n<li>Para una tanda de merengues: {powder_dose} g de polvo + {water_dose} ml de agua.</li>\n<li>Enfríela a {chill} °C antes de montarla. La aquafaba templada produce una espuma más lenta y débil.</li>\n</ul>\n</div>\n</div>"
      },
      {
        "id": "fix",
        "title": "Cuando el merengue sale mal",
        "html": "<table class=\"va-guide-grid va-guide-grid--fix\">\n<thead><tr><th scope=\"col\">Qué observa</th><th scope=\"col\">Motivo</th><th scope=\"col\">Solución</th></tr></thead>\n<tbody>\n<tr><td data-label=\"What you see\">La espuma no alcanza el volumen máximo</td><td data-label=\"Why\">Grasa en el bol o las varillas</td><td data-label=\"Fix\">Elimine toda la grasa antes de empezar</td></tr>\n<tr><td data-label=\"What you see\">La espuma aumenta despacio y queda débil</td><td data-label=\"Why\">La aquafaba está demasiado templada</td><td data-label=\"Fix\">Enfríela primero a {chill} °C</td></tr>\n<tr><td data-label=\"What you see\">Aparecen gotas de almíbar sobre los merengues durante el almacenamiento</td><td data-label=\"Why\">El azúcar se añadió más rápido de lo que podía disolverse</td><td data-label=\"Fix\">Añada una cucharada cada vez, a velocidad media</td></tr>\n<tr><td data-label=\"What you see\">Se pierde volumen antes de usar la manga</td><td data-label=\"Why\">El bol quedó esperando</td><td data-label=\"Fix\">Forme y seque justo después de obtener picos firmes</td></tr>\n<tr><td data-label=\"What you see\">Los merengues se ablandan y se vuelven pegajosos</td><td data-label=\"Why\">El merengue absorbe humedad del aire</td><td data-label=\"Fix\">Guarde en un recipiente hermético y seco, con una bolsa desecante</td></tr>\n</tbody>\n</table>"
      }
    ],
    "faq": [
      {
        "q": "¿Cuánta aquafaba necesito para hacer merengues?",
        "a": "{dose} g de aquafaba fría para {yield}, con {sugar} g de azúcar. Sustituye {eggs} claras de huevo. Un Tetrapak de 1 L rinde {batches_1l} tandas y una bolsa de polvo de 200 g rinde {batches_200g}."
      },
      {
        "q": "¿Un obrador debe comprar aquafaba líquida o en polvo?",
        "a": "Revise la planificación de su horno. Si hornea suficiente merengue para vaciar un envase abierto de 1 L en {opened_days} días, la líquida es la opción más sencilla. Si el merengue se prepara solo de vez en cuando, el polvo es más seguro: seca y cerrada, la bolsa abierta se conserva hasta su fecha de consumo preferente."
      },
      {
        "q": "¿Cuánto dura un envase abierto?",
        "a": "La aquafaba líquida abierta se conserva cerrada entre {opened_temp} °C y se usa en {opened_days} días. La aquafaba en polvo abierta, seca y cerrada, se conserva hasta la fecha de consumo preferente indicada en la bolsa. Antes de abrirse, ambas duran al menos {unopened_months} meses a temperatura ambiente."
      },
      {
        "q": "¿Puedo congelar aquafaba líquida si preparo merengues de forma irregular?",
        "a": "Sí. Divídala en porciones, congélela hasta {freeze_months} meses, descongélela durante la noche en la nevera y remueva hasta homogeneizar antes de montarla. La aquafaba descongelada se monta para merengues igual que la fresca, pero no se vuelve a congelar."
      },
      {
        "q": "¿Por qué mis merengues sueltan líquido en el recipiente?",
        "a": "El azúcar no se disolvió por completo. Baje la batidora a velocidad media, añada el azúcar cucharada a cucharada, deje que cada una desaparezca antes de incorporar la siguiente y vuelva a subir la velocidad hasta que la espuma quede brillante y con picos firmes."
      },
      {
        "q": "¿Sigo necesitando crémor tártaro o ácido cítrico con aquafaba?",
        "a": "Es opcional, pero refuerza la espuma antes de añadir el azúcar. Incorpórelo con la batidora en marcha, cuando la espuma haya alcanzado picos suaves, no al principio."
      },
      {
        "q": "¿Cómo reconstituyo el polvo para una tanda?",
        "a": "Dosifique según el número de claras: {powder_dose} g de polvo y {water_dose} ml de agua para una tanda. Enfríela a {chill} °C antes de ponerla en la batidora. La proporción por clara de huevo es: {white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma masa de aquafaba líquida. {white_powder} g de polvo sustituyen 1 clara de huevo."
      },
      {
        "q": "¿Dónde puedo obtener las especificaciones para producción?",
        "a": "Solicite la ficha técnica mediante nuestro [formulario de contacto]({contact_href}). Para volúmenes de bag-in-box o IBC, indíquenos sus volúmenes de merengue y su pauta de producción, y le responderemos."
      }
    ]
  },
  "chocolate-mousse": {
    "lead": "En esta mousse, la aquafaba montada sustituye tanto las claras de huevo como la nata, con un cuajado más ligero y un sabor limpio a chocolate. Una tanda usa {dose} g de aquafaba, y el paso que lo decide todo es dejar que el chocolate se enfríe a {fold_temp} °C antes de incorporarlo. Explicamos el método, cómo recuperar una mousse que se baja y si la líquida o la aquafaba en polvo encaja en su carta de postres.",
    "glance": {
      "note": "Una tanda rinde {yield}.",
      "groups": [
        {
          "title": "Líquida",
          "items": [
            {
              "value": "{dose} g",
              "label": "por tanda, en lugar de {eggs} claras de huevo"
            },
            {
              "value": "{batches_1l} tandas",
              "label": "de un Tetrapak de 1 L"
            }
          ]
        },
        {
          "title": "En polvo",
          "items": [
            {
              "value": "{powder_dose} g",
              "label": "por tanda, mezclada con agua"
            },
            {
              "value": "{batches_200g} tandas",
              "label": "de una bolsa de 200 g"
            }
          ]
        }
      ]
    },
    "sections": [
      {
        "id": "how",
        "title": "Cómo hacer mousse de chocolate con aquafaba",
        "html": "<p>La aquafaba montada sustituye tanto las claras de huevo como la nata. Toda la estructura procede de la espuma, así que la temperatura y la incorporación determinan el resultado.</p>\n<ol>\n<li>Funda {chocolate} g de cobertura negra entre 45 y 50 °C, después déjela enfriar a {fold_temp} °C.</li>\n<li>Monte {dose} g de aquafaba fría a velocidad alta en un bol limpio y sin grasa hasta obtener picos suaves, durante unos {whip} minutos. Estabilizante opcional en este punto: 2 g de crémor tártaro o 1 g de ácido cítrico.</li>\n<li>Añada poco a poco {sugar} g de azúcar extrafino mientras monta, hasta obtener picos firmes y brillantes. El merengue debe quedar denso y estable.</li>\n<li>Incorpore el chocolate frío a mano con una espátula, rápido y con movimientos ligeros. Pare en cuanto quede integrado.</li>\n<li>Escudille con manga o sirva con cuchara en copas de inmediato y enfríe durante al menos {set_time} horas.</li>\n</ol>\n<p>¿Tandas grandes? Emulsione primero parte del chocolate con un poco de aquafaba y después incorpore el resto de la espuma. Así las producciones grandes quedan homogéneas.</p>\n<p><a href=\"{recipe_href}\">Vea la receta completa de mousse de chocolate</a></p>"
      },
      {
        "id": "decide",
        "title": "¿Líquida o en polvo? Empiece por la frecuencia en carta",
        "html": "<p>La mousse se conserva en la nevera de todos modos, así que guardar un envase abierto de aquafaba líquida no supone un problema. Lo importante es la rapidez con la que la usa. Sin abrir, ambos formatos se conservan al menos {unopened_months} meses, y la aquafaba en polvo abierta, guardada seca y cerrada, se conserva hasta la fecha de consumo preferente de la bolsa. Un envase de 1 L rinde {batches_1l} tandas de mousse. Si no va a preparar tantas en los {opened_days} días posteriores a su apertura, le conviene más la aquafaba en polvo.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Su obrador</th><th scope=\"col\">Elija</th><th scope=\"col\">Por qué</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Your kitchen\">Pastelería que prepara cada mañana copas de mousse con manga para el mostrador</td><td data-label=\"Pick\">Líquida, Tetrapak de 1 L</td><td data-label=\"Why\">{batches_1l} tandas por envase, se termina con facilidad en menos de {opened_days} días</td></tr>\n<tr><td data-label=\"Your kitchen\">Restaurante con mousse como postre rotativo, unas pocas verrines cada vez</td><td data-label=\"Pick\">En polvo, bolsa de 200 g</td><td data-label=\"Why\">{batches_200g} tandas por bolsa, se conserva seca y cerrada entre cartas</td></tr>\n<tr><td data-label=\"Your kitchen\">Poco espacio en la nevera, mucho almacenamiento seco</td><td data-label=\"Pick\">En polvo</td><td data-label=\"Why\">Las baldas refrigeradas quedan libres para las porciones que acaba de moldear</td></tr>\n<tr><td data-label=\"Your kitchen\">Quiere la aquafaba lista para montar</td><td data-label=\"Pick\">Líquida</td><td data-label=\"Why\">Ya está fría, va directa a la batidora, sin reconstituir</td></tr>\n<tr><td data-label=\"Your kitchen\">Cocina central donde cada local monta su propia mousse</td><td data-label=\"Pick\">En polvo</td><td data-label=\"Why\">La bolsa aguanta una semana tranquila en el local</td></tr>\n<tr><td data-label=\"Your kitchen\">Línea que llena vasos de venta al por menor con porciones medidas</td><td data-label=\"Pick\">Líquida, bag-in-box de 10 L o IBC de 1 T</td><td data-label=\"Why\">Uso continuo, y la preemulsión de chocolate utiliza el mismo líquido</td></tr>\n</tbody>\n</table>\n<p>¿Prefiere la líquida, pero la rotación de postres es irregular? Congélela en porciones, descongélela durante la noche en la nevera y remueva hasta que quede homogénea antes de montarla.</p>"
      },
      {
        "id": "formats",
        "title": "Cómo trabajar con cada formato",
        "html": "<div class=\"va-guide-cols\">\n<div>\n<h3>Líquida</h3>\n<ul>\n<li>Se pesa fría, directa de la nevera a la batidora.</li>\n<li>Se guarda en las mismas baldas refrigeradas que las copas mientras cuajan. Marque la fecha de apertura en el envase.</li>\n<li>Deséchela si huele mal, presenta burbujas o se ha separado.</li>\n</ul>\n</div>\n<div>\n<h3>En polvo</h3>\n<ul>\n<li>{white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma masa de aquafaba líquida. {white_powder} g de polvo sustituyen 1 clara de huevo.</li>\n<li>Para una tanda de mousse: {powder_dose} g de polvo + {water_dose} ml de agua.</li>\n<li>Reconstitúyala con antelación y enfríela. La aquafaba templada da menos volumen.</li>\n</ul>\n</div>\n</div>"
      },
      {
        "id": "fix",
        "title": "Cuando la mousse no sale bien",
        "html": "<table class=\"va-guide-grid va-guide-grid--fix\">\n<thead><tr><th scope=\"col\">Lo que ve</th><th scope=\"col\">Por qué</th><th scope=\"col\">Cómo corregirlo</th></tr></thead>\n<tbody>\n<tr><td data-label=\"What you see\">La mousse se baja al incorporar el chocolate</td><td data-label=\"Why\">El chocolate por encima de {fold_temp} °C ha derretido la espuma</td><td data-label=\"Fix\">Enfríelo a {fold_temp} °C o menos antes de incorporarlo</td></tr>\n<tr><td data-label=\"What you see\">Mousse densa y pesada</td><td data-label=\"Why\">Un exceso de incorporación ha eliminado el aire</td><td data-label=\"Fix\">Incorpore solo hasta que quede integrado</td></tr>\n<tr><td data-label=\"What you see\">La espuma no sube</td><td data-label=\"Why\">Hay grasa en el bol o se añadió el azúcar antes de formar picos suaves</td><td data-label=\"Fix\">Use un bol limpio y añada el azúcar solo cuando se hayan formado picos suaves</td></tr>\n<tr><td data-label=\"What you see\">Se pierde volumen antes de incorporar</td><td data-label=\"Why\">La espuma ha esperado al chocolate</td><td data-label=\"Fix\">Tenga el chocolate frío y listo antes de montar</td></tr>\n<tr><td data-label=\"What you see\">Espuma débil y lenta</td><td data-label=\"Why\">La aquafaba está demasiado templada</td><td data-label=\"Fix\">Móntela fría</td></tr>\n<tr><td data-label=\"What you see\">Espuma irregular de producto congelado</td><td data-label=\"Why\">No se ha descongelado por completo o no se ha removido</td><td data-label=\"Fix\">Descongele por completo y remueva hasta que quede homogénea. Nunca vuelva a congelar</td></tr>\n</tbody>\n</table>"
      }
    ],
    "faq": [
      {
        "q": "¿Cuánta aquafaba necesito para una mousse de chocolate?",
        "a": "{dose} g de aquafaba fría para {yield}, con {sugar} g de azúcar y {chocolate} g de chocolate negro. Sustituye {eggs} claras de huevo. Un Tetrapak de 1 L cubre {batches_1l} tandas y una bolsa de 200 g de polvo cubre {batches_200g}."
      },
      {
        "q": "¿Debería comprar aquafaba líquida o en polvo para mousse?",
        "a": "Depende de la frecuencia con la que prepare una tanda. Si prepara mousse la mayoría de los días, terminará un envase abierto de 1 L en {opened_days} días, así que la líquida funciona. Si la mousse es un postre ocasional, conviene el polvo: entre cartas, la bolsa abierta se mantiene seca y cerrada hasta su fecha de consumo preferente."
      },
      {
        "q": "¿El formato cambia la mousse terminada?",
        "a": "No. Cuando la aquafaba está fría y dosificada, la espuma se comporta igual en el bol. Lo que cambia es cómo maneja el producto antes de la tanda, no el postre en el plato."
      },
      {
        "q": "¿La aquafaba puede sustituir la nata además de la clara de huevo?",
        "a": "Sí. La receta crea toda la estructura con la espuma montada y la cobertura, sin incorporar nata láctea. El cuajado es más ligero y el chocolate se aprecia con claridad."
      },
      {
        "q": "¿Cuánto tiempo se conserva la mousse terminada?",
        "a": "Cuaja durante al menos {set_time} horas en la nevera y después se conserva {keep} días refrigerada en envase cerrado. Es un producto que se prepara con antelación, no un postre hecho al momento."
      },
      {
        "q": "¿Puedo montar aquafaba líquida congelada y descongelada?",
        "a": "Sí. Para mousse se comporta como la fresca, siempre que se descongele lentamente en la nevera y se remueva hasta recuperar una consistencia homogénea. El producto aún parcialmente congelado monta de forma irregular, y la aquafaba descongelada nunca se vuelve a congelar."
      },
      {
        "q": "¿Cómo reconstituyo el polvo para una tanda?",
        "a": "Dosifique por número de claras de huevo: {powder_dose} g de polvo y {water_dose} ml de agua para una tanda. Enfríela antes de ponerla en la batidora. La proporción por clara de huevo: {white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma masa de aquafaba líquida. {white_powder} g de polvo sustituyen 1 clara de huevo."
      },
      {
        "q": "¿Dónde consigo datos para mi propia formulación?",
        "a": "Indíquenos sus volúmenes de mousse, el formato que está considerando y su pauta de producción mediante nuestro [formulario de contacto]({contact_href}). La ficha técnica se envía previa solicitud."
      }
    ]
  },
  "mayonnaise": {
    "lead": "La aquafaba permite hacer una mayonesa vegana espesa y estable, sin yema de huevo. Toda la receta se basa en una proporción: {oil_ratio} de aceite por aquafaba, en peso. Aquí encontrará el método, los errores habituales y cómo decidir si en su obrador conviene más la líquida o la en polvo.",
    "glance": {
      "note": "Una tanda rinde {yield} de mayonesa.",
      "groups": [
        {
          "title": "Líquida",
          "items": [
            {
              "value": "{dose} g",
              "label": "por tanda, con {oil} g de aceite"
            },
            {
              "value": "{batches_1l} tandas",
              "label": "por Tetrapak de 1 L"
            }
          ]
        },
        {
          "title": "En polvo",
          "items": [
            {
              "value": "{powder_dose} g",
              "label": "por tanda, reconstituida con agua"
            },
            {
              "value": "{batches_200g} tandas",
              "label": "por bolsa de 200 g"
            }
          ]
        }
      ]
    },
    "sections": [
      {
        "id": "how",
        "title": "Cómo hacer mayonesa vegana con aquafaba",
        "html": "<p>Aquí la aquafaba sustituye a la yema de huevo, no a la clara. No se monta nada: es una emulsión fría, hecha mediante cizallamiento.</p>\n<ol>\n<li>En un recipiente alto y estrecho, mezcle {dose} g de aquafaba fría con la mostaza, la sal y el zumo de limón o el vinagre.</li>\n<li>Ponga en marcha la batidora de mano y añada {oil} g de aceite en un hilo fino y constante. Mantenga un cizallamiento alto para que la emulsión se forme.</li>\n<li>Cuando espese, pruebe y ajuste la sazón. ¿Queda demasiado espesa? Triture unos gramos de agua fría.</li>\n<li>Pásela a un recipiente limpio y refrigere de inmediato. Si se elabora de forma higiénica, se conserva hasta {keep} días en la nevera.</li>\n</ol>\n<p>¿Tandas grandes? Use una batidora de alto cizallamiento para controlar el tamaño de las gotas y mantener estable la emulsión.</p>\n<p><a href=\"{recipe_href}\">Ver la receta completa de mayonesa</a></p>"
      },
      {
        "id": "decide",
        "title": "¿Líquida o en polvo? Empiece por la frecuencia de uso",
        "html": "<p>Una tanda de mayonesa usa muy poca aquafaba: {dose} g. Por eso, un envase de 1 L rinde {batches_1l} tandas y, una vez abierto, tiene {opened_days} días para usarlo. Si no va a preparar tantas tandas en ese plazo, la opción más adecuada es el polvo: una bolsa de 200 g rinde {batches_200g} tandas y, una vez abierta, se conserva seca y cerrada hasta la fecha de consumo preferente indicada en la bolsa. La mayonesa terminada necesita nevera en ambos casos, así que la decisión depende del envase abierto, no de la salsa.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Su obrador</th><th scope=\"col\">Elija</th><th scope=\"col\">Motivo</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Your kitchen\">Delicatessen o mostrador de sándwiches que prepara mayonesa fresca en cada servicio</td><td data-label=\"Pick\">Líquida, Tetrapak de 1 L</td><td data-label=\"Why\">Se vierte a temperatura de batido y el envase se usa a tiempo</td></tr>\n<tr><td data-label=\"Your kitchen\">Restaurante con mayonesa en un plato de la carta</td><td data-label=\"Pick\">En polvo, bolsa de 200 g</td><td data-label=\"Why\">Un litro abierto duraría más de sus {opened_days} días</td></tr>\n<tr><td data-label=\"Your kitchen\">Cámara frigorífica ya llena de salsa terminada</td><td data-label=\"Pick\">En polvo</td><td data-label=\"Why\">La bolsa no ocupa espacio refrigerado</td></tr>\n<tr><td data-label=\"Your kitchen\">Quiere menos productos fechados en la estación de salsas</td><td data-label=\"Pick\">En polvo</td><td data-label=\"Why\">No hay envase abierto y perecedero que etiquetar, registrar e inspeccionar</td></tr>\n<tr><td data-label=\"Your kitchen\">Productor que mezcla bases de salsa secas</td><td data-label=\"Pick\">En polvo</td><td data-label=\"Why\">Se incorpora seco a la premezcla</td></tr>\n<tr><td data-label=\"Your kitchen\">Cocina central o línea de producción industrial</td><td data-label=\"Pick\">Líquida, bag-in-box de 10 L o IBC de 1 T</td><td data-label=\"Why\">Se dosifica por kilos en cada turno, directamente en la mezcladora de alto cizallamiento</td></tr>\n</tbody>\n</table>\n<p>¿Prefiere la líquida pero prepara mayonesa pocas veces? Congélela en porciones: dos porciones de {white_liquid} g hacen una tanda. Descongele por completo en la nevera y remueva hasta homogeneizar antes de batir.</p>"
      },
      {
        "id": "formats",
        "title": "Cómo trabajar con cada formato",
        "html": "<div class=\"va-guide-cols\">\n<div>\n<h3>Líquida</h3>\n<ul>\n<li>Una vez abierta se conserva en la nevera, por lo que está a temperatura de batido al verterla.</li>\n<li>Se pesa con cualquier báscula de cocina.</li>\n<li>Deséchela si huele mal, presenta burbujas o se ha separado.</li>\n</ul>\n</div>\n<div>\n<h3>En polvo</h3>\n<ul>\n<li>{white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma cantidad de aquafaba líquida. {white_powder} g de polvo sustituyen 1 clara de huevo.</li>\n<li>Para una tanda de mayonesa: {powder_dose} g de polvo + {water_dose} ml de agua. Use una báscula de precisión.</li>\n<li>Reconstituya con agua fría o enfríela hasta {chill} °C antes de batir.</li>\n</ul>\n</div>\n</div>"
      },
      {
        "id": "fix",
        "title": "Cuando la emulsión falla",
        "html": "<table class=\"va-guide-grid va-guide-grid--fix\">\n<thead><tr><th scope=\"col\">Qué observa</th><th scope=\"col\">Motivo</th><th scope=\"col\">Solución</th></tr></thead>\n<tbody>\n<tr><td data-label=\"What you see\">La emulsión no llega a formarse</td><td data-label=\"Why\">El aceite se añadió demasiado rápido o faltó cizallamiento</td><td data-label=\"Fix\">Añada un hilo fino y constante con la batidora a máxima velocidad</td></tr>\n<tr><td data-label=\"What you see\">Emulsión lenta e inestable</td><td data-label=\"Why\">La aquafaba está demasiado caliente</td><td data-label=\"Fix\">Úsela a {chill} °C</td></tr>\n<tr><td data-label=\"What you see\">Demasiado espesa para trabajar</td><td data-label=\"Why\">La emulsión se ha espesado</td><td data-label=\"Fix\">Triture unos gramos de agua fría, no añada más aceite</td></tr>\n<tr><td data-label=\"What you see\">Inestable en tandas grandes</td><td data-label=\"Why\">No se controla el tamaño de las gotas</td><td data-label=\"Fix\">Use una batidora de alto cizallamiento</td></tr>\n<tr><td data-label=\"What you see\">Resultado líquido con producto congelado</td><td data-label=\"Why\">La aquafaba descongelada ha quedado más líquida</td><td data-label=\"Fix\">Remueva hasta homogeneizar. Si sigue líquida, reduzca brevemente a fuego bajo</td></tr>\n<tr><td data-label=\"What you see\">Conservación inferior a {keep} días</td><td data-label=\"Why\">Higiene deficiente o refrigeración tardía</td><td data-label=\"Fix\">Use un recipiente limpio y refrigere inmediatamente</td></tr>\n</tbody>\n</table>"
      }
    ],
    "faq": [
      {
        "q": "¿Cuánta aquafaba necesito para hacer mayonesa vegana?",
        "a": "{dose} g de aquafaba fría y {oil} g de aceite rinden {yield} de mayonesa, con una proporción de aceite y aquafaba de {oil_ratio} en peso. Un Tetrapak de 1 L rinde {batches_1l} tandas y una bolsa de 200 g de polvo rinde {batches_200g}."
      },
      {
        "q": "¿Mi obrador debe comprar aquafaba líquida o en polvo para mayonesa?",
        "a": "Cuente sus tandas. Solo un obrador que emulsiona a diario termina un envase abierto de 1 L dentro de {opened_days} días. Si prepara mayonesa de vez en cuando, elija el polvo: seca y cerrada, la bolsa abierta se conserva hasta su fecha de consumo preferente."
      },
      {
        "q": "¿El formato cambia el sabor de la salsa?",
        "a": "No. Reconstituido con agua, el polvo da la misma aquafaba que el líquido, con el mismo peso, así que cambiar de formato no modifica la salsa. Las versiones con hierbas, ajo o especias usan la misma base y la misma dosis de aquafaba."
      },
      {
        "q": "¿Cómo reconstituyo el polvo para una tanda?",
        "a": "Dosifique por número de claras: {powder_dose} g de polvo y {water_dose} ml de agua para una tanda. La regla por clara de huevo es: {white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma cantidad de aquafaba líquida. {white_powder} g de polvo sustituyen 1 clara de huevo. Use agua fría o enfríela hasta {chill} °C antes de batir."
      },
      {
        "q": "¿Puedo cambiar una fórmula en uso de un formato a otro?",
        "a": "Sí. {white_liquid} g de líquido equivalen a {white_powder} g de polvo reconstituido con agua, por lo que el peso de aquafaba se convierte directamente. La proporción de aceite, la mostaza y el ácido no cambian."
      },
      {
        "q": "¿Cuánto tiempo se conserva la mayonesa de aquafaba?",
        "a": "Hasta {keep} días en la nevera, siempre que se haya elaborado en condiciones higiénicas, guardado en un recipiente limpio y enfriado justo después de batir."
      },
      {
        "q": "¿Puedo congelar la líquida si mi rotación es lenta?",
        "a": "Sí. La mayonesa es una de las preparaciones en las que la aquafaba descongelada funciona igual que la fresca. Congele porciones hasta {freeze_months} meses, descongele por completo y remueva hasta recuperar una textura homogénea antes de emulsionar. No vuelva a congelar una porción descongelada."
      },
      {
        "q": "¿Qué añade un envase abierto a mis registros HACCP?",
        "a": "Un envase de líquido abierto es un producto perecedero con fecha en la estación de salsas: debe registrarse, mantenerse frío e inspeccionarse antes de usarlo. La mayonesa es cruda y se sirve fría, por lo que esta comprobación es importante. Una bolsa seca cerrada no crea este punto de control."
      },
      {
        "q": "¿Qué envase conviene para una línea de producción continua?",
        "a": "Las líneas continuas usan el líquido: bag-in-box para cocinas centrales e IBC de 1 T cuando la aquafaba se dosifica por kilos en cada turno. Solicite la ficha técnica e indique sus volúmenes mediante nuestro [formulario de contacto]({contact_href})."
      }
    ]
  },
  "baking": {
    "lead": "La aquafaba para repostería puede sustituir huevos enteros o solo claras, desde genovesas hasta brioches. Calcule {egg_liquid} g por cada huevo que sustituya. Verá cómo incorporarla en cada elaboración, qué ajustar en su receta y qué formato se adapta a su producción.",
    "glance": {
      "note": "Un huevo entero = {egg_liquid} g de aquafaba líquida.",
      "groups": [
        {
          "title": "Líquida",
          "items": [
            {
              "value": "{white_liquid} g",
              "label": "por clara de huevo"
            },
            {
              "value": "{whites_1l} claras de huevo",
              "label": "de un Tetrapak de 1 L"
            }
          ]
        },
        {
          "title": "En polvo",
          "items": [
            {
              "value": "{white_powder} g",
              "label": "por clara de huevo, reconstituida con agua"
            },
            {
              "value": "{whites_200g} claras de huevo",
              "label": "de una bolsa de 200 g"
            }
          ]
        }
      ]
    },
    "sections": [
      {
        "id": "how",
        "title": "Cómo usar aquafaba en sus elaboraciones",
        "html": "<p>La aquafaba cumple tres funciones en repostería: atrapa aire, liga y retiene humedad. Por eso se usa de dos formas. Móntela cuando sustituya claras de huevo. Incorpórela tal cual cuando sustituya la función ligante y la humedad de los huevos enteros.</p>\n<table class=\"va-guide-grid va-guide-grid--wrap\">\n<thead><tr><th scope=\"col\">Qué prepara</th><th scope=\"col\">Cómo incorporar la aquafaba</th><th scope=\"col\">Qué aporta</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Qué prepara\">Bizcochos esponjosos y genovesas</td><td data-label=\"Cómo incorporar la aquafaba\">Montada a {chill} °C, incorporada con suavidad y sin esperar</td><td data-label=\"Qué aporta\">El aire</td></tr>\n<tr><td data-label=\"Qué prepara\">Pasteles, galletas y muffins</td><td data-label=\"Cómo incorporar la aquafaba\">Mezclada con el azúcar antes de añadir la grasa</td><td data-label=\"Qué aporta\">Una emulsión más estable</td></tr>\n<tr><td data-label=\"Qué prepara\">Masas con mucho azúcar</td><td data-label=\"Cómo incorporar la aquafaba\">Montada primero con parte del azúcar y después combinada con las grasas</td><td data-label=\"Qué aporta\">Volumen que se mantiene durante el horneado</td></tr>\n<tr><td data-label=\"Qué prepara\">Galletas y brownies</td><td data-label=\"Cómo incorporar la aquafaba\">Añadida directamente, sin montar</td><td data-label=\"Qué aporta\">Unión y humedad</td></tr>\n<tr><td data-label=\"Qué prepara\">Brioches y bollos dulces</td><td data-label=\"Cómo incorporar la aquafaba\">Sin montar, junto con los líquidos de la masa</td><td data-label=\"Qué aporta\">Ternura y conservación</td></tr>\n</tbody>\n</table>\n<p>¿Sustituye huevos enteros? La aquafaba aporta más agua que el huevo. Reduzca ligeramente la leche o el agua, o aumente los ingredientes secos, y hornee por completo. Si sustituye solo las claras, como en merengues o macarons, normalmente no necesita hacer ajustes.</p>\n<p><a href=\"{recipe_href}\">Lea la guía completa para hornear con aquafaba</a></p>"
      },
      {
        "id": "decide",
        "title": "¿Líquida o en polvo? Empiece por la frecuencia de sus elaboraciones sin huevo",
        "html": "<p>Reconstituida con agua, la aquafaba en polvo aporta a la masa la misma cantidad de agua que la líquida, por lo que el trabajo con la receta es idéntico. La elección depende del ritmo y del almacenamiento. Un Tetrapak de 1 L sustituye {eggs_1l} huevos enteros o {whites_1l} claras de huevo y, una vez abierto, se usa en {opened_days} días en la nevera. Una bolsa de 200 g sustituye {whites_200g} claras de huevo y, una vez abierta, se conserva seca y cerrada hasta la fecha de consumo preferente indicada en la bolsa.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Su cocina</th><th scope=\"col\">Elija</th><th scope=\"col\">Por qué</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Su cocina\">Obrador con una línea sin huevo cada día</td><td data-label=\"Elija\">Líquida, Tetrapak de 1 L</td><td data-label=\"Por qué\">Un envase abierto se termina mucho antes de {opened_days} días</td></tr>\n<tr><td data-label=\"Su cocina\">Cocina con pedidos veganos ocasionales</td><td data-label=\"Elija\">En polvo, bolsa de 200 g</td><td data-label=\"Por qué\">Reconstituya lo que necesite el pedido, el resto se conserva seco y cerrado hasta la fecha de consumo preferente</td></tr>\n<tr><td data-label=\"Su cocina\">Bizcochos esponjosos y genovesas montados para ganar volumen</td><td data-label=\"Elija\">Líquida</td><td data-label=\"Por qué\">El envase abierto ya está a temperatura para montar</td></tr>\n<tr><td data-label=\"Su cocina\">Estantes refrigerados destinados a cremas y rellenos</td><td data-label=\"Elija\">En polvo</td><td data-label=\"Por qué\">Se almacena en un estante seco</td></tr>\n<tr><td data-label=\"Su cocina\">Línea diaria y pedidos irregulares</td><td data-label=\"Elija\">Ambas</td><td data-label=\"Por qué\">La equivalencia es fija, así que una receta funciona con cualquiera de las dos</td></tr>\n<tr><td data-label=\"Su cocina\">Línea de producción industrial o restauración con varios locales</td><td data-label=\"Elija\">Líquida, bag-in-box de 10 L o IBC de 1 T</td><td data-label=\"Por qué\">Dosificación continua, sin paso de reconstitución</td></tr>\n</tbody>\n</table>\n<p>¿Tiene una rotación irregular, pero prefiere la líquida? Congelarla en porciones funciona, a cambio de espacio en el congelador, una descongelación durante la noche y una comprobación de viscosidad. Ese es el proceso que elimina la aquafaba en polvo.</p>"
      },
      {
        "id": "formats",
        "title": "Trabajo con cada formato",
        "html": "<div class=\"va-guide-cols\">\n<div>\n<h3>Líquida</h3>\n<ul>\n<li>Pese {egg_liquid} g por huevo entero o {white_liquid} g por clara de huevo, directamente del envase.</li>\n<li>Deséchela si huele mal, tiene burbujas o se ha separado.</li>\n</ul>\n</div>\n<div>\n<h3>En polvo</h3>\n<ul>\n<li>{white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma cantidad de aquafaba líquida. {white_powder} g de polvo sustituyen 1 clara de huevo.</li>\n<li>Para elaboraciones montadas, enfríela primero a {chill} °C. Para masas y batidos, incorpórela tal cual.</li>\n</ul>\n</div>\n</div>"
      },
      {
        "id": "fix",
        "title": "Cuando la elaboración no sale bien",
        "html": "<table class=\"va-guide-grid va-guide-grid--fix\">\n<thead><tr><th scope=\"col\">Lo que observa</th><th scope=\"col\">Por qué</th><th scope=\"col\">Solución</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Lo que observa\">Bizcocho plano</td><td data-label=\"Por qué\">La espuma esperó demasiado o se incorporó con demasiada fuerza</td><td data-label=\"Solución\">Incorpórela enseguida y con suavidad</td></tr>\n<tr><td data-label=\"Lo que observa\">Masa fluida y húmeda</td><td data-label=\"Por qué\">Se sustituyeron los huevos enteros en la misma proporción, sin reducir el agua</td><td data-label=\"Solución\">Reduzca ligeramente la leche o el agua, o añada ingredientes secos</td></tr>\n<tr><td data-label=\"Lo que observa\">Centro húmedo</td><td data-label=\"Por qué\">El agua adicional prolonga el horneado</td><td data-label=\"Solución\">Hornee por completo antes de sacarlo</td></tr>\n<tr><td data-label=\"Lo que observa\">Espuma débil</td><td data-label=\"Por qué\">La aquafaba está demasiado caliente</td><td data-label=\"Solución\">Móntela a {chill} °C</td></tr>\n<tr><td data-label=\"Lo que observa\">Espuma o poder ligante débil de producto congelado</td><td data-label=\"Por qué\">La aquafaba descongelada ha quedado más líquida</td><td data-label=\"Solución\">Redúzcala brevemente a fuego bajo. No la vuelva a congelar</td></tr>\n<tr><td data-label=\"Lo que observa\">La vida útil del producto ha cambiado</td><td data-label=\"Por qué\">Cambiar la humedad modifica la actividad de agua</td><td data-label=\"Solución\">Vuelva a comprobar la vida útil y la estabilidad microbiológica tras reformular</td></tr>\n</tbody>\n</table>"
      }
    ],
    "faq": [
      {
        "q": "¿Cuánta aquafaba sustituye un huevo en repostería?",
        "a": "{egg_liquid} g de aquafaba líquida sustituyen un huevo entero y {white_liquid} g sustituyen una clara de huevo. En polvo, son {white_powder} g por clara de huevo, reconstituidos con agua. Son valores de partida: ajuste los demás líquidos para mantener la consistencia de su masa."
      },
      {
        "q": "¿La aquafaba puede sustituir huevos enteros o solo claras?",
        "a": "Ambos. Montada, sustituye las claras y aporta aire a bizcochos esponjosos y genovesas. Sin montar, sustituye la función ligante y la humedad de un huevo entero, como en galletas, brownies y masas enriquecidas."
      },
      {
        "q": "¿Mi obrador debe comprar aquafaba líquida o en polvo?",
        "a": "Depende de su ritmo de producción sin huevo. Una línea diaria termina un envase abierto de 1 L en {opened_days} días, por lo que la líquida funciona. Los pedidos veganos ocasionales requieren polvo: seca y cerrada, la bolsa abierta se conserva hasta su fecha de consumo preferente."
      },
      {
        "q": "¿Cómo reconstituyo la aquafaba en polvo?",
        "a": "Dosifique según el número de claras de huevo. La proporción por clara es: {white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma cantidad de aquafaba líquida. {white_powder} g de polvo sustituyen 1 clara de huevo. Para elaboraciones montadas, enfríela a {chill} °C antes de incorporarla a la batidora."
      },
      {
        "q": "¿La aquafaba en polvo evita el ajuste de receta que necesita la líquida?",
        "a": "No. Reconstituida con agua, aporta la misma cantidad de agua a la masa, por lo que debe reducir ligeramente los demás líquidos o aumentar los ingredientes secos. La bolsa cambia la rotación y el almacenamiento, no la formulación."
      },
      {
        "q": "¿Qué formato conviene para brioches y otras masas enriquecidas?",
        "a": "Cualquiera de los dos. La aquafaba se incorpora sin montar con los líquidos de la masa, para aportar ternura y conservación, así que la temperatura de montado no influye. Elija según la frecuencia con que prepare esa masa y el espacio disponible para guardar el envase."
      },
      {
        "q": "¿Cómo sé que un envase de aquafaba líquida abierto ya no se puede usar?",
        "a": "Un olor agrio, burbujas en el envase o un aspecto separado indican que debe desecharse, no usarse para hornear. Lo mismo ocurre con un envase conservado por encima de {opened_temp_max} °C o durante más de {opened_days} días después de abrirlo."
      },
      {
        "q": "¿Un obrador puede tener ambos formatos?",
        "a": "Sí, y varios lo hacen: líquida para la línea diaria sin huevo y bolsa para pedidos irregulares. La equivalencia es fija, por lo que una receta desarrollada con un formato funciona con el otro."
      },
      {
        "q": "¿Dónde obtengo especificaciones para producción industrial?",
        "a": "Solicite la ficha técnica mediante nuestro [formulario de contacto]({contact_href}). Para volúmenes de bag-in-box o IBC, describa su línea y volumen mensual y nos pondremos en contacto con usted."
      }
    ]
  },
  "macarons": {
    "lead": "Sí, puede hacer macarons sin claras de huevo. Solo tiene que usar {dose} g de aquafaba en lugar de las claras y mantener el resto de su receta tal como está. Le indicamos cada paso, qué debe vigilar durante el proceso y cómo elegir entre líquida y en polvo.",
    "glance": {
      "note": "Una tanda rinde {yield}.",
      "groups": [
        {
          "title": "Líquida",
          "items": [
            {
              "value": "{dose} g",
              "label": "por tanda, en lugar de {eggs} claras de huevo"
            },
            {
              "value": "{batches_1l} tandas",
              "label": "de un Tetrapak de 1 L"
            }
          ]
        },
        {
          "title": "En polvo",
          "items": [
            {
              "value": "{powder_dose} g",
              "label": "por tanda, mezclada con agua"
            },
            {
              "value": "{batches_200g} tandas",
              "label": "de una bolsa de 200 g"
            }
          ]
        }
      ]
    },
    "sections": [
      {
        "id": "how",
        "title": "Cómo hacer macarons con aquafaba",
        "html": "<p>La aquafaba sustituye únicamente las claras de huevo, por lo que la harina de almendra, el azúcar glas y el azúcar extrafino de su fórmula se mantienen igual. La espuma debe resistir dos pasos, el mezclado y el reposo, así que el momento importa más que el propio montado.</p>\n<ol>\n<li>Tamise juntos la harina de almendra y el azúcar glas, y resérvelos. Prepare las bandejas ahora.</li>\n<li>Monte {dose} g de aquafaba fría a velocidad alta en un bol limpio y sin grasa, hasta obtener picos suaves. Añada el crémor tártaro y después {sugar} g de azúcar extrafino poco a poco, hasta lograr picos firmes y brillantes.</li>\n<li>Incorpore la mezcla seca en tres veces. Deténgase cuando la masa caiga de la espátula en cintas espesas y lentas.</li>\n<li>Forme discos de 3 a 4 cm sobre papel de horno, con una separación uniforme.</li>\n<li>Deje reposar a temperatura ambiente hasta que se forme una película seca: {rest} minutos, según la humedad.</li>\n<li>Hornee a {bake} °C, sin ventilador, durante {bake_time} minutos. Deje enfriar por completo en la bandeja antes de manipularlos.</li>\n<li>Empareje, rellene y refrigere durante {mature} horas antes de servir, para que desarrolle la textura.</li>\n</ol>\n<p><a href=\"{recipe_href}\">Ver la receta completa de macarons</a></p>"
      },
      {
        "id": "decide",
        "title": "¿Líquida o en polvo? Empiece por la frecuencia de uso",
        "html": "<p>Sus macarons ya maduran en la nevera, así que mantener fría una aquafaba líquida abierta es sencillo. Lo importante es la rapidez con que la usa. Un envase de 1 L rinde {batches_1l} tandas de macarons. Si no va a hornear tantas en los {opened_days} días posteriores a abrirlo, le conviene más la aquafaba en polvo: una bolsa de 200 g rinde {batches_200g} tandas y, una vez abierta, se conserva seca y cerrada hasta la fecha de consumo preferente indicada en la bolsa. Sin abrir, ambas se conservan al menos {unopened_months} meses a temperatura ambiente.</p>\n<table class=\"va-guide-grid\">\n<thead><tr><th scope=\"col\">Su obrador</th><th scope=\"col\">Elija</th><th scope=\"col\">Motivo</th></tr></thead>\n<tbody>\n<tr><td data-label=\"Your kitchen\">Obrador que escudilla tapas la mayoría de los días de servicio</td><td data-label=\"Pick\">Líquida, Tetrapak de 1 L</td><td data-label=\"Why\">{batches_1l} tandas por envase, consumido en {opened_days} días</td></tr>\n<tr><td data-label=\"Your kitchen\">Tienda que hornea macarons por encargo</td><td data-label=\"Pick\">En polvo, bolsa de 200 g</td><td data-label=\"Why\">Cubre los intervalos largos entre tandas</td></tr>\n<tr><td data-label=\"Your kitchen\">Nevera ya llena de macarons y ganache en maduración</td><td data-label=\"Pick\">En polvo</td><td data-label=\"Why\">Se conserva seca y cerrada, fuera de la cámara frigorífica</td></tr>\n<tr><td data-label=\"Your kitchen\">Monta en cuanto prepara las bandejas</td><td data-label=\"Pick\">Líquida</td><td data-label=\"Why\">Fría y lista para las varillas, sin necesidad de reconstituirla</td></tr>\n<tr><td data-label=\"Your kitchen\">Línea de pastelería vegetal que escudilla de forma continua</td><td data-label=\"Pick\">Líquida, bag-in-box de 10 L o IBC de 1 T</td><td data-label=\"Why\">El suministro no se detiene y la cadena de frío corresponde a la planta</td></tr>\n</tbody>\n</table>\n<p>La aquafaba en polvo no es un atajo de mezcla seca. Primero se monta sola, así que reconstituya el polvo con agua antes de que se acerque a la harina de almendra.</p>"
      },
      {
        "id": "formats",
        "title": "Cómo trabajar con cada formato",
        "html": "<div class=\"va-guide-cols\">\n<div>\n<h3>Líquida</h3>\n<ul>\n<li>Mantiene frío el envase abierto, como requiere la receta para montar.</li>\n<li>Comparte la nevera con sus macarons en maduración, así que marque la fecha de apertura en el envase.</li>\n<li>Deséchela si huele mal, presenta burbujas o se ha separado.</li>\n</ul>\n</div>\n<div>\n<h3>En polvo</h3>\n<ul>\n<li>{white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma cantidad de aquafaba líquida. {white_powder} g de polvo sustituyen 1 clara de huevo.</li>\n<li>Para una tanda de macarons: {powder_dose} g de polvo + {water_dose} ml de agua.</li>\n<li>Reconstitúyala y enfríela antes de montarla. La aquafaba fría monta más rápido y forma una espuma más estable.</li>\n</ul>\n</div>\n</div>"
      },
      {
        "id": "fix",
        "title": "Cuando las tapas salen mal",
        "html": "<table class=\"va-guide-grid va-guide-grid--fix\">\n<thead><tr><th scope=\"col\">Qué observa</th><th scope=\"col\">Motivo</th><th scope=\"col\">Solución</th></tr></thead>\n<tbody>\n<tr><td data-label=\"What you see\">La espuma no gana volumen</td><td data-label=\"Why\">Grasa en el bol o las varillas</td><td data-label=\"Fix\">Desengrase todo antes de empezar</td></tr>\n<tr><td data-label=\"What you see\">El merengue se baja antes de escudillar</td><td data-label=\"Why\">Ha esperado mientras preparaba la mezcla seca o las bandejas</td><td data-label=\"Fix\">Tamice y prepare primero las bandejas, monte al final</td></tr>\n<tr><td data-label=\"What you see\">Las tapas pierden volumen</td><td data-label=\"Why\">Ha mezclado más allá del punto de cinta o ha mezclado con brusquedad</td><td data-label=\"Fix\">Deténgase cuando vea cintas espesas y lentas</td></tr>\n<tr><td data-label=\"What you see\">No se forma película tras el reposo</td><td data-label=\"Why\">Ambiente húmedo</td><td data-label=\"Fix\">Deje reposar más tiempo y compruebe al tacto, no con el reloj</td></tr>\n<tr><td data-label=\"What you see\">Las tapas sueltan líquido durante la conservación</td><td data-label=\"Why\">El azúcar no se ha disuelto por completo</td><td data-label=\"Fix\">Añada el azúcar extrafino poco a poco</td></tr>\n<tr><td data-label=\"What you see\">Las tapas se ablandan durante la conservación</td><td data-label=\"Why\">Las tapas absorben humedad del aire</td><td data-label=\"Fix\">Conserve en un lugar con poca humedad</td></tr>\n</tbody>\n</table>"
      }
    ],
    "faq": [
      {
        "q": "¿Cuánta aquafaba necesito para hacer macarons?",
        "a": "{dose} g de aquafaba fría para {yield}, con {sugar} g de azúcar extrafino. Sustituye {eggs} claras de huevo. Un Tetrapak de 1 L rinde {batches_1l} tandas y una bolsa de 200 g de polvo rinde {batches_200g}."
      },
      {
        "q": "¿Mi obrador debe comprar aquafaba líquida o en polvo?",
        "a": "Cuente sus tandas. Si escudilla con suficiente frecuencia para terminar un envase abierto de 1 L en {opened_days} días, la líquida sigue su ritmo. Si hornea macarons por encargo, elija el polvo: seca y cerrada, la bolsa abierta se conserva hasta su fecha de consumo preferente."
      },
      {
        "q": "¿Tengo que ajustar el resto de mi fórmula?",
        "a": "No. Los macarons sustituyen únicamente las claras de huevo, no los huevos enteros, por lo que el cambio es directo. La harina de almendra, el azúcar glas y el azúcar extrafino se mantienen exactamente igual en su fórmula."
      },
      {
        "q": "¿Debo añadir un estabilizante ácido al merengue?",
        "a": "La receta lo considera opcional. El crémor tártaro o el ácido cítrico se añaden cuando ya hay picos suaves y antes del azúcar extrafino, y ayudan a sostener la espuma durante el mezclado y el reposo. Añádalo a la espuma, nunca a la mezcla seca."
      },
      {
        "q": "¿Cambia el tiempo de reposo en un ambiente húmedo?",
        "a": "Sí, y debe comprobarlo al tacto. Las tapas están listas cuando la superficie se siente seca al tocarla suavemente con un dedo. En un ambiente húmedo, esa película se forma despacio, así que {rest} minutos son una referencia, no una regla."
      },
      {
        "q": "¿Cuánto tiempo se conserva un envase abierto?",
        "a": "La aquafaba líquida abierta se conserva cerrada entre {opened_temp} °C y se usa en {opened_days} días. Confíe también en sus sentidos: un olor agrio, burbujas o separación indican que no debe usarla en el merengue. La aquafaba en polvo abierta, seca y cerrada, se conserva hasta la fecha de consumo preferente indicada en la bolsa."
      },
      {
        "q": "¿Cómo reconstituyo el polvo para una tanda?",
        "a": "Dosifique según el número de claras: {powder_dose} g de polvo y {water_dose} ml de agua para una tanda. Enfríela antes de montarla. La proporción por clara de huevo es: {white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma cantidad de aquafaba líquida. {white_powder} g de polvo sustituyen 1 clara de huevo."
      },
      {
        "q": "¿Pueden enviarme la ficha técnica para mi expediente de producción?",
        "a": "Sí, enviamos la ficha técnica previa solicitud. Use nuestro [formulario de contacto]({contact_href}) para describir su producción, sus centros y el formato que está considerando."
      }
    ]
  }
};
