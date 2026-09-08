const gamesData = [
  //  SAGA PRINCIPAL (PLATAFORMAS 2D Y 3D) 
  {
    id: "smb1",
    title: "Super Mario Bros.",
    year: 1985,
    platform: "NES",
    type: "2D",
    category: "Plataformas",
    description: "El título revolucionario que salvó la industria de los videojuegos y definió el género de plataformas."
  },
  {
    id: "smb2",
    title: "Super Mario Bros. 2",
    year: 1988,
    platform: "NES",
    type: "2D",
    category: "Plataformas",
    description: "Conocido por su jugabilidad única donde lanzas hortalizas y enemigos, y puedes elegir entre 4 personajes."
  },
  {
    id: "smb3",
    title: "Super Mario Bros. 3",
    year: 1990,
    platform: "NES",
    type: "2D",
    category: "Plataformas",
    description: "Introdujo el mapa de mundos, la Super Hoja (Mario Tanooki) y los barcos voladores de los Koapalings."
  },
  {
    id: "smw",
    title: "Super Mario World",
    year: 1990,
    platform: "SNES",
    type: "2D",
    category: "Plataformas",
    description: "Introdujo a Yoshi, mapa mundial con múltiples salidas secretas y gráficos icónicos de 16 bits."
  },
  {
    id: "mario64",
    title: "Super Mario 64",
    year: 1996,
    platform: "Nintendo 64",
    type: "3D",
    category: "Plataformas",
    description: "Sentó las bases del movimiento en 3D y el control de cámara libre en la historia de los videojuegos."
  },
  {
    id: "sunshine",
    title: "Super Mario Sunshine",
    year: 2002,
    platform: "GameCube",
    type: "3D",
    category: "Plataformas",
    description: "Ambientado en Isla Delfino, introdujo la mochila de agua A.C.U.A.C. (F.L.U.D.D.) para físicas de limpieza y propulsión."
  },
  {
    id: "nsmb",
    title: "New Super Mario Bros.",
    year: 2006,
    platform: "Nintendo DS",
    type: "2D",
    category: "Plataformas",
    description: "Revivió las plataformas en 2D con modelos 3D, introduciendo el Mega Champiñón y el Champiñón Diminuto."
  },
  {
    id: "galaxy",
    title: "Super Mario Galaxy",
    year: 2007,
    platform: "Wii",
    type: "3D",
    category: "Plataformas",
    description: "Reinventó el diseño de niveles jugando con la gravedad en planetoides y banda sonora orquestada."
  },
  {
    id: "galaxy2",
    title: "Super Mario Galaxy 2",
    year: 2010,
    platform: "Wii",
    type: "3D",
    category: "Plataformas",
    description: "Expandió las mecánicas del original añadiendo a Yoshi, transformaciones como Mario Roca y retos más exigentes."
  },
  {
    id: "sm3dworld",
    title: "Super Mario 3D World",
    year: 2013,
    platform: "Wii U / Switch",
    type: "3D",
    category: "Plataformas",
    description: "Combina la perspectiva isométrica con multijugador cooperativo para 4 personas y el debut de Mario Felino."
  },
  {
    id: "odyssey",
    title: "Super Mario Odyssey",
    year: 2017,
    platform: "Nintendo Switch",
    type: "3D",
    category: "Plataformas",
    description: "Aventura tipo sandbox donde Cappy permite capturar e interactuar con enemigos y objetos del entorno."
  },
  {
    id: "wonder",
    title: "Super Mario Bros. Wonder",
    year: 2023,
    platform: "Nintendo Switch",
    type: "2D",
    category: "Plataformas",
    description: "El regreso al formato 2D con las Flores Maravilla que alteran la realidad de los escenarios y transformaciones inéditas."
  },

  // RPGs 
  {
    id: "smrpg",
    title: "Super Mario RPG: Legend of the Seven Stars",
    year: 1996,
    platform: "SNES / Switch",
    type: "3D",
    category: "RPG",
    description: "Desarrollado en colaboración con Square, introdujo mecánicas de combate por turnos con acción en tiempo real y a Geno/Mallow."
  },
  {
    id: "papermario",
    title: "Paper Mario",
    year: 2000,
    platform: "Nintendo 64",
    type: "2D",
    category: "RPG",
    description: "Inició la emblemática saga con estilo visual de papel, acompañantes únicos y sistema de medallas."
  },
  {
    id: "ttyd",
    title: "Paper Mario: The Thousand-Year Door",
    year: 2004,
    platform: "GameCube / Switch",
    type: "3D",
    category: "RPG",
    description: "Considerado la cumbre de los RPG de Mario por su combate en un escenario con público y su historia profunda."
  },
  {
    id: "ml_ss",
    title: "Mario & Luigi: Superstar Saga",
    year: 2003,
    platform: "Game Boy Advance",
    type: "2D",
    category: "RPG",
    description: "Primer título de la subsaga donde controlas a ambos hermanos simultáneamente en el Reino Judio."
  },
  {
    id: "ml_bis",
    title: "Mario & Luigi: Bowser's Inside Story",
    year: 2009,
    platform: "Nintendo DS",
    type: "2D",
    category: "RPG",
    description: "Aclamada aventura donde los hermanos exploran el interior del cuerpo de Bowser mientras controlas a Bowser en el supramundo."
  },

  // SPIN-OFFS (CARRERAS, FIESTA Y DEPORTES) 
  {
    id: "smk",
    title: "Super Mario Kart",
    year: 1992,
    platform: "SNES",
    type: "2D",
    category: "Carreras",
    image: "https://via.placeholder.com/300x200/E52521/FFFFFF?text=Super+Mario+Kart",
    description: "Pionero del género de carreras de karting con objetos e ítems competitivos usando el procesamiento Mode 7."
  },
  {
    id: "mk8d",
    title: "Mario Kart 8 Deluxe",
    year: 2017,
    platform: "Nintendo Switch",
    type: "3D",
    category: "Carreras",
    image: "https://via.placeholder.com/300x200/00A3E0/FFFFFF?text=Mario+Kart+8+Deluxe",
    description: "El juego de carreras más vendido de la historia con pistas antigravedad, decenas de personajes y modo batalla completo."
  },
  {
    id: "marioparty1",
    title: "Mario Party",
    year: 1998,
    platform: "Nintendo 64",
    type: "3D",
    category: "Party",
    description: "El juego de tablero definitivo que combinó dados, minijuegos intensos y rivalidades entre amigos."
  },
  {
    id: "mstriker",
    title: "Super Mario Strikers",
    year: 2005,
    platform: "GameCube",
    type: "3D",
    category: "Deportes",
    description: "Fútbol arcade agresivo, sin reglas estrictas, con supertiros y una estética con muchísima actitud."
  },
  {
    id: "mriotennis",
    title: "Mario Tennis",
    year: 2000,
    platform: "Nintendo 64",
    type: "3D",
    category: "Deportes",
    description: "Estableció las bases del tenis estilo arcade dentro de la franquicia y marcó la primera aparición de Waluigi."
  },

  // JUEGOS EXTRA / SUB-SAGAS 
  {
    id: "luigimansion",
    title: "Luigi's Mansion",
    year: 2001,
    platform: "GameCube",
    type: "3D",
    category: "Aventura",
    description: "Luigi asume el rol principal armando con la succionadora Poltergust 3000 para rescatar a Mario de una mansión embrujada."
  },
  {
    id: "smm2",
    title: "Super Mario Maker 2",
    year: 2019,
    platform: "Nintendo Switch",
    type: "2D",
    category: "Editor",
    description: "Herramienta creativa que permite diseñar, publicar y jugar niveles creados por la comunidad en múltiples estilos visuales."
  },
  {
    id: "drmario",
    title: "Dr. Mario",
    year: 1990,
    platform: "NES / Game Boy",
    type: "2D",
    category: "Puzle",
    description: "Juego de puzles donde se eliminan virus emparejando cápsulas de colores del mismo tipo."
  },
  {
    id: "captaintoad",
    title: "Captain Toad: Treasure Tracker",
    year: 2014,
    platform: "Wii U / Switch",
    type: "3D",
    category: "Puzle",
    description: "Juego de puzles y dioramas 3D donde el Capitán Toad explora escenarios giratorios sin la capacidad de saltar."
  }
];