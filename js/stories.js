/*
  Sample stories for the prototype. Each story is a list of sentences.
  A sentence with `err` is a planted error: `err` is what students read,
  `t` is the true sentence from the original article.
  `keys` is a list of groups; a correction must contain one word from each group.
  `bad` lists the false details that should disappear from the correction.
  In the full app these will be generated from real articles.
*/
window.STORIES = [
  {
    id: "fr-handball", lang: "fr", tags: ["sports"], level: "mid", lexile: 820,
    kicker: "Sports", pic: "ball",
    title: "Les handballeuses du lycée Jean-Moulin gagnent le tournoi régional",
    blurb: "Une équipe de lycéennes remporte la finale devant 600 spectateurs.",
    source: "Le Journal de Montclair",
    s: [
      { t: "Samedi dernier, l'équipe féminine de handball du lycée Jean-Moulin a remporté le tournoi régional à Montclair." },
      { err: "Les joueuses ont perdu contre l'équipe de Belleville 24 à 19 en finale.",
        t: "Les joueuses ont battu l'équipe de Belleville 24 à 19 en finale.",
        keys: [["battu", "gagne", "remporte", "vaincu"]], bad: ["perdu"] },
      { t: "Plus de 600 spectateurs étaient présents dans le gymnase municipal.", p: 1 },
      { err: "La capitaine, Inès Moreau, a marqué trois buts pendant le match.",
        t: "La capitaine, Inès Moreau, a marqué huit buts pendant le match.",
        keys: [["huit", "8"]], bad: ["trois", "3"] },
      { t: "« Nous nous entraînons trois fois par semaine depuis septembre », explique-t-elle." },
      { err: "L'équipe participera au championnat national à Marseille en avril.",
        t: "L'équipe participera au championnat national à Bordeaux en avril.",
        keys: [["bordeaux"]], bad: ["marseille"], p: 1 },
      { t: "Le lycée organise une fête pour les joueuses vendredi soir." }
    ]
  },
  {
    id: "fr-abeilles", lang: "fr", tags: ["science", "environment"], level: "high", lexile: 1040,
    kicker: "Sciences et environnement", pic: "bees",
    title: "Des ruches sur le toit de la mairie de Montclair",
    blurb: "La ville installe des abeilles en plein centre pour protéger les pollinisateurs.",
    source: "Le Journal de Montclair",
    s: [
      { t: "Depuis le printemps, quatre ruches sont installées sur le toit de la mairie de Montclair." },
      { err: "Elles abritent environ 20 000 abeilles, selon l'apiculteur municipal.",
        t: "Elles abritent environ 200 000 abeilles, selon l'apiculteur municipal.",
        keys: [["200 000", "200000", "deux cent mille", "200.000"]], bad: ["20 000", "20000"] },
      { t: "Le projet vise à protéger les pollinisateurs, dont le nombre diminue en Europe.", p: 1 },
      { err: "La première récolte a produit 45 kilos de miel, qui seront vendus au marché de Noël.",
        t: "La première récolte a produit 45 kilos de miel, qui seront offerts aux écoles de la ville.",
        keys: [["offert", "donne", "distribue"], ["ecole"]], bad: ["vendu", "marche de noel"] },
      { t: "Les abeilles butinent dans un rayon de trois kilomètres autour de la mairie." },
      { err: "Selon les scientifiques, les pesticides ne posent aucun problème pour les abeilles.",
        t: "Selon les scientifiques, les pesticides sont l'une des principales menaces pour les abeilles.",
        keys: [["menace", "danger", "dangereu", "probleme majeur"]], bad: ["aucun probleme"], p: 1 },
      { t: "La ville espère installer six nouvelles ruches l'année prochaine." }
    ]
  },
  {
    id: "fr-festival", lang: "fr", tags: ["music"], level: "low", lexile: 640,
    kicker: "Musique et culture", pic: "music",
    title: "Un grand festival de musique gratuit au parc",
    blurb: "Douze groupes, deux scènes et une foule immense ce week-end.",
    source: "Le Journal de Montclair",
    s: [
      { t: "Le festival Musique au Parc a eu lieu le week-end dernier à Montclair." },
      { err: "Le festival coûte 30 euros par personne.",
        t: "Le festival est gratuit pour tout le monde.",
        keys: [["gratuit", "gratuite"]], bad: ["30", "euros", "coute"] },
      { t: "Douze groupes ont joué sur deux scènes.", p: 1 },
      { err: "Environ 1 200 personnes sont venues.",
        t: "Environ 12 000 personnes sont venues.",
        keys: [["12 000", "12000", "douze mille", "12.000"]], bad: ["1 200", "1200"] },
      { t: "Il y avait du rock, du jazz, du rap et de la musique africaine." },
      { err: "Le concert le plus populaire était le groupe de jazz Les Hiboux.",
        t: "Le concert le plus populaire était le groupe de rap Les Hiboux.",
        keys: [["rap"]], bad: ["jazz"], p: 1 },
      { t: "Les organisateurs veulent recommencer l'année prochaine." }
    ]
  },
  {
    id: "es-futbol", lang: "es", tags: ["sports"], level: "mid", lexile: 810,
    kicker: "Deportes", pic: "ball",
    title: "El equipo juvenil de Valdeluna gana la copa regional",
    blurb: "Una final emocionante ante 2 000 aficionados en el estadio municipal.",
    source: "Diario de Valdeluna",
    s: [
      { t: "El domingo pasado, el equipo juvenil de fútbol de Valdeluna ganó la copa regional." },
      { err: "En la final, vencieron al equipo de San Telmo por 1 a 0.",
        t: "En la final, vencieron al equipo de San Telmo por 3 a 1.",
        keys: [["3 a 1", "tres a uno", "3-1"]], bad: ["1 a 0", "1-0"] },
      { t: "El partido se jugó en el estadio municipal delante de 2 000 aficionados.", p: 1 },
      { err: "El delantero Mateo Ruiz marcó dos goles en la primera parte.",
        t: "El delantero Mateo Ruiz marcó dos goles en la segunda parte.",
        keys: [["segunda", "segundo tiempo"]], bad: ["primera"] },
      { t: "«Trabajamos muchísimo durante toda la temporada», dijo el entrenador, Andrés Gil." },
      { err: "El equipo no jugará más partidos este año.",
        t: "En mayo, el equipo jugará el campeonato nacional en Sevilla.",
        keys: [["sevilla", "nacional"]], bad: ["no jugara"], p: 1 },
      { t: "El ayuntamiento organizará una fiesta para celebrar la victoria." }
    ]
  },
  {
    id: "es-robot", lang: "es", tags: ["science", "environment"], level: "high", lexile: 1020,
    kicker: "Ciencia y tecnología", pic: "robot",
    title: "Estudiantes construyen un robot que limpia la playa",
    blurb: "Un proyecto escolar recoge plástico de la arena con energía del sol.",
    source: "Diario de Valdeluna",
    s: [
      { t: "Un grupo de estudiantes del instituto Costa Azul ha diseñado un robot capaz de recoger basura en la arena." },
      { err: "El robot funciona con gasolina y puede trabajar durante seis horas seguidas.",
        t: "El robot funciona con energía solar y puede trabajar durante seis horas seguidas.",
        keys: [["solar", "del sol"]], bad: ["gasolina"] },
      { t: "En su primera prueba, recogió más de 15 kilos de plástico en una mañana.", p: 1 },
      { err: "Los estudiantes tardaron solo una semana en construirlo.",
        t: "Los estudiantes tardaron ocho meses en construirlo.",
        keys: [["ocho meses", "8 meses"]], bad: ["semana"] },
      { t: "El proyecto ganó el primer premio en una feria de ciencias nacional." },
      { err: "Una empresa privada fabricará el robot y lo venderá a otras ciudades.",
        t: "Los estudiantes compartirán los planos gratis en internet para que otras escuelas puedan copiarlo.",
        keys: [["compart", "publica"], ["gratis", "gratuit", "planos"]], bad: ["empresa", "vendera"], p: 1 },
      { t: "El ayuntamiento quiere probar el robot en otras playas este verano." }
    ]
  },
  {
    id: "es-mercado", lang: "es", tags: ["food", "music"], level: "low", lexile: 660,
    kicker: "Comida y cultura", pic: "market",
    title: "Un mercado de comida nuevo abre en el centro",
    blurb: "Platos de cinco países y muchas familias del barrio detrás de los puestos.",
    source: "Diario de Valdeluna",
    s: [
      { t: "El sábado abrió un nuevo mercado de comida en el centro de Valdeluna." },
      { err: "El mercado tiene diez puestos.",
        t: "El mercado tiene cuarenta puestos.",
        keys: [["cuarenta", "40"]], bad: ["diez", "10"] },
      { t: "Hay comida de México, Perú, Venezuela, Marruecos y Corea.", p: 1 },
      { err: "El mercado abre solo los lunes.",
        t: "El mercado abre todos los días de 10 a 22 horas.",
        keys: [["todos los dias", "cada dia"]], bad: ["solo los lunes"] },
      { t: "Muchos vendedores son familias del barrio." },
      { err: "El plato más popular del primer día fue la pizza.",
        t: "El plato más popular del primer día fueron las arepas venezolanas.",
        keys: [["arepa"]], bad: ["pizza"], p: 1 },
      { t: "La alcaldesa dijo que el mercado ayuda a los pequeños negocios." }
    ]
  }
];
