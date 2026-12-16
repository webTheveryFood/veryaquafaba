// process pages: Spanish (full language, 16 December 2026). Written by seo/es-tr/import.mjs from the translated pieces;
// fix a sentence in seo/es-tr/local/ or fixed.json and run the import again, never here.
export default {
  "meringue": {
    "title": "Merengue con aquafaba paso a paso | VERY AQUAFABA",
    "h1": "Cómo hacer merengue con aquafaba: la ficha paso a paso",
    "description": "Ficha de proceso imprimible del merengue VERY AQUAFABA: cada paso con su valor de referencia, una columna para su tanda y los controles si una bandeja falla.",
    "lead": "En el merengue, la diferencia entre una bandeja buena y una pegajosa son unos pocos grados y unos pocos minutos. Esta ficha es la forma de detectarlos: la receta de merengue de VERY AQUAFABA como lista de control que imprime, rellena sobre la marcha y guarda.",
    "powderNote": "Polvo: reconstituya {powder_dose} g de polvo VERY AQUAFABA con {water_dose} ml de agua antes del paso 1 y enfríelo a {chill} °C.",
    "steps": [
      {
        "step": "Enfriar la aquafaba",
        "reference": "{chill} °C"
      },
      {
        "step": "Desengrasar el bol y las varillas",
        "reference": "Sin grasa, sin restos"
      },
      {
        "step": "Montar a velocidad alta hasta picos suaves",
        "reference": "{dose} g, {whip} min"
      },
      {
        "step": "Añadir el estabilizante opcional mientras se monta",
        "reference": "2 g de crémor tártaro o 1 g de ácido cítrico"
      },
      {
        "step": "Añadir el azúcar a velocidad media, una cucharada cada vez",
        "reference": "{sugar} g de azúcar extrafino"
      },
      {
        "step": "Volver a velocidad alta hasta que esté brillante y firme",
        "reference": "Picos firmes"
      },
      {
        "step": "Formar con la manga de inmediato",
        "reference": "3 a 4 cm"
      },
      {
        "step": "Secar sin ventilador",
        "reference": "{bake} °C, {bake_time} h"
      },
      {
        "step": "Enfriar en la bandeja y guardar en hermético",
        "reference": "Temperatura ambiente, sobre desecante"
      }
    ],
    "checks": [
      {
        "see": "La espuma no llega a su volumen",
        "check": "Grasa en el bol o en las varillas",
        "fix": "Desengrasar todo antes de empezar"
      },
      {
        "see": "La espuma sube despacio y queda débil",
        "check": "Aquafaba demasiado templada",
        "fix": "Enfriar primero a {chill} °C"
      },
      {
        "see": "Gotas de almíbar en los merengues guardados",
        "check": "El azúcar entró más rápido de lo que se disolvía",
        "fix": "Una cucharada cada vez, a velocidad media"
      },
      {
        "see": "Pérdida de volumen antes de formar",
        "check": "El bol se quedó esperando",
        "fix": "Formar y secar en cuanto haya picos firmes"
      },
      {
        "see": "Los merengues se ablandan y se pegan",
        "check": "El merengue absorbe la humedad del aire",
        "fix": "Guardar en hermético en un lugar seco, con un sobre desecante"
      }
    ],
    "sections": [
      {
        "id": "use",
        "title": "Cómo usar esta ficha",
        "html": "<p>Imprima una por tanda y téngala junto a la batidora, con la <a href=\"{recipe_href}\">receta completa del merengue</a> a mano si necesita el método en detalle. Sobre la marcha, anote en la última columna lo que hizo de verdad: la temperatura a la que entró la aquafaba, cuánto tardó en llegar a picos suaves, cuánto tiempo estuvo la bandeja en el horno. La mayoría de las veces coincidirá con la referencia. Cuando no, tendrá la causa por escrito antes de que nadie pruebe un merengue.</p>\n<p>Guarde las fichas rellenas. Una tanda que falló vale tanto como una que salió bien, porque quien hornee después parte de lo que usted aprendió en lugar de volver a descubrirlo. Y si una tanda sale mal y no ve por qué, envíenos la ficha: es la forma más rápida de que le ayudemos.</p>"
      },
      {
        "id": "before",
        "title": "Antes de montar la aquafaba para merengue",
        "html": "<p>Tres cosas deciden la mayoría de las tandas antes de encender la batidora:</p>\n<ul>\n<li>La aquafaba está fría, recién sacada de la nevera a {chill} °C. El polvo reconstituido se enfría al mismo punto.</li>\n<li>El bol y las varillas están bien limpios. La espuma de aquafaba no tiene grasa propia, y una película de grasa le recorta el volumen.</li>\n<li>Los {sugar} g de azúcar extrafino están pesados y a mano, porque entran de cucharada en cucharada y no querrá pararse a pesarlos.</li>\n</ul>"
      },
      {
        "id": "look",
        "title": "Cómo saber si cada paso va bien",
        "html": "<p>La ficha le da el valor de referencia. Así sabe, paso a paso, que lo ha alcanzado:</p>\n<ul>\n<li><strong>Paso 3, picos suaves.</strong> Levante las varillas: la espuma mantiene la forma, pero la punta se dobla. En la tanda de referencia llega hacia los {whip} minutos a velocidad alta. Un bol más lleno tarda más, así que fíese del pico, no del reloj.</li>\n<li><strong>Paso 5, el azúcar.</strong> Cada cucharada desaparece en la espuma antes de que entre la siguiente. Si nota granos contra la pared del bol, espere. El azúcar sin disolver es lo que luego rezuma del merengue terminado durante la conservación.</li>\n<li><strong>Paso 6, picos firmes.</strong> El pico queda recto al levantar las varillas y la espuma brilla. Llega con la última parte del azúcar. Es la señal para formar, no para dejar el bol un minuto.</li>\n<li><strong>Paso 7, formado.</strong> Montoncitos de 3 a 4 cm sobre papel de horno, bien espaciados. La espuma de aquafaba aguanta menos que la de clara, así que el bol que espera mientras se monta otro pierde volumen.</li>\n<li><strong>Paso 8, secado.</strong> A {bake} °C sin ventilador, los merengues no se hornean, se secan. Están listos cuando están secos hasta el centro, hacia las {bake_time} horas para este tamaño. Las formas más grandes necesitan más tiempo. Un centro pegajoso significa que salieron demasiado pronto.</li>\n<li><strong>Paso 9, enfriado.</strong> Del todo fríos en la bandeja antes de moverlos, y después a un recipiente hermético con un sobre desecante si lo tiene. El merengue absorbe la humedad del aire, así que el recipiente cuenta tanto como el horno.</li>\n</ul>"
      }
    ],
    "faq": [
      {
        "q": "¿Cómo sé si la espuma ha llegado a picos firmes?",
        "a": "Levante las varillas: el pico queda recto sin doblarse y la espuma brilla. La tanda de referencia llega a picos suaves en {whip} minutos. El azúcar entra después, y el pico firme llega con la última parte del azúcar."
      },
      {
        "q": "¿Puedo dejar la espuma montada esperando mientras el horno está ocupado?",
        "a": "No. Forme y seque en cuanto tenga picos firmes. Si el horno está lleno, monte el siguiente bol más tarde en lugar de dejar esperando un bol terminado."
      },
      {
        "q": "Los merengues quedan pegajosos por dentro. ¿Qué reviso?",
        "a": "El secado: {bake} °C sin ventilador durante las {bake_time} horas completas, hasta que estén secos por dentro, y después un enfriado completo en la bandeja. Las formas de más de 3 a 4 cm necesitan más tiempo que el de referencia."
      },
      {
        "q": "¿El polvo sigue la misma ficha?",
        "a": "Sí. Reconstituya {powder_dose} g de polvo con {water_dose} ml de agua, enfríelo a {chill} °C y empiece en el paso 1. La regla por clara: {white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma masa de aquafaba líquida."
      },
      {
        "q": "¿Puedo enviar esta ficha con una consulta técnica?",
        "a": "Sí. Rellene la columna de su tanda, anote lo que vio y descríbalo en nuestro [formulario de contacto]({contact_href}) o en el formulario de consulta profesional de abajo. La ficha rellena es la forma más rápida de que le ayudemos."
      }
    ]
  },
  "chocolate-mousse": {
    "title": "Mousse de chocolate con aquafaba paso a paso",
    "h1": "Cómo hacer mousse de chocolate con aquafaba: la ficha paso a paso",
    "description": "Ficha de proceso imprimible de la mousse VERY AQUAFABA: temperaturas del chocolate, montado, mezcla y cuajado, una columna para su tanda y los controles.",
    "lead": "La mousse de chocolate es una receta de dos temperaturas, y solo se sostiene si el chocolate se encuentra con la espuma a la temperatura correcta. Esta ficha es la forma de asegurarlo: la receta de mousse de VERY AQUAFABA como lista de control que imprime, rellena sobre la marcha y guarda.",
    "powderNote": "Polvo: reconstituya {powder_dose} g de polvo VERY AQUAFABA con {water_dose} ml de agua con antelación y enfríelo antes del paso 3.",
    "steps": [
      {
        "step": "Fundir la cobertura negra",
        "reference": "{chocolate} g, 45 a 50 °C"
      },
      {
        "step": "Dejar bajar la temperatura del chocolate",
        "reference": "{fold_temp} °C"
      },
      {
        "step": "Desengrasar el bol y las varillas, pesar la aquafaba fría",
        "reference": "{dose} g"
      },
      {
        "step": "Montar a velocidad alta hasta picos suaves",
        "reference": "{whip} min"
      },
      {
        "step": "Añadir el estabilizante opcional",
        "reference": "2 g de crémor tártaro o 1 g de ácido cítrico"
      },
      {
        "step": "Añadir el azúcar poco a poco sin dejar de montar, hasta picos firmes y brillantes",
        "reference": "{sugar} g de azúcar extrafino"
      },
      {
        "step": "Incorporar a mano el chocolate templado, rápido y con suavidad",
        "reference": "Parar en cuanto esté integrado"
      },
      {
        "step": "Repartir en copas con manga o cuchara de inmediato",
        "reference": "{yield}"
      },
      {
        "step": "Enfriar para que cuaje",
        "reference": "Al menos {set_time} h, se conserva {keep} días"
      }
    ],
    "checks": [
      {
        "see": "La mousse se hunde al entrar el chocolate",
        "check": "El chocolate por encima de {fold_temp} °C derritió la espuma",
        "fix": "Dejarlo bajar a {fold_temp} °C o menos antes de incorporarlo"
      },
      {
        "see": "Mousse densa y pesada",
        "check": "Exceso de mezcla, se perdió el aire",
        "fix": "Mezclar solo hasta integrar"
      },
      {
        "see": "La espuma no sube",
        "check": "Grasa en el bol, o azúcar añadido antes de los picos suaves",
        "fix": "Bol limpio, y azúcar solo cuando haya picos suaves"
      },
      {
        "see": "Pérdida de volumen antes de incorporar",
        "check": "La espuma esperó al chocolate",
        "fix": "Tener el chocolate templado y listo antes de montar"
      },
      {
        "see": "Espuma débil y lenta",
        "check": "Aquafaba demasiado templada",
        "fix": "Montarla fría"
      },
      {
        "see": "Espuma irregular con aquafaba congelada",
        "check": "No se descongeló del todo o no se removió",
        "fix": "Descongelar por completo y remover hasta que esté homogénea. No volver a congelar nunca"
      }
    ],
    "sections": [
      {
        "id": "use",
        "title": "Cómo usar esta ficha",
        "html": "<p>Imprima una por tanda y téngala junto a la batidora, con la <a href=\"{recipe_href}\">receta completa de la mousse de chocolate</a> a mano si necesita el método en detalle. Sobre la marcha, anote en la última columna lo que hizo de verdad: la temperatura del chocolate al incorporarlo, cuánto tardó la espuma en llegar a picos firmes, cuánto tiempo cuajaron las copas. Cuando una mousse sale pesada o se hunde, la causa suele estar en esa ficha.</p>\n<p>Guarde las fichas rellenas. Quien haga la mousse después parte de lo que funcionó, y si una tanda sale mal y no ve por qué, envíenos la ficha: es la forma más rápida de que le ayudemos.</p>"
      },
      {
        "id": "before",
        "title": "Antes de montar la aquafaba para la mousse",
        "html": "<p>Tres cosas deciden la mayoría de las tandas antes de que arranquen las varillas:</p>\n<ul>\n<li>El chocolate está fundido y ya se está enfriando. Tiene que llegar a {fold_temp} °C antes de encontrarse con la espuma, y la espuma no debe esperarlo.</li>\n<li>La aquafaba está fría, recién sacada de la nevera. El polvo reconstituido se enfría al mismo punto.</li>\n<li>El bol y las varillas están bien limpios, y los {sugar} g de azúcar están pesados y a mano.</li>\n</ul>"
      },
      {
        "id": "look",
        "title": "Cómo saber si cada paso va bien",
        "html": "<p>La ficha le da el valor de referencia. Así sabe que lo ha alcanzado:</p>\n<ul>\n<li><strong>Paso 1, fundido.</strong> Liso y fluido a 45 a 50 °C, al baño maría o en una templadora. Sin granos y sin quemarse en los bordes.</li>\n<li><strong>Paso 2, enfriado.</strong> El termómetro marca {fold_temp} °C. Más caliente, y el chocolate derrite la espuma al entrar: es el hundimiento que ve en la primera pasada.</li>\n<li><strong>Paso 4, picos suaves.</strong> Levante las varillas: la espuma mantiene la forma y la punta se dobla, hacia los {whip} minutos en la tanda de referencia. Un bol más lleno tarda más.</li>\n<li><strong>Paso 6, picos firmes.</strong> Brillante, densa, y el pico queda recto. El merengue tiene que notarse firme en la espátula antes de que lo toque el chocolate.</li>\n<li><strong>Paso 7, incorporación.</strong> A mano, rápido y con suavidad, y se para en cuanto el color es uniforme. Cada vuelta de más con la espátula cuesta aire, y una mousse densa es la señal de que sobraron vueltas.</li>\n<li><strong>Paso 9, cuajado.</strong> Repartida con manga o cuchara de inmediato, y después al menos {set_time} horas en la nevera. Mantiene la forma al inclinar la copa. En envase cerrado se conserva {keep} días.</li>\n</ul>\n<p>En tandas grandes, emulsione primero una parte del chocolate con un poco de aquafaba y después incorpore el resto de la espuma. Así las tandas grandes quedan homogéneas.</p>"
      }
    ],
    "faq": [
      {
        "q": "¿Cuándo entra el azúcar?",
        "a": "Solo cuando la espuma tiene picos suaves, hacia los {whip} minutos, y después poco a poco sin dejar de montar hasta que los picos sean firmes y brillantes. El azúcar añadido antes de los picos suaves impide que la espuma suba."
      },
      {
        "q": "¿Cuánto tarda en cuajar la mousse y cuánto se conserva?",
        "a": "Al menos {set_time} horas en la nevera para cuajar, y se conserva {keep} días si se elabora con higiene. Enfríe las copas en cuanto las haya llenado."
      },
      {
        "q": "¿El polvo sigue la misma ficha?",
        "a": "Sí. Reconstituya {powder_dose} g de polvo con {water_dose} ml de agua con antelación, enfríelo y empiece en el paso 3. La regla por clara: {white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma masa de aquafaba líquida."
      },
      {
        "q": "¿Puedo enviar esta ficha con una consulta técnica?",
        "a": "Sí. Rellene la columna de su tanda, anote lo que vio y descríbalo en nuestro [formulario de contacto]({contact_href}) o en el formulario de consulta profesional de abajo."
      }
    ]
  },
  "mayonnaise": {
    "title": "Mayonesa vegana con aquafaba paso a paso",
    "h1": "Cómo hacer mayonesa vegana con aquafaba: la ficha paso a paso",
    "description": "Ficha de proceso imprimible de la mayonesa VERY AQUAFABA: la emulsión en frío paso a paso, una columna para su tanda y los controles cuando falla.",
    "lead": "Una mayonesa liga o no liga, y cuando se da cuenta, el aceite ya está dentro. Esta ficha es la forma de que ligue siempre: la receta de mayonesa vegana de VERY AQUAFABA como lista de control que imprime, rellena sobre la marcha y guarda.",
    "powderNote": "Polvo: reconstituya {powder_dose} g de polvo VERY AQUAFABA con {water_dose} ml de agua fría en una báscula de precisión antes del paso 1, o enfríelo a {chill} °C.",
    "steps": [
      {
        "step": "Enfriar la aquafaba",
        "reference": "{chill} °C"
      },
      {
        "step": "Juntar la aquafaba, la mostaza, la sal y el zumo de limón o el vinagre en un vaso alto y estrecho",
        "reference": "{dose} g, {mustard} g, {salt} g, {lemon} g"
      },
      {
        "step": "Arrancar la batidora de mano a toda velocidad",
        "reference": "Alto cizallamiento"
      },
      {
        "step": "Verter el aceite en un hilo fino y constante",
        "reference": "{oil} g, {oil_ratio} respecto a la aquafaba"
      },
      {
        "step": "Cuando espese, probar y sazonar",
        "reference": "Espesada"
      },
      {
        "step": "¿Demasiado firme? Incorporar unos gramos de agua fría",
        "reference": "Agua, no más aceite"
      },
      {
        "step": "Pasar a un recipiente limpio y refrigerar enseguida",
        "reference": "Se conserva hasta {keep} días"
      }
    ],
    "checks": [
      {
        "see": "La emulsión no arranca",
        "check": "Aceite añadido demasiado rápido, o poco cizallamiento",
        "fix": "Hilo fino y constante con la batidora a toda velocidad"
      },
      {
        "see": "Emulsión lenta e inestable",
        "check": "Aquafaba demasiado templada",
        "fix": "Usarla a {chill} °C"
      },
      {
        "see": "Demasiado espesa para trabajarla",
        "check": "La emulsión se apretó",
        "fix": "Incorporar unos gramos de agua fría, no más aceite"
      },
      {
        "see": "Inestable en tandas grandes",
        "check": "Tamaño de gota sin controlar",
        "fix": "Pasar a una batidora de alto cizallamiento"
      },
      {
        "see": "Resultado líquido con aquafaba congelada",
        "check": "La aquafaba descongelada quedó más líquida",
        "fix": "Remover hasta que esté homogénea. Si sigue líquida, reducirla un momento a fuego suave"
      },
      {
        "see": "Vida útil inferior a {keep} días",
        "check": "Higiene, o tardó en llegar a la nevera",
        "fix": "Recipiente limpio, refrigerar de inmediato"
      }
    ],
    "sections": [
      {
        "id": "use",
        "title": "Cómo usar esta ficha",
        "html": "<p>Imprima una por tanda y téngala en la partida de salsas, con la <a href=\"{recipe_href}\">receta completa de la mayonesa</a> a mano si necesita el método en detalle. Sobre la marcha, anote en la última columna lo que hizo de verdad: la temperatura de la aquafaba, a qué ritmo entró el aceite, cuándo espesó, cuándo entró en la nevera. Cuando una emulsión se corta, la causa casi siempre es una de esas.</p>\n<p>Guarde las fichas rellenas. Le dicen al siguiente cocinero qué funcionó con su batidora y su aceite, y si una tanda sale mal y no ve por qué, envíenos la ficha: es la forma más rápida de que le ayudemos.</p>"
      },
      {
        "id": "before",
        "title": "Antes de emulsionar la aquafaba en mayonesa",
        "html": "<p>Tres cosas deciden la mayoría de las tandas antes de arrancar la batidora:</p>\n<ul>\n<li>La aquafaba está a {chill} °C. Una aquafaba templada da una emulsión lenta e inestable, y el polvo reconstituido se enfría al mismo punto.</li>\n<li>El vaso es alto y estrecho, así que el cabezal de la batidora de mano queda bajo la superficie y el cizallamiento se mantiene alto.</li>\n<li>Los {oil} g de aceite están medidos y listos para verter en un hilo fino y constante. Pararse a medir a mitad del chorro es como se corta una emulsión.</li>\n</ul>"
      },
      {
        "id": "look",
        "title": "Cómo saber si cada paso va bien",
        "html": "<p>La ficha le da el valor de referencia. Así sabe que lo ha alcanzado:</p>\n<ul>\n<li><strong>Paso 2, la base.</strong> La aquafaba, la mostaza, la sal y el ácido forman un solo líquido liso en el fondo del vaso antes de que entre el aceite.</li>\n<li><strong>Paso 4, el aceite.</strong> Un hilo fino y constante con la batidora a toda velocidad. En las primeras cucharadas la base se aclara y empieza a espesar: es la emulsión que liga. Si sigue líquida y el aceite se queda encima, deje de verter y bata hasta que ligue antes de añadir más.</li>\n<li><strong>Paso 5, espesada.</strong> Forma un pico suave en la espátula y la superficie se queda donde la deja. Pruebe y después sazone.</li>\n<li><strong>Paso 6, demasiado firme.</strong> Si se pone como una pasta, unos gramos de agua fría la recuperan. Más aceite la empeora.</li>\n<li><strong>Paso 7, a la nevera.</strong> Un recipiente limpio, tapado, refrigerado enseguida. Los {keep} días cuentan desde ahí, y solo en condiciones de higiene.</li>\n</ul>\n<p>En tandas grandes, pase a una batidora de alto cizallamiento. El tamaño de gota es lo que mantiene estable una emulsión grande.</p>"
      }
    ],
    "faq": [
      {
        "q": "¿La aquafaba tiene que estar fría?",
        "a": "Sí, a {chill} °C. Una aquafaba templada da una emulsión lenta e inestable. El envase abierto se guarda en la nevera, así que sale a la temperatura correcta."
      },
      {
        "q": "¿Cuánto se conserva la mayonesa?",
        "a": "Hasta {keep} días en la nevera si se elabora con higiene y se refrigera enseguida en un recipiente limpio."
      },
      {
        "q": "¿El polvo sigue la misma ficha?",
        "a": "Sí. Reconstituya {powder_dose} g de polvo con {water_dose} ml de agua fría en una báscula de precisión y empiece en el paso 1. La regla por clara: {white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma masa de aquafaba líquida."
      },
      {
        "q": "¿Puedo enviar esta ficha con una consulta técnica?",
        "a": "Sí. Rellene la columna de su tanda, anote lo que vio y descríbalo en nuestro [formulario de contacto]({contact_href}) o en el formulario de consulta profesional de abajo."
      }
    ]
  },
  "baking": {
    "title": "Sustituir el huevo con aquafaba al hornear | VERY AQUAFABA",
    "h1": "Cómo sustituir el huevo con aquafaba al hornear: la ficha de prueba",
    "description": "Ficha imprimible para probar en su propia receta la sustitución del huevo con VERY AQUAFABA: equivalencias, ajustes y controles cuando un horneado falla.",
    "lead": "Sustituir los huevos de un horneado es un cambio pequeño que toca todo lo que lo rodea: el agua, el tiempo de horno, la miga. Esta ficha es la forma de llevar la cuenta de lo que cambió y de su efecto: una prueba por ficha, rellena sobre la marcha y guardada para la siguiente.",
    "powderNote": "Polvo: {white_powder} g + {white_water} ml de agua por clara, {egg_powder} g + {egg_water} ml por huevo entero. Para los horneados montados, enfríelo primero a {chill} °C. En masas y batidos entra tal cual.",
    "steps": [
      {
        "step": "Anotar los huevos de su fórmula",
        "reference": "Huevos enteros, claras, yemas"
      },
      {
        "step": "Calcular la aquafaba",
        "reference": "{egg_liquid} g por huevo entero, {white_liquid} g por clara, {yolk_liquid} g + {yolk_oil} g de aceite por yema"
      },
      {
        "step": "Decidir si va montada o sin montar",
        "reference": "Claras: montada. Huevos enteros: tal cual"
      },
      {
        "step": "Enfriar la aquafaba si va montada",
        "reference": "{chill} °C"
      },
      {
        "step": "Montada: incorporar con suavidad y sin esperar",
        "reference": "Bizcochos y genovesas"
      },
      {
        "step": "Pasteles, galletas y magdalenas: mezclarla con el azúcar antes que la grasa",
        "reference": "Una emulsión más estable"
      },
      {
        "step": "Huevos enteros sustituidos: reducir un poco la leche o el agua, o aumentar los secos",
        "reference": "La aquafaba lleva más agua que el huevo"
      },
      {
        "step": "Hornear por completo",
        "reference": "El agua de más alarga la cocción"
      },
      {
        "step": "Anotar volumen, miga y humedad. Volver a comprobar la vida útil si reformuló",
        "reference": "La actividad de agua cambia"
      }
    ],
    "checks": [
      {
        "see": "Bizcocho plano",
        "check": "La espuma se quedó esperando, o se mezcló con demasiada fuerza",
        "fix": "Incorporar sin esperar y con suavidad"
      },
      {
        "see": "Masa floja y húmeda",
        "check": "Huevos enteros sustituidos uno por uno, sin reducir el agua",
        "fix": "Reducir un poco la leche o el agua, o añadir secos"
      },
      {
        "see": "Centro húmedo",
        "check": "El agua de más alarga la cocción",
        "fix": "Hornear por completo antes de sacarlo"
      },
      {
        "see": "Espuma débil",
        "check": "Aquafaba demasiado templada",
        "fix": "Montarla a {chill} °C"
      },
      {
        "see": "Espuma o ligado débil con aquafaba congelada",
        "check": "La aquafaba descongelada quedó más líquida",
        "fix": "Reducirla un momento a fuego suave. No volver a congelar nunca"
      },
      {
        "see": "La vida útil del producto ha cambiado",
        "check": "Cambiar la humedad cambia la actividad de agua",
        "fix": "Volver a comprobar la vida útil y la estabilidad microbiológica después de reformular"
      }
    ],
    "sections": [
      {
        "id": "use",
        "title": "Cómo usar esta ficha",
        "html": "<p>Imprima una por prueba, una receta cada vez, con la <a href=\"{recipe_href}\">guía de horneado</a> a mano para el método detrás de cada paso. Escriba arriba los huevos de su receta y rellene la última columna sobre la marcha: cuánta aquafaba entró y si iba montada, qué quitó de los líquidos, cuánto duró la cocción y cómo era la miga una vez fría. Esa columna marca la diferencia entre una prueba que puede repetir y una que tiene que volver a hacer.</p>\n<p>Guarde las fichas rellenas, sobre todo las que fallaron. Y si un horneado sale mal y no ve por qué, envíenos la ficha: es la forma más rápida de que le ayudemos.</p>"
      },
      {
        "id": "before",
        "title": "Antes de sustituir los huevos",
        "html": "<p>Tres cosas deciden la prueba antes de encender el horno:</p>\n<ul>\n<li>Qué huevos sustituye. Solo claras es un cambio directo. Los huevos enteros aportan agua de más. Las yemas necesitan los {yolk_oil} g de aceite.</li>\n<li>Montada o vertida. La aquafaba se monta, a {chill} °C, cuando reemplaza las claras en un bizcocho o en una masa con mucho azúcar. Entra tal cual cuando reemplaza la función de ligar y la humedad de los huevos enteros.</li>\n<li>Solo cambia el huevo. La misma harina, el mismo amasado, el mismo horno, o no sabrá qué hizo la aquafaba.</li>\n</ul>"
      },
      {
        "id": "look",
        "title": "Cómo saber si cada paso va bien",
        "html": "<p>La ficha le da el valor de referencia. Así sabe que lo ha alcanzado:</p>\n<ul>\n<li><strong>Paso 2, la aquafaba.</strong> {egg_liquid} g por huevo entero, {white_liquid} g por clara, pesados. En polvo, {white_powder} g y {white_water} ml de agua por clara.</li>\n<li><strong>Paso 5, montada e incorporada.</strong> La espuma entra en cuanto está lista, incorporada con suavidad hasta que desaparecen las vetas y ni un poco más. Un bizcocho que sale plano esperó demasiado o se mezcló con demasiada fuerza.</li>\n<li><strong>Paso 7, el agua.</strong> Si sustituyó huevos enteros, la leche o el agua bajan un poco, o los secos suben. La masa debería verse como con huevo, no más floja.</li>\n<li><strong>Paso 8, la cocción.</strong> El agua de más supone una cocción más larga. Una brocheta sale limpia. Un centro húmedo significa que salió demasiado pronto.</li>\n<li><strong>Paso 9, las notas.</strong> Volumen, miga y humedad, anotados con el horneado delante. Si cambió la humedad, la vida útil del producto puede haber cambiado con ella, así que vuelva a comprobarla.</li>\n</ul>"
      }
    ],
    "faq": [
      {
        "q": "El centro queda húmedo. ¿Qué reviso?",
        "a": "El tiempo de horno: el agua de más que aporta la aquafaba alarga la cocción. Hornee por completo antes de sacarlo."
      },
      {
        "q": "¿Tengo que montarla?",
        "a": "Solo cuando sustituye claras. Cuando sustituye la función de ligar y la humedad de los huevos enteros, en galletas, brownies y masas, entra sin montar."
      },
      {
        "q": "¿El polvo sigue la misma ficha?",
        "a": "Sí. {white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma masa de aquafaba líquida. Para los horneados montados, enfríelo primero a {chill} °C. En masas y batidos entra tal cual."
      },
      {
        "q": "¿Puedo enviar esta ficha con una consulta técnica?",
        "a": "Sí. Rellene la columna de su tanda, anote lo que vio y descríbalo en nuestro [formulario de contacto]({contact_href}) o en el formulario de consulta profesional de abajo."
      }
    ]
  },
  "cocktails": {
    "title": "Cómo agitar un sour con aquafaba | VERY AQUAFABA",
    "h1": "Cómo agitar un sour con aquafaba: la ficha paso a paso",
    "description": "Ficha de servicio imprimible del whiskey sour VERY AQUAFABA: el montaje, el dry shake y el agitado con hielo, y los controles cuando la espuma queda plana.",
    "lead": "Un sour es un cóctel de treinta segundos, y la espuma se decide en los primeros quince. Esta ficha es la forma de que en la barra se agite siempre igual: el whiskey sour de VERY AQUAFABA como lista de control para el puesto, rellena las noches en que la espuma no sale como debe.",
    "powderNote": "Polvo: para una copa, {powder_dose} g de polvo VERY AQUAFABA + {water_dose} ml de agua. Reconstitúyalo antes del servicio y enfríelo: la aquafaba fría hace espuma más rápido y aguanta más.",
    "steps": [
      {
        "step": "Montar sin hielo",
        "reference": "{whiskey} ml de whiskey, {lemon_juice} ml de zumo de limón, {syrup} ml de jarabe simple, {dose} ml de aquafaba fría"
      },
      {
        "step": "Dry shake enérgico",
        "reference": "{dry_shake} s"
      },
      {
        "step": "Añadir hielo y volver a agitar",
        "reference": "{wet_shake} s"
      },
      {
        "step": "Colar con doble colador en una copa coupe fría",
        "reference": "Servir de inmediato"
      },
      {
        "step": "Decorar",
        "reference": "Unas gotas de bitters sobre la espuma"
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
      },
      {
        "see": "Desigual de una copa a otra",
        "check": "Servir a ojo",
        "fix": "Medir {dose} ml con un jigger cada vez"
      }
    ],
    "sections": [
      {
        "id": "use",
        "title": "Cómo usar esta ficha",
        "html": "<p>Imprímala y póngala en el libro de barra, con la <a href=\"{recipe_href}\">receta completa del whiskey sour</a> a mano para el montaje. La mayoría de las noches la columna queda vacía. La noche en que la espuma sale fina o baja pronto, rellénela: ¿estaba fría la aquafaba?, ¿fue primero el dry shake?, ¿se midió con el jigger?, ¿esperó la copa en el pase? Una ficha rellena suele señalar la causa.</p>\n<p>Guarde las fichas con el libro de barra, para que un bartender nuevo agite el sour como lo agita la casa. Y si la espuma sigue sin salir como debe y no ve por qué, envíenos la ficha: es la forma más rápida de que le ayudemos.</p>"
      },
      {
        "id": "before",
        "title": "Antes del servicio",
        "html": "<p>Tres cosas deciden el sour antes de la primera comanda:</p>\n<ul>\n<li>La aquafaba está en la nevera, y vuelve allí entre servicios. El polvo reconstituido se enfría igual: la aquafaba fría hace espuma más rápido y aguanta más.</li>\n<li>La base va en pre-batch si la noche viene fuerte: whiskey, limón y jarabe. La aquafaba nunca va dentro.</li>\n<li>Hay un jigger en el puesto: {dose} ml por copa, en todas las copas.</li>\n</ul>"
      },
      {
        "id": "look",
        "title": "Cómo saber si cada paso va bien",
        "html": "<p>La ficha le da el valor de referencia. Así sabe que lo ha alcanzado:</p>\n<ul>\n<li><strong>Paso 1, el montaje.</strong> Nada de hielo en la coctelera. {whiskey} ml de whiskey, {lemon_juice} ml de zumo de limón, {syrup} ml de jarabe simple y {dose} ml de aquafaba, fría.</li>\n<li><strong>Paso 2, el dry shake.</strong> {dry_shake} segundos, con energía. Al abrir la coctelera, el líquido está pálido y espeso: eso es la espuma, y se forma aquí o no se forma.</li>\n<li><strong>Paso 3, con hielo.</strong> {wet_shake} segundos más. La coctelera se escarcha por fuera. Este agitado enfría y diluye, no hace espuma.</li>\n<li><strong>Paso 4, el colado.</strong> Colada con doble colador en una copa coupe fría, la espuma sube sola y queda firme. Sale de inmediato: una copa que espera en el pase pierde la espuma por el camino.</li>\n<li><strong>Paso 5, la decoración.</strong> Unas gotas de bitters se quedan sobre la espuma sin hundirse. Si se hunden, la espuma no está lo bastante firme, y la respuesta está en los pasos 1 y 2.</li>\n</ul>"
      }
    ],
    "faq": [
      {
        "q": "¿Hay que servir el cóctel de inmediato?",
        "a": "Sí. Agite al momento y sirva de inmediato: una copa que espera en el pase pierde la espuma antes de llegar al cliente."
      },
      {
        "q": "¿Cuánto dura un Tetrapak abierto en la barra?",
        "a": "El líquido abierto se conserva en la nevera, entre {opened_temp} °C, y se usa en {opened_days} días. Escriba la fecha de apertura en el Tetrapak y sirva de él durante el servicio, no desde el pozo de botellas."
      },
      {
        "q": "¿El polvo sigue la misma ficha?",
        "a": "Sí. Reconstituya {powder_dose} g de polvo con {water_dose} ml de agua por copa antes del servicio y enfríelo. La regla por clara: {white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma masa de aquafaba líquida."
      },
      {
        "q": "¿Puedo enviar esta ficha con una consulta técnica?",
        "a": "Sí. Rellene su columna, anote lo que vio y descríbalo en nuestro [formulario de contacto]({contact_href}) o en el formulario de consulta profesional de abajo."
      }
    ]
  },
  "macarons": {
    "title": "Macarons con aquafaba paso a paso | VERY AQUAFABA",
    "h1": "Cómo hacer macarons con aquafaba: la ficha paso a paso",
    "description": "Ficha de proceso imprimible de los macarons VERY AQUAFABA: montado, macaronado, reposo, horneado y maduración, una columna para su tanda y los controles.",
    "lead": "Las conchas de macaron se deciden en los minutos que van de que se paran las varillas a que la bandeja entra al horno. Esta ficha es la forma de tener esos minutos bajo control: la receta de macarons de VERY AQUAFABA como lista de control que imprime, rellena sobre la marcha y guarda.",
    "powderNote": "Polvo: reconstituya {powder_dose} g de polvo VERY AQUAFABA con {water_dose} ml de agua y enfríelo antes del paso 2. La aquafaba fría monta más rápido y da una espuma más estable.",
    "steps": [
      {
        "step": "Tamizar juntos la harina de almendra y el azúcar glas, preparar las bandejas",
        "reference": "{almond} g, {icing_sugar} g"
      },
      {
        "step": "Montar la aquafaba fría a velocidad alta hasta picos suaves",
        "reference": "{dose} g"
      },
      {
        "step": "Añadir el crémor tártaro y después el azúcar extrafino poco a poco, hasta picos firmes y brillantes",
        "reference": "{sugar} g"
      },
      {
        "step": "Incorporar los secos en tres veces",
        "reference": "Parar en cinta espesa y lenta"
      },
      {
        "step": "Formar las conchas sobre papel de horno, bien espaciadas",
        "reference": "3 a 4 cm"
      },
      {
        "step": "Reposar a temperatura ambiente hasta que se forme una piel seca",
        "reference": "{rest} min, según la humedad"
      },
      {
        "step": "Hornear sin ventilador",
        "reference": "{bake} °C, {bake_time} min"
      },
      {
        "step": "Dejar enfriar del todo en la bandeja antes de tocarlas",
        "reference": "Del todo frías"
      },
      {
        "step": "Emparejar, rellenar y refrigerar antes de servir",
        "reference": "{mature} h"
      }
    ],
    "checks": [
      {
        "see": "La espuma no llega a su volumen",
        "check": "Grasa en el bol o en las varillas",
        "fix": "Desengrasar todo antes de empezar"
      },
      {
        "see": "El merengue se baja antes de formar",
        "check": "Esperó mientras se preparaban los secos o las bandejas",
        "fix": "Tamizar y preparar las bandejas primero, montar al final"
      },
      {
        "see": "Las conchas pierden altura",
        "check": "Macaronado más allá de la cinta, o con brusquedad",
        "fix": "Parar en cinta espesa y lenta"
      },
      {
        "see": "Sin piel después del reposo",
        "check": "Obrador húmedo",
        "fix": "Reposar más y juzgar al tacto, no por el reloj"
      },
      {
        "see": "Las conchas rezuman al guardarlas",
        "check": "El azúcar no se disolvió del todo",
        "fix": "Añadir el azúcar extrafino poco a poco"
      },
      {
        "see": "Las conchas se ablandan al guardarlas",
        "check": "Las conchas absorben la humedad del aire",
        "fix": "Guardarlas en un lugar con poca humedad"
      }
    ],
    "sections": [
      {
        "id": "use",
        "title": "Cómo usar esta ficha",
        "html": "<p>Imprima una por tanda y téngala junto a la batidora, con la <a href=\"{recipe_href}\">receta completa de los macarons</a> a mano si necesita el método en detalle. Sobre la marcha, anote en la última columna lo que hizo de verdad: cuánto tardó el merengue, cuántas pasadas dio, cuánto reposaron las conchas y cómo estaba el obrador, cuánto se horneó la bandeja. Los macarons fallan por motivos pequeños, y aquí es donde los encuentra.</p>\n<p>Guarde las fichas rellenas. La humedad cambia de un día a otro, y las fichas de una semana húmeda valen más que cualquier regla. Si una tanda sale mal y no ve por qué, envíenos la ficha: es la forma más rápida de que le ayudemos.</p>"
      },
      {
        "id": "before",
        "title": "Antes de montar la aquafaba para macarons",
        "html": "<p>Tres cosas deciden la mayoría de las tandas antes de que arranquen las varillas:</p>\n<ul>\n<li>La harina de almendra y el azúcar glas están tamizados juntos y las bandejas preparadas. La espuma no debe esperar mientras lo hace.</li>\n<li>La aquafaba está fría, recién sacada de la nevera. El polvo reconstituido se enfría al mismo punto.</li>\n<li>El bol y las varillas están bien limpios, y los {sugar} g de azúcar extrafino están pesados y a mano.</li>\n</ul>"
      },
      {
        "id": "look",
        "title": "Cómo saber si cada paso va bien",
        "html": "<p>La ficha le da el valor de referencia. Así sabe que lo ha alcanzado:</p>\n<ul>\n<li><strong>Paso 3, picos firmes.</strong> Brillante, y el pico queda recto al levantar las varillas. El azúcar entró poco a poco, después de los picos suaves: el azúcar sin disolver es lo que luego rezuma de las conchas.</li>\n<li><strong>Paso 4, el macaronado.</strong> Tres veces, y se para cuando la masa cae de la espátula en una cinta espesa y lenta. Pasado ese punto, las conchas pierden altura.</li>\n<li><strong>Paso 5, formado.</strong> Conchas de 3 a 4 cm, bien espaciadas, y la masa se asienta plana sin extenderse.</li>\n<li><strong>Paso 6, el reposo.</strong> Una piel seca que no se pega al tocarla con un dedo. Tarda {rest} minutos en un obrador seco y más en uno húmedo: juzgue al tacto, no por el reloj.</li>\n<li><strong>Paso 7, el horneado.</strong> {bake} °C sin ventilador, {bake_time} minutos por bandeja. Las conchas se despegan limpias del papel una vez frías del todo.</li>\n<li><strong>Paso 9, la maduración.</strong> Emparejadas, rellenas y refrigeradas durante {mature} horas antes de servir, para que la concha y el relleno se integren.</li>\n</ul>"
      }
    ],
    "faq": [
      {
        "q": "No se ha formado piel después del reposo. ¿Qué hago?",
        "a": "El obrador está húmedo. Deje reposar más, más allá de los {rest} minutos de referencia, y juzgue al tacto, no por el reloj."
      },
      {
        "q": "¿Por qué mis conchas rezuman al guardarlas?",
        "a": "El azúcar extrafino no se disolvió del todo. Añádalo poco a poco, solo cuando la espuma haya llegado a picos suaves, y siga montando hasta picos firmes y brillantes antes del macaronado."
      },
      {
        "q": "¿El polvo sigue la misma ficha?",
        "a": "Sí. Reconstituya {powder_dose} g de polvo con {water_dose} ml de agua, enfríelo y empiece en el paso 2. La regla por clara: {white_powder} g de polvo + {white_water} ml de agua = {white_total} g de aquafaba, equivalente a la misma masa de aquafaba líquida."
      },
      {
        "q": "¿Puedo enviar esta ficha con una consulta técnica?",
        "a": "Sí. Rellene la columna de su tanda, anote lo que vio y descríbalo en nuestro [formulario de contacto]({contact_href}) o en el formulario de consulta profesional de abajo."
      }
    ]
  }
};
