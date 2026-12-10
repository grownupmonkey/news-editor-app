/*
  Topics students can choose after picking a language, and the news sources
  each topic will pull from. Sources are chosen for high-school readers:
  mainstream or youth/learner outlets, no tabloids or adult-only sites.

  `fr` / `es`: the topic name in the target language.
  `src.fr` / `src.es`: sources for that language, best first.
    `learner: true` marks outlets written for young readers or language learners.

  When the story pipeline is built, each source gets an RSS feed or section URL,
  checked at that time, and stories pass a safety filter that skips violent
  crime, graphic content and adult themes before they are rewritten by level.
*/
window.TOPICS = [
  { id: "world", label: "International news", fr: "Le monde", es: "Internacional",
    desc: "What's happening around the planet, explained clearly.",
    src: {
      fr: [{ n: "RFI Journal en français facile", u: "https://francaisfacile.rfi.fr", learner: true }, { n: "France 24", u: "https://www.france24.com/fr/" }, { n: "Le Monde", u: "https://www.lemonde.fr/international/" }],
      es: [{ n: "BBC Mundo", u: "https://www.bbc.com/mundo" }, { n: "DW Español", u: "https://www.dw.com/es/" }, { n: "France 24 Español", u: "https://www.france24.com/es/" }]
    } },
  { id: "national", label: "National news", fr: "France et Francophonie", es: "España y Latinoamérica",
    desc: "Big stories from the countries that speak the language you are learning.",
    src: {
      fr: [{ n: "franceinfo", u: "https://www.francetvinfo.fr" }, { n: "Radio-Canada ICI", u: "https://ici.radio-canada.ca" }, { n: "RTBF", u: "https://www.rtbf.be" }],
      es: [{ n: "RTVE Noticias", u: "https://www.rtve.es/noticias/" }, { n: "El País", u: "https://elpais.com" }, { n: "Infobae", u: "https://www.infobae.com" }]
    } },
  { id: "teen", label: "Teen life & school", fr: "La vie des ados", es: "Vida de adolescentes",
    desc: "School, friendships, jobs, the future: stories about people your age.",
    src: {
      fr: [{ n: "Phosphore", u: "https://www.phosphore.com", learner: true }, { n: "L'Actu", u: "https://www.playbacpresse.fr", learner: true }, { n: "L'Étudiant", u: "https://www.letudiant.fr" }],
      es: [{ n: "El País Educación", u: "https://elpais.com/educacion/" }, { n: "BBC Mundo", u: "https://www.bbc.com/mundo" }, { n: "20minutos", u: "https://www.20minutos.es" }]
    } },
  { id: "sports", label: "Sports", fr: "Le sport", es: "Deportes",
    desc: "Football, basketball, the Olympics, extreme sports and record breakers.",
    src: {
      fr: [{ n: "L'Équipe", u: "https://www.lequipe.fr" }, { n: "franceinfo Sports", u: "https://www.francetvinfo.fr/sports/" }, { n: "Radio-Canada Sports", u: "https://ici.radio-canada.ca/sports" }],
      es: [{ n: "Marca", u: "https://www.marca.com" }, { n: "AS", u: "https://as.com" }, { n: "ESPN Deportes", u: "https://espndeportes.espn.com" }]
    } },
  { id: "environment", label: "Environment & climate", fr: "L'environnement", es: "Medio ambiente",
    desc: "Climate, oceans, clean energy and the people trying to fix things.",
    src: {
      fr: [{ n: "Reporterre", u: "https://reporterre.net" }, { n: "Le Monde Planète", u: "https://www.lemonde.fr/planete/" }, { n: "franceinfo Environnement", u: "https://www.francetvinfo.fr/meteo/climat/" }],
      es: [{ n: "EFEverde", u: "https://efeverde.com" }, { n: "El País Clima", u: "https://elpais.com/clima-y-medio-ambiente/" }, { n: "BBC Mundo", u: "https://www.bbc.com/mundo" }]
    } },
  { id: "science", label: "Science & space", fr: "Sciences et espace", es: "Ciencia y espacio",
    desc: "Rockets, dinosaurs, discoveries and the weird ways the body works.",
    src: {
      fr: [{ n: "Futura Sciences", u: "https://www.futura-sciences.com" }, { n: "Sciences et Avenir", u: "https://www.sciencesetavenir.fr" }, { n: "Radio-Canada Science", u: "https://ici.radio-canada.ca/science" }],
      es: [{ n: "Agencia SINC", u: "https://www.agenciasinc.es" }, { n: "Muy Interesante", u: "https://www.muyinteresante.com" }, { n: "National Geographic España", u: "https://www.nationalgeographic.com.es" }]
    } },
  { id: "tech", label: "Tech & gadgets", fr: "La tech", es: "Tecnología",
    desc: "Phones, AI, robots, apps and the internet.",
    src: {
      fr: [{ n: "Numerama", u: "https://www.numerama.com" }, { n: "franceinfo Internet", u: "https://www.francetvinfo.fr/internet/" }, { n: "Les Numériques", u: "https://www.lesnumeriques.com" }],
      es: [{ n: "Xataka", u: "https://www.xataka.com" }, { n: "Hipertextual", u: "https://hipertextual.com" }, { n: "El País Tecnología", u: "https://elpais.com/tecnologia/" }]
    } },
  { id: "gaming", label: "Video games", fr: "Les jeux vidéo", es: "Videojuegos",
    desc: "New releases, esports and the people who make games.",
    src: {
      fr: [{ n: "Jeuxvideo.com", u: "https://www.jeuxvideo.com" }, { n: "Numerama", u: "https://www.numerama.com" }, { n: "franceinfo", u: "https://www.francetvinfo.fr" }],
      es: [{ n: "Vandal", u: "https://vandal.elespanol.com" }, { n: "3DJuegos", u: "https://www.3djuegos.com" }, { n: "Xataka", u: "https://www.xataka.com" }]
    } },
  { id: "music", label: "Music", fr: "La musique", es: "Música",
    desc: "New albums, tours, festivals and the charts.",
    src: {
      fr: [{ n: "Mouv'", u: "https://www.radiofrance.fr/mouv" }, { n: "France Inter", u: "https://www.radiofrance.fr/franceinter" }, { n: "Radio-Canada Musique", u: "https://ici.radio-canada.ca/musique" }],
      es: [{ n: "LOS40", u: "https://los40.com" }, { n: "Rolling Stone en Español", u: "https://es.rollingstone.com" }, { n: "RTVE Cultura", u: "https://www.rtve.es/cultura/" }]
    } },
  { id: "film", label: "Movies & TV", fr: "Cinéma et séries", es: "Cine y series",
    desc: "Trailers, box office, award shows and the shows everyone's watching.",
    src: {
      fr: [{ n: "AlloCiné", u: "https://www.allocine.fr" }, { n: "franceinfo Culture", u: "https://www.francetvinfo.fr/culture/" }, { n: "Première", u: "https://www.premiere.fr" }],
      es: [{ n: "SensaCine", u: "https://www.sensacine.com" }, { n: "Fotogramas", u: "https://www.fotogramas.es" }, { n: "El País Cultura", u: "https://elpais.com/cultura/" }]
    } },
  { id: "fashion", label: "Fashion & style", fr: "La mode", es: "Moda",
    desc: "Runways, sneakers, street style and sustainable fashion.",
    src: {
      fr: [{ n: "Vogue France", u: "https://www.vogue.fr" }, { n: "FashionNetwork", u: "https://fr.fashionnetwork.com" }, { n: "Le Monde M", u: "https://www.lemonde.fr/m-le-mag/" }],
      es: [{ n: "Vogue España", u: "https://www.vogue.es" }, { n: "Vogue México", u: "https://www.vogue.mx" }, { n: "S Moda (El País)", u: "https://smoda.elpais.com" }]
    } },
  { id: "food", label: "Food", fr: "La cuisine", es: "Comida",
    desc: "Food trends, street food, chefs and what people eat around the world.",
    src: {
      fr: [{ n: "Radio-Canada Mordu", u: "https://ici.radio-canada.ca/mordu" }, { n: "franceinfo", u: "https://www.francetvinfo.fr" }, { n: "Le Parisien", u: "https://www.leparisien.fr" }],
      es: [{ n: "Directo al Paladar", u: "https://www.directoalpaladar.com" }, { n: "El País Gastronomía", u: "https://elpais.com/gastronomia/" }, { n: "BBC Mundo", u: "https://www.bbc.com/mundo" }]
    } },
  { id: "animals", label: "Animals & nature", fr: "Animaux et nature", es: "Animales y naturaleza",
    desc: "Wildlife, pets, rescues and amazing places.",
    src: {
      fr: [{ n: "National Geographic France", u: "https://www.nationalgeographic.fr" }, { n: "30 Millions d'Amis", u: "https://www.30millionsdamis.fr" }, { n: "GEO", u: "https://www.geo.fr" }],
      es: [{ n: "National Geographic en Español", u: "https://www.ngenespanol.com" }, { n: "Muy Interesante", u: "https://www.muyinteresante.com" }, { n: "EFEverde", u: "https://efeverde.com" }]
    } },
  { id: "travel", label: "Travel & cultures", fr: "Voyages et cultures", es: "Viajes y culturas",
    desc: "Festivals, traditions and places where your language is spoken.",
    src: {
      fr: [{ n: "TV5MONDE", u: "https://information.tv5monde.com" }, { n: "GEO", u: "https://www.geo.fr" }, { n: "Radio-Canada ICI", u: "https://ici.radio-canada.ca" }],
      es: [{ n: "National Geographic Viajes", u: "https://viajes.nationalgeographic.com.es" }, { n: "BBC Mundo", u: "https://www.bbc.com/mundo" }, { n: "RTVE Noticias", u: "https://www.rtve.es/noticias/" }]
    } },
  { id: "weird", label: "Weird & wonderful", fr: "L'insolite", es: "Curiosidades",
    desc: "The strange, funny and surprising stories that make you say \"wait, what?\"",
    src: {
      fr: [{ n: "20 Minutes Insolite", u: "https://www.20minutes.fr/insolite/" }, { n: "Ouest-France Insolite", u: "https://www.ouest-france.fr/insolite/" }, { n: "franceinfo", u: "https://www.francetvinfo.fr" }],
      es: [{ n: "20minutos", u: "https://www.20minutos.es" }, { n: "BBC Mundo", u: "https://www.bbc.com/mundo" }, { n: "Muy Interesante", u: "https://www.muyinteresante.com" }]
    } }
];
