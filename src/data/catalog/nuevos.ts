import type { CatalogEntry } from './types'

/**
 * Ampliación del catálogo (v1.1.0) con los juegos pedidos por [@axgaldo](https://github.com/axgaldo).
 * Las etiquetas/categorías se asignan en ../catalog/index.ts.
 */
export const NUEVOS: CatalogEntry[] = [
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'castillos-toscana',
    title: 'Los Castillos de Toscana',
    description: 'Construye tu ducado toscano con cartas de acción, losetas y bonificaciones de región.',
    playersMin: 2,
    playersMax: 4,
    durationMin: 75,
    difficulty: 3,
    setup: [
      'Cada jugador toma un tablero de ducado y sus marcadores.',
      'Baraja las losetas de edificio y colócalas por niveles en el tablero central.',
      'Forma el mazo de cartas de acción y reparte la mano inicial.',
      'Elige el jugador inicial (el último que visitó la Toscana, si no hay duda).',
    ],
    turn: [
      '1. Juega 1 o más cartas de acción de tu mano para colocar losetas, activar edificios o conseguir recursos.',
      '2. Resuelve los efectos encadenados y las bonificaciones de las regiones que completes.',
      '3. Roba hasta tu límite de mano y pasa el turno.',
    ],
    endCondition: 'La partida termina tras la ronda final; se puntúan ducados, regiones completadas y bonificaciones.',
    scoring: [
      'Puntos por losetas colocadas y regiones completadas en tu ducado.',
      'Bonificaciones de edificios, recursos sobrantes y objetivos de fin de partida.',
      'Algunas cartas dan puntos finales: léelas antes de descartarlas.',
    ],
    forgotten: [
      { title: 'Regiones completas', text: 'Al completar una región se disparan bonificaciones inmediatas: no olvides puntuarlas.' },
      { title: 'Combos de cartas', text: 'Las cartas se encadenan dentro del mismo turno: planifica la mano completa antes de jugar.' },
      { title: 'Revisa tu edición', text: 'El detalle de los edificios y las bonificaciones varía según la edición: consulta las cartas.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'castillos-borgona',
    title: 'Los Castillos de Borgoña',
    description: 'Dados, losetas hexagonales y un ducado que crece ronda a ronda (edición especial).',
    playersMin: 1,
    playersMax: 4,
    durationMin: 90,
    difficulty: 3,
    setup: [
      'Cada jugador toma su tablero de ducado (lado A o B) y sus marcadores de puntos y plata.',
      'Prepara los depósitos centrales: coloca las losetas por tipos en sus montones (castillos, edificios, animales, conocimiento, barcos y minas).',
      'Cada jugador recibe sus dados y sus trabajadores iniciales.',
      'Revela las losetas iniciales de los depósitos y deja la bolsa a mano.',
    ],
    turn: [
      '1. Tira tus 2 dados.',
      '2. Usa cada dado como acción: coger una loseta del depósito de ese número, colocar una loseta en una casilla del mismo número de tu tablero, vender mercancías o coger 2 trabajadores.',
      '3. Los trabajadores permiten cambiar el valor de un dado (±1).',
      '4. Al completar una región de tu ducado, puntúas según su tamaño y disparas bonificaciones.',
    ],
    endCondition: 'La partida dura 5 rondas (eras); al final de la quinta se puntúa todo.',
    scoring: [
      'Regiones completadas: puntos según el tamaño de la región y sus bonificaciones.',
      'Animales: puntos por los animales distintos de la región. Barcos y minería: ingresos y puntos.',
      'Losetas de conocimiento y de bonificación: PV al completar las regiones correspondientes. La plata sobrante también puntúa.',
    ],
    forgotten: [
      { title: 'Casilla del número correcto', text: 'No puedes colocar una loseta sin una casilla libre del número correcto (el castillo permite colocarla encima y repetir acción).' },
      { title: 'Trabajadores', text: 'Cada trabajador gastado se descarta: consigue más con la acción de trabajadores (2 por dado).' },
      { title: 'Vender mercancías', text: 'Vender usa cualquier dado y da plata/puntos según el tipo y la cantidad de mercancía.' },
      { title: 'Lado del tablero', text: 'Jugad todos con el mismo lado (A o B) y con el mapa de depósitos correspondiente: no se mezclan.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'ankh',
    title: 'Ankh: Dioses de Egipto',
    description: 'Dioses egipcios, seguidores y monumentos: controla Egipto y gana el favor divino.',
    playersMin: 2,
    playersMax: 4,
    durationMin: 120,
    difficulty: 4,
    setup: [
      'Cada jugador elige un dios y toma sus figuras (dios, guardianes y seguidores).',
      'Monta el tablero según el número de jugadores y coloca obeliscos, regiones y losetas de escenario.',
      'Prepara el mazo de batalla y los marcadores de favor.',
      'Elige el jugador inicial.',
    ],
    turn: [
      '1. Realiza tus acciones: invoca seguidores, mueve a tu dios y guardianes, construye monumentos o resuelve batallas.',
      '2. Las batallas se resuelven con cartas: gana quien tenga más fuerza en la región.',
      '3. Gana presencia en las regiones y seguidores para puntuar al final de cada era.',
    ],
    endCondition: 'La partida termina al final de la era final; se puntúa el control de regiones, los seguidores y los monumentos.',
    scoring: [
      'Puntos por seguidores y control de regiones al final de cada era.',
      'Monumentos construidos y objetivos del escenario.',
      'La regla de fusión de dioses (si se activa) puede compartir la victoria: revisadla en el reglamento.',
    ],
    forgotten: [
      { title: 'Batallas con cartas', text: 'Las batallas usan el mazo, no dados: revela tu fuerza solo cuando toque.' },
      { title: 'Obeliscos y monumentos', text: 'Modifican el control de las regiones y cómo se puntúa cada era.' },
      { title: 'Fusión de dioses', text: 'Es una regla especial de final de partida: leedla antes de empezar.' },
      { title: 'Habilidad del dios', text: 'Cada dios tiene una habilidad única: no la olvides al planificar tu era.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'rattus',
    title: 'Rattus',
    description: 'La peste negra en Europa: coloca a tu gente antes de que las ratas lo hagan por ti.',
    playersMin: 2,
    playersMax: 4,
    durationMin: 45,
    difficulty: 2,
    expansions: [
      {
        id: 'big-box',
        name: 'Big Box (5-6 jugadores)',
        description: 'Añade piezas y ratas para dos jugadores más y los módulos del Big Box.',
        playersMax: 6,
        durationDeltaMin: 15,
        setup: [
          'Usa las piezas y los tokens de rata del Big Box para los jugadores 5 y 6.',
          'Reparte los personajes extra y sigue el reparto inicial de tu edición del Big Box.',
        ],
        turn: [
          'Con 5-6 jugadores, la propagación de la peste usa los tokens de rata adicionales del Big Box.',
          'Los módulos de expansión incluidos pueden cambiar las acciones de personaje: elegid cuáles jugáis antes de empezar.',
        ],
        forgotten: [
          {
            title: 'Reparto del Big Box',
            text: 'El Big Box añade componentes para 5-6 jugadores y expansiones; revisad su reglamento para el reparto inicial.',
          },
        ],
      },
    ],
    setup: [
      'Monta el tablero de Europa y prepara los marcadores de las regiones.',
      'Cada jugador elige un personaje inicial y recibe sus cubos.',
      'Coloca los tokens de rata iniciales según el número de jugadores.',
      'Decide quién empieza.',
    ],
    turn: [
      '1. Elige una acción de personaje disponible (curandero, caballero, mercader, bruja…): coloca cubos, elimina o mueve ratas.',
      '2. Si la peste estalla en una región, se eliminan cubos de esa región.',
      '3. La peste se propaga al final del turno según el reglamento.',
    ],
    endCondition: 'La partida termina al colocarse el último token de rata; gana quien tenga más cubos en el tablero.',
    scoring: [
      'Cubos en el tablero al final: cada cubo vale 1 punto.',
      'Desempate: la presencia del personaje en las regiones.',
    ],
    forgotten: [
      { title: 'Colocar gente no siempre es bueno', text: 'La peste solo estalla cuando hay suficientes ratas: a veces conviene esperar.' },
      { title: 'Cambio de personajes', text: 'Los personajes cambian cada ronda: planifica según el que te toque.' },
      { title: 'Cubos perdidos', text: 'Los cubos eliminados por la peste no vuelven: cuida dónde te expandes.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'cascadia',
    title: 'Cascadia',
    description: 'Crea hábitats y coloca fauna del Pacífico noroeste: puzle y bonificaciones.',
    playersMin: 1,
    playersMax: 4,
    durationMin: 40,
    difficulty: 2,
    setup: [
      'Baraja las losetas de hábitat y los tokens de fauna por separado.',
      'Revela 4 parejas (loseta + token) en el mercado.',
      'Prepara las cartas de bonificación de fauna y las fichas de naturaleza.',
      'Cada jugador empieza con su mapa vacío y su reserva de fichas de naturaleza.',
    ],
    turn: [
      '1. Elige una pareja del mercado (loseta + token).',
      '2. Coloca la loseta en tu mapa: debe tocar al menos otra loseta.',
      '3. Coloca el token de fauna en una loseta compatible (o guárdalo si no cabe).',
      '4. Repón el mercado y puedes gastar fichas de naturaleza para cambiar un token.',
    ],
    endCondition: 'La partida termina cuando se agota el mercado (20 turnos por jugador). Se puntúa todo.',
    scoring: [
      'Cada hábitat conectado: tamaño del corredor × número de animales de ese hábitat en él.',
      'Bonificaciones de fauna (mayorías y parejas según la carta de objetivo).',
      'Cada ficha de naturaleza sobrante vale 1 punto.',
    ],
    forgotten: [
      { title: 'Hábitat compatible', text: 'Los animales deben colocarse en su hábitat, o en ríos/bosques si el token lo permite.' },
      { title: 'Sin diagonales', text: 'Los corredores solo conectan por lados, nunca en diagonal.' },
      { title: 'Repón siempre', text: 'El mercado se repone al final de tu turno, aunque no hayas colocado el token.' },
      { title: 'Fichas de naturaleza', text: 'Sirven para recolocar tokens: no las malgastes al principio.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'zombicide',
    title: 'Zombicide (2ª edición)',
    description: 'Supervivientes contra hordas: cooperativo de acción con misiones y ruido que atrae zombis.',
    playersMin: 1,
    playersMax: 6,
    durationMin: 60,
    difficulty: 3,
    setup: [
      'Elegid misión y montad el tablero con sus losetas, zonas de aparición y objetivos.',
      'Cada jugador elige un superviviente, su tablero y su arma inicial.',
      'Prepara los mazos de zombis, equipo y eventos; coloca puertas y marcadores.',
      'Colocad los supervivientes en la zona de inicio.',
    ],
    turn: [
      '1. Los supervivientes se activan por orden: cada uno tiene 3 acciones (mover, atacar, abrir puertas, buscar…).',
      '2. El ruido atrae zombis a esa zona al final del turno.',
      '3. Fase de zombis: aparecen, se mueven hacia el ruido/supervivientes y atacan.',
      '4. Comprobad objetivos y subid de nivel (más equipo y habilidades).',
    ],
    endCondition: 'La misión termina al cumplir sus objetivos (o si todos los supervivientes caen).',
    scoring: [
      'No hay puntuación: ganáis o perdéis la misión en equipo.',
    ],
    forgotten: [
      { title: 'Los zombis atacan en su fase', text: 'No atacan al moverse los supervivientes, sino en la fase de zombis.' },
      { title: 'Peligro de las abominaciones', text: 'No se dejan engañar por el ruido normal: son el mayor peligro de la partida.' },
      { title: 'Intercambio de objetos', text: 'Puedes intercambiar objetos con compañeros que estén en tu misma zona.' },
      { title: 'Subir de nivel', text: 'Al ganar experiencia desbloqueas habilidades: revisa tu tablero al subir.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'marvel-zombies',
    title: 'Marvel Zombies (Zombicide)',
    description: 'Zombicide marvelita en modo Héroes por defecto, con variante de 4 o 6 héroes y modo zombi.',
    playersMin: 1,
    playersMax: 6,
    durationMin: 90,
    difficulty: 4,
    setup: [
      'Por defecto se juega en modo Héroes (caja Heroes\' Resistance): cada jugador controla un superhéroe vivo.',
      'En modo Héroes jugad con 4 héroes; usad 6 solo con la variante ampliada.',
      'Montad la misión, el tablero y las zonas de aparición según el escenario.',
      'Preparad los mazos de equipo, poderes y enemigos; cada jugador toma su tablero.',
      'Colocad los héroes en la zona inicial que indique la misión.',
    ],
    turn: [
      'Modo Héroes: cada jugador activa a su héroe (mover, atacar, usar poderes) y después actúan los enemigos.',
      'Gestionad apariciones, ruido y los objetivos de la misión.',
      'Subid de nivel al eliminar enemigos para desbloquear poderes.',
    ],
    endCondition: 'La partida termina al completar (o fallar) los objetivos de la misión.',
    scoring: [
      'Cooperativo: ganáis o perdéis juntos.',
    ],
    forgotten: [
      { title: '4 o 6 héroes', text: 'El número de héroes (4 o 6) se decide antes de montar la misión: no se cambia a mitad.' },
      { title: 'Heroes\' Resistance', text: 'En modo Héroes los enemigos los controla el juego con sus cartas de activación.' },
      { title: 'Héroes caídos', text: 'Un héroe derrotado complica la misión: protege al grupo y gestiona el ruido.' },
      { title: 'Mazos distintos por modo', text: 'El modo héroes y el modo zombi usan tableros y poderes diferentes: no mezcléis los mazos.' },
    ],
    expansions: [
      {
        id: 'modo-zombis',
        name: 'Modo Zombis',
        description: 'Cambia de bando: controla héroes zombificados y devora para ganar poder.',
        setup: [
          'Cada jugador controla un héroe zombi y coloca su figura en la zona inicial de zombis.',
          'Preparad los mazos de poderes de zombi; los héroes vivos y S.H.I.E.L.D. los controla el juego.',
          'Los objetivos de la misión cambian a los del modo zombi de tu edición.',
        ],
        turn: [
          'Modo Zombis: activa a tu zombi (mover, atacar, devorar) y después actúan los enemigos vivos.',
          'Devorar peatones y eliminar enemigos te da poder y sube tu nivel de hambre: si no comes, el hambre te consume.',
        ],
        endCondition: 'La partida termina al completar los objetivos del modo zombi; si un héroe zombi es eliminado, se pierde la misión.',
        scoring: [
          'Cooperativo también en modo zombi: todos ganáis o perdéis juntos, pero competís por devorar más y subir de nivel.',
        ],
        forgotten: [
          { title: 'Hambre', text: 'El hambre crece: si no devoras, tus poderes se vuelven contra ti. Alimenta a tu zombi cada ronda.' },
          { title: 'Heroes zombificados', text: 'Los héroes vivos pueden convertirse en zombis: revisa las cartas de enemigo de tu edición.' },
          { title: 'Modo distinto, tablero distinto', text: 'No mezcléis los mazos ni los tableros del modo héroes con los del modo zombi.' },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'fallout',
    title: 'Fallout: El Juego de Tablero',
    description: 'Aventura postnuclear: explora la Commonwealth, sube de nivel y cumple tu agenda secreta.',
    playersMin: 1,
    playersMax: 4,
    durationMin: 150,
    difficulty: 3,
    setup: [
      'Elegid escenario y preparad sus cartas de misión y agenda.',
      'Montad el mapa con las losetas iniciales y los mazos de encuentro.',
      'Cada jugador toma su tablero S.P.E.C.I.A.L., su figura y su equipo inicial.',
      'Robad vuestra agenda secreta (no la enseñéis).',
    ],
    turn: [
      '1. Realiza 2 acciones: mover, explorar, luchar, descansar o comerciar.',
      '2. Resuelve encuentros y gana experiencia (sube de nivel y mejora S.P.E.C.I.A.L.).',
      '3. Avanza tu misión y tu agenda en secreto; la radiación y los caps importan.',
    ],
    endCondition: 'Cada escenario define cuándo termina y cómo se puntúa (normalmente al completar la misión final).',
    scoring: [
      'Puntos por la misión del escenario, tu agenda secreta y las mejoras de tu personaje.',
      'Los caps, el equipo y las conquistas pueden sumar según el escenario.',
    ],
    forgotten: [
      { title: 'Agenda secreta', text: 'No la enseñes ni la leas en voz alta: es tu objetivo oculto.' },
      { title: 'Radiación', text: 'La radiación afecta a tu salud: gestiónala como un recurso más.' },
      { title: 'El final depende del escenario', text: 'Lee las condiciones de final antes de empezar: cada escenario cambia la partida.' },
      { title: 'Niveles y equipo', text: 'Subir de nivel mejora tu S.P.E.C.I.A.L. y desbloquea opciones: no acumules experiencia sin gastarla.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'gloomhaven-garras',
    title: 'Gloomhaven: Garras de León',
    description: 'Campaña cooperativa táctica con las primeras misiones guiadas: ideal para aprender Gloomhaven.',
    playersMin: 1,
    playersMax: 4,
    durationMin: 90,
    difficulty: 4,
    setup: [
      'Cada jugador elige uno de los 4 personajes y prepara su mazo de habilidad.',
      'Abrid el libro de escenarios en el escenario 1: los primeros son un tutorial guiado.',
      'Preparad el mazo de monstruos, el tablero de elementos y los marcadores de iniciativa.',
      'Colocad monstruos y héroes según el escenario.',
    ],
    turn: [
      '1. Cada jugador elige 2 cartas de habilidad y declara la iniciativa de la más baja.',
      '2. En orden de iniciativa, cada figura ejecuta la parte superior de UNA carta y la inferior de OTRA.',
      '3. Los monstruos usan su carta de estadísticas y su iniciativa.',
      '4. Descansa (corta o larga) para recuperar cartas; gana experiencia al usar habilidades y al completar el escenario.',
    ],
    endCondition: 'La misión termina al cumplir su objetivo (normalmente eliminar enemigos o sobrevivir); la campaña sigue con el siguiente escenario.',
    scoring: [
      'No hay puntos: se gana la misión en equipo y se progresa en la campaña (experiencia, oro y mejoras).',
    ],
    forgotten: [
      { title: 'Una superior y otra inferior', text: 'Debes jugar la parte superior de UNA carta y la inferior de OTRA (nunca dos superiores).' },
      { title: 'Iniciativa', text: 'La iniciativa del turno es la de la carta más baja que juegas.' },
      { title: 'Elementos', text: 'Los elementos (fuego, hielo…) se cargan y consumen: fíjate en el tablero de elementos.' },
      { title: 'Tutoriales', text: 'Los primeros escenarios son tutoriales: sigue el libro sin leer todo el reglamento.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'dilema-del-rey',
    title: 'El Dilema del Rey',
    description: 'Legacy narrativo: vuestra casa decide el destino del reino… y el suyo propio.',
    playersMin: 3,
    playersMax: 5,
    durationMin: 60,
    difficulty: 3,
    setup: [
      'Cada jugador elige una casa y coge su pantalla, su influencia y sus cartas de casa.',
      'Abrid el sobre de la primera partida y seguid sus instrucciones (legacy).',
      'Preparad el mazo de dilemas, la balanza del poder y los marcadores de prestigio.',
      'Un jugador hace de «voz del rey» (narrador) en cada dilema.',
    ],
    turn: [
      '1. Se lee un dilema y se debate: cada opción tiene consecuencias.',
      '2. Votad en secreto con vuestra influencia; el resultado mueve la balanza del poder del reino.',
      '3. Resolved consecuencias (a veces abriendo sobres) y actualizad prestigio y poder de las casas.',
    ],
    endCondition: 'La campaña termina tras la última sesión (los sobres marcan el final); gana la casa con más prestigio.',
    scoring: [
      'Prestigio de cada casa al final de la campaña (y objetivos ocultos).',
      'La balanza del poder del reino también decide el destino de todos: puede acabar mal para el reino.',
    ],
    forgotten: [
      { title: 'Es un legacy', text: 'Las decisiones y los sobres son permanentes: no hay vuelta atrás.' },
      { title: 'La voz del rey', text: 'El narrador no vota: aplica las consecuencias y lleva la historia.' },
      { title: 'La balanza del poder', text: 'Importa aunque no puntúe directamente: puede cambiar el final de la campaña.' },
      { title: 'Registro', text: 'Llevad un registro de lo ocurrido: la campaña se juega en varias sesiones.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'little-secret',
    title: 'Little Secret',
    description: 'Deducción y bluf en una sociedad secreta: encuentra a los infiltrados sin revelar tu palabra.',
    playersMin: 3,
    playersMax: 9,
    durationMin: 20,
    difficulty: 1,
    setup: [
      'Reparte a cada jugador una carta con su palabra secreta: los discípulos comparten la palabra buena; infiltrados y periodista tienen otra (o ninguna).',
      'Nadie sabe con certeza si es discípulo o infiltrado: se deduce comparando pistas.',
      'Deja la carta de códigos secretos y, con 6+ jugadores, las cartas de poder a la vista.',
      'Decide quién da la primera pista.',
    ],
    turn: [
      '1. Por turnos, cada jugador da una pista corta relacionada con su palabra secreta.',
      '2. Tras la ronda de pistas, debated quién parece tener una palabra distinta (o ninguna, si es el periodista).',
      '3. Votad y eliminad a un jugador; si era infiltrado o periodista, el bando del bien respira.',
    ],
    endCondition: 'La partida termina cuando se eliminan todos los infiltrados y al periodista, o cuando quedan solo dos jugadores: los no eliminados puntúan.',
    scoring: [
      'Los discípulos no eliminados puntúan por cada infiltrado o periodista descubierto.',
      'Los infiltrados y el periodista puntúan si logran esconderse hasta el final.',
      'Los eliminados no puntúan en esa ronda; el juego se juega a varias rondas.',
    ],
    forgotten: [
      { title: 'Tu rol es incierto', text: 'Todos ven su carta, pero no saben si es la palabra buena: la verdad se descubre con las pistas de los demás.' },
      { title: 'El periodista farolea', text: 'No tiene palabra secreta: debe construirse una historia con las pistas que escuche.' },
      { title: 'Pistas sutiles', text: 'Una pista demasiado evidente te delata; una demasiado vaga también. El equilibrio es el juego.' },
      { title: 'Cartas de poder', text: 'Con 6 o más jugadores puedes añadirlas para dar más variedad a las rondas.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'cubitos',
    title: 'Cubitos',
    description: 'Carrera de cubitos: construye tu bolsa de dados y arriésgate a avanzar más.',
    playersMin: 2,
    playersMax: 4,
    durationMin: 45,
    difficulty: 2,
    setup: [
      'Cada jugador elige un corredor y prepara su bolsa inicial de dados y su tablero.',
      'Monta la pista de carrera y coloca los marcadores en la salida.',
      'Revela las cartas/mejoras de dados disponibles (mercado).',
    ],
    turn: [
      '1. Saca dados de tu bolsa y tíralos; asigna cada resultado a mover, ganar monedas o activar habilidades.',
      '2. Puedes seguir tirando (push your luck): si haces «pifia», pierdes los resultados de esa tirada.',
      '3. Con monedas compras dados nuevos para tu bolsa y terminas tu turno.',
    ],
    endCondition: 'La partida termina en cuanto un corredor cruza la línea de meta.',
    scoring: [
      'Gana quien cruce primero la meta; el resto se ordena por posición (consulta tu edición).',
    ],
    forgotten: [
      { title: 'Pifia', text: 'Si haces «bust» pierdes los resultados de la tirada, no los dados de la bolsa.' },
      { title: 'Los dados van a la bolsa', text: 'Los dados comprados entran en la bolsa, no en la mano: se roban al azar.' },
      { title: 'Lee tus dados', text: 'Cada dado tiene habilidades distintas: revisa qué hace antes de tirarlo.' },
      { title: 'Cuándo parar', text: 'Arriesgarse da más avance, pero puede dejarte sin turno: mide el riesgo.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'furnace',
    title: 'Furnace',
    description: 'Motor económico en 4 rondas: subasta de empresas, recursos y producción en cadena.',
    playersMin: 2,
    playersMax: 4,
    durationMin: 45,
    difficulty: 3,
    setup: [
      'Cada jugador recibe su carta de empresa inicial, los recursos que indica y sus 4 discos de puja (1-4).',
      'Revela las cartas de empresa de la ronda (6-8 según jugadores) con su cara básica.',
      'Prepara los cubos de carbón, lingotes de hierro, barriles de petróleo y las monedas.',
      'Baraja y reparte, si queréis, una carta de capitalista a cada jugador (variante).',
    ],
    turn: [
      '1. Subasta: por turnos colocad un disco de puja en una carta sin disco del mismo valor; no puedes repetir carta. Al acabar, se resuelven las cartas de izquierda a derecha.',
      '2. El disco más alto gana la carta; los discos menores reciben compensación (recursos × valor del disco o conversiones).',
      '3. Producción: usa tus empresas en el orden que quieras para conseguir recursos, transformarlos y mejorar cartas.',
    ],
    endCondition: 'La partida dura 4 rondas; al terminar, gana quien tenga más dinero.',
    scoring: [
      'Gana quien acumule más dinero al final de la cuarta ronda.',
      'Las conversiones y los recursos sirven para producir dinero: planifica tu cadena.',
    ],
    forgotten: [
      { title: 'Perder la puja compensa', text: 'Si pierdes una puja recibes la compensación de la carta multiplicada por el valor de tu disco: a veces interesa perder.' },
      { title: 'Un disco por carta', text: 'No puedes colocar dos discos en la misma carta ni uno del mismo valor que ya esté ahí.' },
      { title: 'Mejorar cartas', text: 'La acción de mejorar desbloquea la segunda acción de la carta: las cadenas ganan enteros.' },
      { title: 'Orden de producción', text: 'Las cartas se resuelven en el orden que elijas: deja el dinero para el final.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'terraforming-mars',
    title: 'Terraforming Mars',
    description: 'Corporaciones terraformando Marte: cartas, producción y proyectos a largo plazo.',
    playersMin: 1,
    playersMax: 5,
    durationMin: 120,
    difficulty: 4,
    expansions: [
      {
        id: 'preludio',
        name: 'Preludio',
        description: 'Fase inicial extra con preludios y proyectos que aceleran el arranque.',
        durationDeltaMin: 15,
        setup: [
          'Reparte 4 cartas de preludio a cada jugador y conservad 2 (según el reglamento de Preludio).',
          'Resolved la fase de preludios antes de la primera generación: cada preludio da recursos, producción o proyectos.',
          'Cada jugador añade los proyectos iniciales extra que indique tu edición de Preludio.',
        ],
        turn: [
          'Con Preludio, la partida empieza directamente en la primera generación, tras resolver los preludios.',
        ],
        forgotten: [
          {
            title: 'El preludio va antes',
            text: 'La fase de preludios se juega ANTES de la primera generación: reparte, elige y resuelve; después empieza la ronda 1.',
          },
          {
            title: 'Más rápido, no más fácil',
            text: 'Preludio acelera el motor inicial de todos: la partida dura menos generaciones, así que cada decisión pesa más.',
          },
        ],
      },
    ],
    setup: [
      'Cada jugador elige una corporación y recibe cartas de proyecto iniciales (conserva las que puedas pagar según el reglamento).',
      'Coloca el tablero de Marte con los océanos y las escalas de oxígeno y temperatura.',
      'Cada jugador empieza con su producción inicial según la corporación.',
      'Decide el orden de juego con los marcadores de turno.',
    ],
    turn: [
      '1. Elige 1 o 2 acciones: jugar proyectos, usar acciones de cartas, hitos o logros.',
      '2. Paga con megacréditos y ajusta tu producción de recursos.',
      '3. Al final de la ronda, la producción genera recursos y se avanza el marcador de generación.',
      'Opcional — Preludio: añade una fase inicial con preludios y proyectos que aceleran el arranque.',
    ],
    endCondition: 'La partida termina cuando se cumplen las 3 condiciones globales: oxígeno al 14 %, temperatura +8 °C y 9 océanos.',
    scoring: [
      'PV de tus cartas + tu TR (rating) + ciudades/bosques en el tablero.',
      'Hitos y logros conseguidos + recursos sobrantes según el reglamento.',
    ],
    forgotten: [
      { title: 'Tres condiciones globales', text: 'La partida solo acaba al cumplirse las tres: vigila el oxígeno, la temperatura y los océanos.' },
      { title: 'Hitos y logros', text: 'Se pagan con megacréditos y por orden de llegada: no regales los primeros.' },
      { title: 'Producción y TR', text: 'Al subir el TR se ajusta la producción de megacréditos: no lo olvides.' },
      { title: 'Con Preludio', text: 'La fase de preludios va ANTES de la primera generación: reparte los preludios y resuelve sus efectos.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'one-round',
    title: 'One Round?',
    description: 'Party cooperativo de asociación de palabras: colocad los números entre conceptos antes de perder las 3 vidas.',
    playersMin: 2,
    playersMax: 12,
    durationMin: 15,
    difficulty: 1,
    setup: [
      'Coloca en círculo las 3 cartas iniciales (0/100, 33 y 66) y escribid una palabra libre en cada una.',
      'Baraja el resto de cartas numeradas y colocad 12 boca abajo en el centro.',
      'Prepara las 3 fichas de vida y el reloj de arena.',
      'Elegid al primer informante.',
    ],
    turn: [
      '1. El informante roba la carta superior, mira su número en secreto y da UNA pista que sitúe ese número entre dos cartas del círculo.',
      '2. El equipo debate y coloca la carta en el hueco que cree correcto.',
      '3. Si aciertan, se escribe la palabra en la carta y sigue el turno; si fallan, perdéis 1 vida.',
    ],
    endCondition: 'Ganáis si colocáis las 12 cartas antes de perder las 3 vidas. Al perder la tercera vida pasáis al «tiempo extra»: el informante y el equipo tienen 20 segundos por carta.',
    scoring: [
      'Cooperativo: se gana o se pierde en equipo.',
      'Variante por equipos: cada equipo tiene sus propias vidas y gana el que antes complete su círculo.',
    ],
    forgotten: [
      { title: 'La pista sitúa un número', text: 'No describes una palabra: das una pista del intervalo donde encaja el número (entre «tarta» y «fruta» cabe «dulce»).' },
      { title: 'Tercera vida = tiempo extra', text: 'Al fallar la tercera no se pierde: se entra en tiempo extra con 20 segundos por turno.' },
      { title: 'El círculo se complica', text: 'Cuantas más cartas hay, más estrechos son los intervalos: las pistas deben ser cada vez más precisas.' },
      { title: 'Libro de retos', text: 'Los 28 retos fijan las palabras iniciales (marca, músico, prenda…) para partidas más guiadas.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'feed-the-kraken',
    title: 'Feed the Kraken',
    description: 'Roles ocultos a bordo: marineros, piratas y cultistas luchan por llevar el barco a su destino.',
    playersMin: 5,
    playersMax: 11,
    durationMin: 90,
    difficulty: 3,
    setup: [
      'Monta el tablero de la travesía y coloca el barco en la salida.',
      'Reparte las afiliaciones secretas: marineros leales, piratas (se reconocen entre sí) y cultistas.',
      'Cada jugador recibe su carta de personaje visible y sus pistolas para las amotinaciones.',
      'Nombrad al primer capitán (el último que haya navegado, si no hay acuerdo).',
    ],
    turn: [
      '1. El capitán elige lugarteniente y navegante; los demás intentan influir o amotinarse.',
      '2. El lugarteniente y el navegante reciben órdenes (cartas) y el navegante decide la dirección: el barco avanza.',
      '3. Resolved los eventos de la ruta (visiones, sirenas, registros, conversiones del culto) y rotad los puestos.',
    ],
    endCondition: 'Gana la facción que lleve el barco a su destino: tierra firme (marineros), Triángulo de las Bermudas (piratas) o el territorio del Kraken (culto). El culto también puede ganar sacrificando a su líder.',
    scoring: [
      'No hay puntos: victoria por facción secreta al final de la travesía.',
    ],
    forgotten: [
      { title: 'Los piratas se conocen', text: 'Al inicio los piratas se reconocen entre sí; marineros y cultistas deben deducir aliados.' },
      { title: 'Amotinarse con pistolas', text: 'Si no confías en los oficiales, inicia una amotinación con tus pistolas: se resuelve en secreto.' },
      { title: 'El culto convierte', text: 'Ciertas cartas permiten al líder del culto convertir a otro jugador: la traición puede aparecer a mitad de partida.' },
      { title: 'Poderes de personaje', text: 'Son visibles y se usan una vez: el momento de gastarlos es clave.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'chao-pescao',
    title: 'Chao Pescao (Sounds Fishy)',
    description: 'Party de respuestas falsas: cuela las tuyas y pesca las mentiras de los demás.',
    playersMin: 4,
    playersMax: 10,
    durationMin: 30,
    difficulty: 1,
    setup: [
      'Un jugador hace de «pescador» y roba una carta de pregunta.',
      'Cada jugador recibe su pez/respuesta: uno tiene la respuesta verdadera y el resto debe inventarla.',
      'Deja las fichas de puntos y las cartas a mano; elegid al primer pescador.',
    ],
    turn: [
      '1. El pescador lee la pregunta en voz alta.',
      '2. Cada jugador muestra/da su respuesta: una es la verdadera y las demás son inventadas.',
      '3. El pescador elimina respuestas falsas para pescar puntos; si descarta la verdadera, pierde los puntos de la ronda.',
    ],
    endCondition: 'Cada ronda termina cuando se resuelven las respuestas; jugad las rondas que queráis y sumad puntos.',
    scoring: [
      'Ganas puntos por pescar respuestas falsas y por colar las tuyas sin que las detecten.',
      'Si eliges la respuesta verdadera creyendo que era falsa, pierdes los puntos de la ronda.',
    ],
    forgotten: [
      { title: 'Solo una respuesta es real', text: 'El resto las inventan los propios jugadores: nadie puede consultar nada.' },
      { title: 'El pescador pregunta', text: 'El pescador no responde a la ronda: lee la pregunta y elimina respuestas.' },
      { title: 'Equilibrio al mentir', text: 'Una mentira muy obvia se pesca; una demasiado rara también. Mezcla lo plausible con lo absurdo.' },
      { title: 'La gracia es reírse', text: 'No hay estrategia profunda: cuanto más disparatadas sean las respuestas, mejor la partida.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'wonders-duel-7',
    title: '7 Wonders Duel',
    description: 'Duelo de civilizaciones para dos: elige cartas de la pirámide y construye tu supremacía.',
    playersMin: 2,
    playersMax: 2,
    durationMin: 30,
    difficulty: 2,
    setup: [
      'Cada jugador elige 4 maravillas de las disponibles y las coloca en su tablero.',
      'Prepara las 3 eras de cartas, el marcador militar y el de ciencia.',
      'Decide quién empieza: os alternaréis.',
    ],
    turn: [
      '1. Elige una carta accesible de la pirámide (que no esté tapada).',
      '2. Construye el edificio (pagando con monedas o cadenas), construye una maravilla o descarta por monedas.',
      '3. Avanza el marcador militar o científico si la carta lo indica.',
      '4. Si te falta un recurso, cómpralo al banco: 2 monedas + 1 por cada recurso de ese tipo que tenga el rival.',
    ],
    endCondition: 'La partida termina al final de la era III… salvo victoria instantánea militar o científica.',
    scoring: [
      'Puntos por cartas (azules, amarillas, gremios, maravillas y monedas) al final.',
      'Victoria instantánea: llegar al final de la pista militar o reunir 6 símbolos científicos distintos.',
    ],
    forgotten: [
      { title: 'Victoria instantánea', text: 'La militar y la científica acaban la partida al momento: vigila al rival.' },
      { title: 'Comprar recursos', text: 'Pagas 2 monedas + 1 por cada recurso de ese tipo que produzca el rival.' },
      { title: 'Maravillas', text: 'También pueden darte la victoria militar o científica: no las infravalores.' },
      { title: 'Descartar', text: 'Descartar una carta te da monedas: úsalo cuando no te convenga nada.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'quest',
    title: 'Quest',
    description: 'Deducción social artúrica: leales y esbirros de Mordred deciden el destino de Avalon.',
    playersMin: 4,
    playersMax: 10,
    durationMin: 30,
    difficulty: 2,
    setup: [
      'Reparte los roles secretos: leales a Arturo y esbirros de Mordred según el número de jugadores.',
      'Prepara el mazo de misiones, las cartas de éxito/fracaso y los marcadores de misión.',
      'Elegid al primer líder.',
    ],
    turn: [
      '1. El líder elige directamente a los miembros de la misión (no hay votación de equipo, a diferencia de Avalon).',
      '2. Cada miembro elige en secreto una carta de éxito o de fracaso.',
      '3. Se resuelve la misión (basta un fracaso para fallarla) y se pasa el liderazgo.',
    ],
    endCondition: 'Los leales ganan si completan 3 misiones con éxito; los esbirros de Mordred, si hacen fracasar 3 misiones.',
    scoring: [
      'Sin puntos: victoria por bando secreto.',
    ],
    forgotten: [
      { title: 'No hay votación de equipo', text: 'El líder decide los miembros y eso cambia todo respecto a Avalon: la información se lee en las elecciones.' },
      { title: 'La ficha de magia', text: 'La magia obliga a un jugador a tener éxito en la misión: es el salvavidas del bando del bien.' },
      { title: 'Roles especiales', text: 'Algunos roles (como Morgana) pueden fallar incluso con la magia: revisad los roles opcionales antes de jugar.' },
      { title: 'Un solo fracaso basta', text: 'Basta una carta de fracaso para que la misión se pierda: cuidado con quién va.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'heroquest',
    title: 'HeroQuest',
    description: 'Mazmorreo clásico: el máster coloca el mapa y los héroes lo exploran. Compatible con su app oficial.',
    playersMin: 2,
    playersMax: 5,
    durationMin: 90,
    difficulty: 1,
    setup: [
      'Elegid la misión del libro de aventuras y montad el tablero según el mapa.',
      'Cada jugador elige un héroe con su ficha y equipo inicial.',
      'El máster (o la app oficial) prepara monstruos, trampas y tesoros.',
    ],
    turn: [
      '1. Los héroes se mueven y actúan (atacar, buscar, abrir puertas).',
      '2. El máster mueve y ataca con los monstruos.',
      '3. Resolved trampas, tesoros y eventos según la misión.',
    ],
    endCondition: 'La misión termina al cumplir su objetivo (normalmente escapar o derrotar al jefe).',
    scoring: [
      'No hay puntuación: el grupo gana o pierde la misión y conserva el botín entre aventuras.',
    ],
    forgotten: [
      { title: 'Usa la app oficial', text: 'Si no quieres que nadie haga de máster, la app oficial automatiza la misión.' },
      { title: 'No destapéis todo', text: 'El máster o la app revela el mapa por zonas: mantened la sorpresa.' },
      { title: 'Botín entre misiones', text: 'El equipo y el oro se conservan entre misiones de una campaña.' },
      { title: 'Héroes distintos', text: 'Cada personaje tiene estadísticas y habilidades propias: lee su carta.' },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────
  {
    id: 'brass-lancashire',
    title: 'Brass: Lancashire',
    description: 'La revolución industrial británica: canales, ferrocarriles, algodón y préstamos.',
    playersMin: 2,
    playersMax: 4,
    durationMin: 150,
    difficulty: 4,
    setup: [
      'Monta el tablero de Lancashire y reparte las cartas de ciudad/industria iniciales.',
      'Cada jugador recibe su dinero inicial y sus fichas de ingresos.',
      'Coloca los mercados de algodón y los marcadores de época (canal y ferrocarril).',
      'Decide el jugador inicial.',
    ],
    turn: [
      '1. Juega una carta y realiza una acción: construir industria, construir red de transporte, desarrollar, vender algodón o pedir un préstamo.',
      '2. Paga carbón/hierro y consume recursos del tablero.',
      '3. Al final de cada época (canal y ferrocarril) se puntúa.',
    ],
    endCondition: 'La partida tiene dos épocas (canal y ferrocarril); al final de la segunda se puntúa todo.',
    scoring: [
      'Puntos por industrias construidas y vendidas, conexiones de red e ingresos.',
      'Los préstamos y las losetas sin usar restan: gestiona bien el dinero.',
    ],
    forgotten: [
      { title: 'Red conectada', text: 'Las nuevas industrias deben estar conectadas a tu red para construir.' },
      { title: 'Cambio de época', text: 'En la época de ferrocarril los canales ya no puntúan igual: planifica el cambio.' },
      { title: 'Préstamos', text: 'Bajan tus ingresos cada ronda: pide solo los imprescindibles.' },
      { title: 'Vender algodón', text: 'Necesitas un puerto conectado a tu red y un mercado libre para vender.' },
    ],
  },
]
