/*
  Topics students can choose after picking a language, and the news sources
  each topic will pull from. Sources are chosen for high-school readers:
  mainstream or youth/learner outlets, no tabloids or adult-only sites.

  `fr` / `es`: the topic name in the target language.
  `src.fr` / `src.es`: sources for that language, best first.
    
  The weekly task reads these outlets through the RSS feeds in pipeline/feeds.json,
  and skips stories about violent crime, graphic content or adult themes.
*/
window.TOPICS = [
  { id: "world", label: "International news", fr: "Le monde", es: "Internacional",
    desc: "What's happening around the planet, explained clearly.",
    src: {
      fr: [{ n: "RFI", u: "https://www.rfi.fr" }, { n: "France 24", u: "https://www.france24.com" }, { n: "franceinfo", u: "https://www.francetvinfo.fr" }],
      es: [{ n: "BBC Mundo", u: "https://www.bbc.com/mundo" }, { n: "DW Español", u: "https://www.dw.com/es/" }, { n: "France 24 Español", u: "https://www.france24.com" }]
    } },
  { id: "national", label: "National news", fr: "France et Francophonie", es: "España y Latinoamérica",
    desc: "Big stories from the countries that speak the language you are learning.",
    src: {
      fr: [{ n: "franceinfo", u: "https://www.francetvinfo.fr" }, { n: "Radio-Canada ICI", u: "https://ici.radio-canada.ca" }, { n: "TV5MONDE", u: "https://information.tv5monde.com" }],
      es: [{ n: "RTVE Noticias", u: "https://www.rtve.es" }, { n: "El País", u: "https://elpais.com" }, { n: "El País América", u: "https://elpais.com" }]
    } },
  { id: "teen", label: "Teen life & school", fr: "La vie des ados", es: "Vida de adolescentes",
    desc: "School, friendships, jobs, the future: stories about people your age.",
    src: {
      fr: [{ n: "Phosphore", u: "https://www.phosphore.com" }, { n: "L'Étudiant", u: "https://www.letudiant.fr" }, { n: "franceinfo Éducation", u: "https://www.francetvinfo.fr" }],
      es: [{ n: "El País Educación", u: "https://elpais.com" }, { n: "20minutos", u: "https://www.20minutos.es" }, { n: "BBC Mundo", u: "https://www.bbc.com/mundo" }]
    } },
  { id: "sports", label: "Sports", fr: "Le sport", es: "Deportes",
    desc: "Football, basketball, the Olympics, extreme sports and record breakers.",
    src: {
      fr: [{ n: "franceinfo Sports", u: "https://www.francetvinfo.fr" }, { n: "20 Minutes Sport", u: "https://www.20minutes.fr" }],
      es: [{ n: "Marca", u: "https://www.marca.com" }, { n: "El País Deportes", u: "https://elpais.com" }, { n: "20minutos Deportes", u: "https://www.20minutos.es" }]
    } },
  { id: "environment", label: "Environment & climate", fr: "L'environnement", es: "Medio ambiente",
    desc: "Climate, oceans, clean energy and the people trying to fix things.",
    src: {
      fr: [{ n: "Reporterre", u: "https://reporterre.net" }, { n: "20 Minutes Planète", u: "https://www.20minutes.fr" }],
      es: [{ n: "EFEverde", u: "https://efeverde.com" }, { n: "El País Clima", u: "https://elpais.com" }, { n: "20minutos Medio ambiente", u: "https://www.20minutos.es" }]
    } },
  { id: "science", label: "Science & space", fr: "Sciences et espace", es: "Ciencia y espacio",
    desc: "Rockets, dinosaurs, discoveries and the weird ways the body works.",
    src: {
      fr: [{ n: "Futura Sciences", u: "https://www.futura-sciences.com" }, { n: "Sciences et Avenir", u: "https://www.sciencesetavenir.fr" }, { n: "franceinfo Sciences", u: "https://www.francetvinfo.fr" }],
      es: [{ n: "Muy Interesante", u: "https://www.muyinteresante.com" }, { n: "El País Ciencia", u: "https://elpais.com" }, { n: "20minutos Ciencia", u: "https://www.20minutos.es" }]
    } },
  { id: "tech", label: "Tech & gadgets", fr: "La tech", es: "Tecnología",
    desc: "Phones, AI, robots, apps and the internet.",
    src: {
      fr: [{ n: "Numerama", u: "https://www.numerama.com" }, { n: "franceinfo Internet", u: "https://www.francetvinfo.fr" }, { n: "20 Minutes High-tech", u: "https://www.20minutes.fr" }],
      es: [{ n: "Xataka", u: "https://www.xataka.com" }, { n: "Hipertextual", u: "https://www.hipertextual.com" }, { n: "El País Tecnología", u: "https://elpais.com" }]
    } },
  { id: "gaming", label: "Video games", fr: "Les jeux vidéo", es: "Videojuegos",
    desc: "New releases, esports and the people who make games.",
    src: {
      fr: [{ n: "Jeuxvideo.com", u: "https://www.jeuxvideo.com" }, { n: "Numerama", u: "https://www.numerama.com" }],
      es: [{ n: "3DJuegos", u: "https://www.3djuegos.com" }, { n: "20minutos Videojuegos", u: "https://www.20minutos.es" }]
    } },
  { id: "music", label: "Music", fr: "La musique", es: "Música",
    desc: "New albums, tours, festivals and the charts.",
    src: {
      fr: [{ n: "franceinfo Musique", u: "https://www.francetvinfo.fr" }, { n: "20 Minutes Culture", u: "https://www.20minutes.fr" }],
      es: [{ n: "20minutos Música", u: "https://www.20minutos.es" }, { n: "El País Cultura", u: "https://elpais.com" }]
    } },
  { id: "film", label: "Movies & TV", fr: "Cinéma et séries", es: "Cine y series",
    desc: "Trailers, box office, award shows and the shows everyone's watching.",
    src: {
      fr: [{ n: "AlloCiné", u: "https://www.allocine.fr" }, { n: "franceinfo Cinéma", u: "https://www.francetvinfo.fr" }],
      es: [{ n: "SensaCine", u: "https://www.sensacine.com" }, { n: "Fotogramas", u: "https://www.fotogramas.es" }, { n: "20minutos Cine", u: "https://www.20minutos.es" }]
    } },
  { id: "fashion", label: "Fashion & style", fr: "La mode", es: "Moda",
    desc: "Runways, sneakers, street style and sustainable fashion.",
    src: {
      fr: [{ n: "Vogue France", u: "https://www.vogue.fr" }, { n: "franceinfo Mode", u: "https://www.francetvinfo.fr" }],
      es: [{ n: "Vogue España", u: "https://www.vogue.es" }]
    } },
  { id: "food", label: "Food", fr: "La cuisine", es: "Comida",
    desc: "Food trends, street food, chefs and what people eat around the world.",
    src: {
      fr: [{ n: "franceinfo Culture", u: "https://www.francetvinfo.fr" }, { n: "20 Minutes", u: "https://www.20minutes.fr" }],
      es: [{ n: "Directo al Paladar", u: "https://www.directoalpaladar.com" }, { n: "El País Gastronomía", u: "https://elpais.com" }, { n: "20minutos Gastronomía", u: "https://www.20minutos.es" }]
    } },
  { id: "animals", label: "Animals & nature", fr: "Animaux et nature", es: "Animales y naturaleza",
    desc: "Wildlife, pets, rescues and amazing places.",
    src: {
      fr: [{ n: "Futura Sciences", u: "https://www.futura-sciences.com" }, { n: "Sciences et Avenir", u: "https://www.sciencesetavenir.fr" }, { n: "20 Minutes Planète", u: "https://www.20minutes.fr" }],
      es: [{ n: "Muy Interesante", u: "https://www.muyinteresante.com" }, { n: "EFEverde", u: "https://efeverde.com" }, { n: "20minutos Ciencia", u: "https://www.20minutos.es" }]
    } },
  { id: "travel", label: "Travel & cultures", fr: "Voyages et cultures", es: "Viajes y culturas",
    desc: "Festivals, traditions and places where your language is spoken.",
    src: {
      fr: [{ n: "TV5MONDE", u: "https://information.tv5monde.com" }, { n: "RFI", u: "https://www.rfi.fr" }],
      es: [{ n: "20minutos Viajes", u: "https://www.20minutos.es" }, { n: "BBC Mundo", u: "https://www.bbc.com/mundo" }]
    } },
  { id: "weird", label: "Weird & wonderful", fr: "L'insolite", es: "Curiosidades",
    desc: "The strange, funny and surprising stories that make you say \"wait, what?\"",
    src: {
      fr: [{ n: "20 Minutes Insolite", u: "https://www.20minutes.fr" }, { n: "franceinfo", u: "https://www.francetvinfo.fr" }],
      es: [{ n: "20minutos", u: "https://www.20minutos.es" }, { n: "BBC Mundo", u: "https://www.bbc.com/mundo" }, { n: "Muy Interesante", u: "https://www.muyinteresante.com" }]
    } }
];
