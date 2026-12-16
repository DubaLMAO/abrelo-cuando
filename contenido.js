// TODO lo que se personaliza está en este archivo.
// En los textos, \n\n separa párrafos.
// saludo: cómo empieza la carta (si falta, usa el nombre).
// extra (opcional) agrega algo interactivo a la carta:
//   { tipo: "respirar" }                          ejercicio de respiración
//   { tipo: "lista", boton: "...", items: [...] } saca un papelito a la vez
//   { tipo: "soltar" }                            escribir algo y arrugarlo (no se guarda)
//   { tipo: "cancion", titulo, artista, youtube } un casete dentro de la carta
//   { tipo: "confeti" }                           lluvia de confeti

const AJUSTES = {
  para: "Aldo",              // nombre de quien lo recibe; vacío = no aparece
  firma: "Te amo, Eduth",
  inicio: "2026-10-17",     // día en que empezaron (año-mes-día)
  // Casetes: el código es lo que va después de "v=" en el enlace de YouTube
  canciones: [
    { titulo: "siempreestoypati", artista: "Ed Maverick", youtube: "qtpcQGHV_Gw" },
    { titulo: "Es que yo te quiero a ti", artista: "Kevin Kaarl", youtube: "NXiXZGPqp1E" },
    { titulo: "Vámonos a Marte", artista: "Kevin Kaarl", youtube: "er2upfZf_cg" },
    { titulo: "Tú sí eres real", artista: "Kevin Kaarl", youtube: "tKdhg9P0ZIQ" },
    { titulo: "No le regales tu corazón", artista: "Mon Laferte", youtube: "aA6LaZ1Vhek" },
    { titulo: "Patadas de ahogado", artista: "Latin Mafia, Humbe", youtube: "-qvYXZOUImo" },
    { titulo: "Me usa", artista: "Pabllo Vittar", youtube: "2MdGhL21OYI" }
  ],
  // Lo que dice la ranita cada vez que la tocan
  ranita: [
    "¡Croac! Te traigo un beso de Eduth.",
    "Prietito, toma agüita.",
    "Croac croac. (Traducción: te extraña.)",
    "Aldo sí sabe español. La que no sabe soy yo, solo croac.",
    "Ojitos dormilones, ¿ya dormiste bien?",
    "Salté muchos kilómetros para verte."
  ],
  intro: "No hay fechas ni orden. Busca el sobre que se parezca a cómo te sientes hoy."
};

const SOBRES = [
  { id: "triste", cuando: "estés triste", color: "azul", timbre: "lluvia", saludo: "Prietito",
    texto: "No tienes que estar bien ahorita. Tampoco tienes que explicarme por qué te sientes así.\n\nLlora si te hace falta, tápate con algo calientito y deja que el día sea lo que es. La tristeza también se cansa y se va.\n\nHoy me toca quererte de lejos, y en días así es cuando más me pesa la distancia. Si estuviera ahí no te diría nada, nada más te abrazaría hasta que se te pasara. Apúntame ese abrazo: te lo pago completo cuando nos veamos." },

  { id: "ansiedad", cuando: "todo vaya muy rápido", color: "verde", timbre: "viento", saludo: "Prietito",
    texto: "Antes de seguir leyendo, suelta los hombros. Afloja la mandíbula.\n\nNo hay que resolver todo hoy. Solo hay que respirar una vez, y luego otra. Cierra los ojos, imagina que te estoy agarrando la mano y hazlo conmigo. Para esto no importan los kilómetros.",
    extra: { tipo: "respirar" } },

  { id: "extranar", cuando: "me extrañes", color: "rojo", timbre: "corazon", saludo: "Prietito",
    texto: "Yo también te extraño. Extraño hasta lo más simple: tenerte a un lado sin hacer nada.\n\nEsto de querernos de lejos no es fácil, pero te prefiero a ti lejos que a cualquiera cerca. Y cada día que pasa es uno menos para volver a verte.\n\nMándame una foto de tu cara, así como estés. Y mientras te contesto, aquí abajo te escondí una canción: la que te recuerda a mí. No está en ningún otro lado de esta página, nada más aquí.\n\nPonla, cierra los ojos y haz de cuenta que estoy a un lado. Aunque no esté ahí, siempre estoy para ti.",
    extra: { tipo: "cancion", titulo: "Antes que el mundo se acabe", artista: "Residente", youtube: "FJi3EgUMb4k" } },

  { id: "dormir", cuando: "no puedas dormir", color: "noche", timbre: "luna", saludo: "Ojitos dormilones",
    texto: "¿Qué hacen esos ojitos abiertos a esta hora?\n\nLo que te da vueltas en la cabeza va a seguir ahí mañana, y mañana lo vas a ver más chiquito. Baja el brillo, voltea la almohada al lado frío y abraza la otra como si fuera yo. Es suplente, nada más en lo que llego.\n\nYa hiciste suficiente por hoy. Cierra esos ojitos que tanto me gustan. Te mando un beso para cada uno, y nos vemos en el sueño, que ahí no hay distancia." },

  { id: "dudas", cuando: "dudes de ti", color: "mostaza", timbre: "estrella", saludo: "Prietito",
    texto: "Hoy te estás viendo con muy mala luz. Te presto mis ojos un momento, para que te veas como te veo yo.\n\nSaca un papelito. Y luego otro.",
    extra: { tipo: "lista", boton: "Sacar un papelito", items: [
      "Has salido de días que parecían no tener salida.",
      "Me gustas hasta cuando tú no te gustas.",
      "Equivocarte no borra todo lo que has hecho bien.",
      "Esos ojitos dormilones son de mis cosas favoritas del mundo.",
      "Te escogí a ti, con todo y kilómetros. Y te volvería a escoger hoy."
    ] } },

  { id: "enojo", cuando: "tengas mucho coraje", color: "rojo", timbre: "fuego",
    texto: "Tienes derecho a enojarte. No voy a pedirte que te calmes.\n\nEscribe aquí lo que de verdad quieres decir, sin cuidar las palabras. Nadie lo va a leer y no se guarda en ningún lado. Luego arrúgalo.\n\nY si el coraje es conmigo, o con la distancia, también se vale. Por mensaje todo suena peor de lo que es, así que cuando quieras mejor llámame y lo hablamos. Seguimos siendo tú y yo.",
    extra: { tipo: "soltar" } },

  { id: "soledad", cuando: "sientas que nadie está", color: "lila", timbre: "ventana", saludo: "Mi Prietito",
    texto: "Esta carta existe porque alguien se sentó a pensar en ti. Ese alguien soy yo, y lo hago más seguido de lo que te imaginas.\n\nA veces la soledad nos convence de que molestamos si hablamos. No le creas: tú a mí nunca me molestas.\n\nQue esté lejos no quiere decir que no esté. Llámame. Aunque no sepas qué decir, dejamos la llamada abierta y cada quien hace lo suyo, pero juntos." },

  { id: "cansancio", cuando: "ya no puedas más", color: "verde", timbre: "taza", saludo: "Ojitos dormilones",
    texto: "Descansar no es rendirse.\n\nHaz solo una cosa: toma agua, come algo o acuéstate diez minutos. Lo demás puede esperar, de verdad.\n\nY si lo que pesa es demasiado para ti solo, dímelo. De lejos no te puedo preparar un café, pero sí te puedo escuchar todo el rato que necesites. Para eso somos dos." },

  { id: "miedo", cuando: "algo te dé miedo", color: "noche", timbre: "faro", saludo: "Prietito",
    texto: "Ser valiente no es no tener miedo. Es ir con todo y miedo.\n\nNo mires el camino completo, nada más el siguiente paso. Cuando lo des, miras el que sigue.\n\nSi sale bien, lo celebramos. Si sale mal, me llamas y pensamos juntos qué sigue. En las dos estoy yo, aunque sea del otro lado del teléfono." },

  { id: "reir", cuando: "necesites reírte", color: "mostaza", timbre: "sol", saludo: "No sabo kid",
    texto: "Llegó la hora de tu examen de español. Ya sé que sí sabes, y muy bien. Lo de “No sabo kid” es puro cariño. Pero me gusta presumirte, así que demuéstralo.",
    extra: { tipo: "lista", boton: "Siguiente pregunta", items: [
      "Pregunta 1. Completa la oración: “Eduth está bien ______ de Aldo”. Pista: empieza con “enamora” y no tiene cura.",
      "Pregunta 2. Escribe un sinónimo de “guapo”. Respuesta correcta: Aldo. También se acepta Prietito.",
      "Pregunta 3. ¿“Te extraño” está en presente, pasado o futuro? En presente. Todo el día, todos los días.",
      "Pregunta 4. ¿“Ahorita te marco” significa en cinco minutos, en dos horas o ya me quedé dormido? Con esos Ojitos dormilones, la tercera.",
      "Pregunta 5. Conjuga el verbo querer: yo te quiero, tú me quieres, y ellos que se busquen a alguien.",
      "Calificación final: 10, con mención honorífica. Tu premio es un beso, pero se entrega en persona."
    ] } },

  { id: "logro", cuando: "algo te salga bien", color: "lila", timbre: "globo", saludo: "No sabo kid",
    texto: "¡Yo sí sabía! Sabía que te iba a salir.\n\nNo digas que fue suerte ni que no es para tanto. Sí es para tanto. Detente un minuto y disfrútalo completo.\n\nY luego hazme videollamada y cuéntamelo con todos los detalles. Quiero ver tu cara cuando me lo digas. El festejo en persona queda pendiente, y pienso cobrarlo.",
    extra: { tipo: "confeti" } },

  { id: "porquesi", cuando: "no sepas qué sientes", color: "azul", timbre: "flor", saludo: "Aldo, Prietito, Ojitos dormilones, No sabo kid",
    texto: "Te escribo con todos tus nombres porque te quiero en todas tus versiones.\n\nPuedes estar un poco de todo, o un poco de nada, y está bien. No todo tiene que tener nombre, y no hace falta que pase algo para que abras una carta.\n\nMe da gusto que hayas venido. Aquí sigo: lejos en el mapa, pero contigo." }
];

// Sobre especial: se abre solo los días 17. El número es cuántos meses cumplen.
// Si un mes no tiene carta propia, usa "siempre". {meses} se cambia por "7 meses", "1 año", etc.
const CARTAS_DEL_MES = {
  1: "Prietito:\n\nEsta carta es para nuestro primer mes, del 17 de octubre al 17 de noviembre. Llega tarde, ya sé, pero hay cosas que una persona solo entiende cuando voltea a verlas.\n\nEl primer mes fue aprender. Aprender a qué hora te despiertas, cómo escribes cuando andas de buenas y cómo escribes cuando dices que no tienes nada y sí tienes algo. Aprender que un mensaje tuyo me puede cambiar el día completo, y que me podía quedar viendo el teléfono con una sonrisa que no sabía disimular.\n\nTambién fue aprender a querer sin tenerte enfrente. Nadie te explica cómo se hace eso. Nadie te dice qué hacer con las ganas de abrazar a alguien que está del otro lado de una pantalla. Uno va inventando: una llamada más larga, un \"ya llegué\", un \"descansa\" que en realidad quiere decir \"quisiera estar ahí\".\n\nNo te voy a decir que no me dio miedo. Querer a alguien de lejos da miedo, porque no hay manera de hacerlo a medias: o confías o no confías. Y yo, contigo, confié. Es de las mejores cosas que he hecho.\n\nEn ese mes empezaste a tener más nombres. Dejaste de ser solo Aldo y te volviste mi Prietito, mis Ojitos dormilones, mi No sabo kid. Cada apodo es una forma distinta de decirte lo mismo: que te quiero y que me gusta todo lo que eres.\n\nGracias por ese primer mes. Gracias por decir que sí a algo que no era fácil. Si me dieran a escoger otra vez, con todo y los kilómetros, volvería a ese 17 de octubre y te volvería a escoger.",
  2: "Ojitos dormilones:\n\nDos meses. Dicho así suena a poquito, pero yo siento que te conozco desde antes.\n\nSi el primer mes fue aprender, el segundo fue quedarnos. Ya se pasó la novedad de los primeros días y lo que hay debajo me gusta todavía más: la confianza, los chistes que nada más nosotros entendemos, los silencios que ya no incomodan. Me gusta que contigo no tengo que actuar. Puedo tener un día feo, contártelo tal cual, y que sigas ahí.\n\nEste mes entendí que la distancia no se siente igual todos los días. Hay días en que casi no pesa, porque te tengo en el teléfono y con eso me alcanza. Y hay otros en que pesa muchísimo: cuando pasa algo bueno y lo primero que quiero es voltear a verte, o cuando veo a dos personas caminando de la mano y pienso en la tuya.\n\nPero también entendí otra cosa. La distancia nos quita muchas, y aun así no nos ha quitado lo importante. No nos quita platicar. No nos quita reírnos. No nos quita saber que, al final del día, hay alguien que quiere saber cómo nos fue. Hay quienes duermen en la misma cama y no tienen eso.\n\nNo sé cuántos meses más nos toque querernos de lejos. Lo que sí sé es que no estoy contando los días para aguantar, los estoy contando para verte. Y cuando por fin te tenga enfrente te voy a abrazar tanto rato que me vas a tener que pedir que te suelte. Y no te voy a soltar.\n\nMientras llega ese día, guarda esta carta. Léela cuando dudes, cuando te canses o cuando la pantalla no alcance. Aquí va a seguir diciendo lo mismo: que te quiero, que vale la pena, y que de todos los lugares donde podría estar, quiero estar contigo.\n\nFelices dos meses, mi Prietito. Vamos por todos los que siguen.",
  3: "¡Tres meses, Prietito!\n\nTres meses de llamadas, de buenos días por mensaje y de contar lo que falta para verte. No cambiaría a quién tengo del otro lado de la pantalla.\n\nHoy escoge tú la canción y ponla al mismo tiempo que yo. Es nuestra forma de bailar de lejos.",
  4: "Cuatro meses, Ojitos dormilones.\n\nHoy quiero darte las gracias por lo que casi no se ve: por contestar con sueño, por preguntarme cómo me fue, por quedarte aunque sea difícil.\n\nTe debo cuatro abrazos largos, uno por mes. Los voy juntando.",
  5: "Cinco meses, No sabo kid.\n\nUna mano completa. Cuéntalos con los dedos y luego imagina que esa mano es la mía.\n\nTe quiero más que el primer mes, y el primer mes ya era mucho.",
  6: "¡Medio año, Prietito!\n\nSeis meses demostrando que la distancia es un número y nosotros somos otra cosa.\n\nHoy toca celebrarlo bien: arréglate, pide algo rico y hazme videollamada. Tenemos una cita.",
  siempre: "¡Hoy cumplimos {meses}, Prietito!\n\nOtro 17 y te sigo escogiendo, de lejos, de cerca y como nos toque.\n\nGracias por un mes más. Ponle play a un casete, mándame una foto de tu cara y vamos por el que sigue."
};

// Cartas de meses que ya pasaron: salen como sobres aparte, siempre abiertos
const MESES_PASADOS = [
  { mes: 1, cuando: "quieras volver al mes uno", color: "mostaza", timbre: "brote" },
  { mes: 2, cuando: "quieras volver al mes dos", color: "azul", timbre: "brotes" }
];
