import { BibleCharacter } from '@/types/game';

export const bibleCharacters: BibleCharacter[] = [
  {
    id: 'moises',
    difficulty: 'easy',
    testament: 'old',
    name: { es: 'Moisés', en: 'Moses' },
    clues: {
      es: [
        'Dios me llamó desde una zarza que ardía.',
        'Guié al pueblo de Israel fuera de Egipto.',
        'Recibí los Diez Mandamientos en el monte Sinaí.',
      ],
      en: [
        'God called me from a burning bush.',
        'I led the people of Israel out of Egypt.',
        'I received the Ten Commandments on Mount Sinai.',
      ],
    },
    options: {
      es: ['Moisés', 'Noé', 'Daniel', 'David'],
      en: ['Moses', 'Noah', 'Daniel', 'David'],
    },
    reference: 'Éxodo 3',
  },
  {
    id: 'noe',
    difficulty: 'easy',
    testament: 'old',
    name: { es: 'Noé', en: 'Noah' },
    clues: {
      es: [
        'Dios me pidió construir algo muy grande.',
        'Mi familia entró conmigo para estar a salvo.',
        'Después del diluvio vi la señal del arco iris.',
      ],
      en: [
        'God asked me to build something very large.',
        'My family entered with me to be safe.',
        'After the flood I saw the sign of the rainbow.',
      ],
    },
    options: {
      es: ['Noé', 'Abraham', 'Jonás', 'Elías'],
      en: ['Noah', 'Abraham', 'Jonah', 'Elijah'],
    },
    reference: 'Génesis 6-9',
  },
  {
    id: 'david',
    difficulty: 'easy',
    testament: 'old',
    name: { es: 'David', en: 'David' },
    clues: {
      es: [
        'Fui pastor cuando era joven.',
        'Toqué música para el rey Saúl.',
        'Dios me ayudó a vencer a Goliat.',
      ],
      en: [
        'I was a shepherd when I was young.',
        'I played music for King Saul.',
        'God helped me defeat Goliath.',
      ],
    },
    options: {
      es: ['David', 'Salomón', 'Noé', 'Daniel'],
      en: ['David', 'Solomon', 'Noah', 'Daniel'],
    },
    reference: '1 Samuel 17',
  },
  {
    id: 'daniel',
    difficulty: 'easy',
    testament: 'old',
    name: { es: 'Daniel', en: 'Daniel' },
    clues: {
      es: [
        'Oré a Dios aunque una ley lo prohibía.',
        'Fui echado en un foso.',
        'Dios cerró la boca de los leones.',
      ],
      en: [
        'I prayed to God even when a law forbade it.',
        'I was thrown into a den.',
        'God shut the mouths of the lions.',
      ],
    },
    options: {
      es: ['Daniel', 'José', 'Josué', 'Gedeón'],
      en: ['Daniel', 'Joseph', 'Joshua', 'Gideon'],
    },
    reference: 'Daniel 6',
  },
  {
    id: 'maria',
    difficulty: 'easy',
    testament: 'new',
    name: { es: 'María', en: 'Mary' },
    clues: {
      es: [
        'Un ángel me dio un mensaje de Dios.',
        'Dije que se hiciera conmigo según la palabra del Señor.',
        'Soy la madre de Jesús.',
      ],
      en: [
        'An angel gave me a message from God.',
        'I said, let it happen to me according to the Lord\'s word.',
        'I am the mother of Jesus.',
      ],
    },
    options: {
      es: ['María', 'Ester', 'Rut', 'Débora'],
      en: ['Mary', 'Esther', 'Ruth', 'Deborah'],
    },
    reference: 'Lucas 1',
  },
  {
    id: 'pedro',
    difficulty: 'easy',
    testament: 'new',
    name: { es: 'Pedro', en: 'Peter' },
    clues: {
      es: [
        'Fui pescador antes de seguir a Jesús.',
        'Caminé sobre el agua por un momento.',
        'Jesús me llamó roca.',
      ],
      en: [
        'I was a fisherman before following Jesus.',
        'I walked on water for a moment.',
        'Jesus called me a rock.',
      ],
    },
    options: {
      es: ['Pedro', 'Pablo', 'Juan el Bautista', 'Timoteo'],
      en: ['Peter', 'Paul', 'John the Baptist', 'Timothy'],
    },
    reference: 'Mateo 14; Mateo 16',
  },
  {
    id: 'pablo',
    difficulty: 'easy',
    testament: 'new',
    name: { es: 'Pablo', en: 'Paul' },
    clues: {
      es: [
        'Antes perseguí a los cristianos.',
        'Jesús se me apareció en el camino a Damasco.',
        'Escribí muchas cartas a las iglesias.',
      ],
      en: [
        'I once persecuted Christians.',
        'Jesus appeared to me on the road to Damascus.',
        'I wrote many letters to the churches.',
      ],
    },
    options: {
      es: ['Pablo', 'Pedro', 'Timoteo', 'Juan el Bautista'],
      en: ['Paul', 'Peter', 'Timothy', 'John the Baptist'],
    },
    reference: 'Hechos 9',
  },
  {
    id: 'ester',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'Ester', en: 'Esther' },
    clues: {
      es: [
        'Viví en Persia y llegué a ser reina.',
        'Mi primo Mardoqueo me animó a actuar con valor.',
        'Dios usó mi vida para proteger a mi pueblo.',
      ],
      en: [
        'I lived in Persia and became queen.',
        'My cousin Mordecai encouraged me to act with courage.',
        'God used my life to protect my people.',
      ],
    },
    options: {
      es: ['Ester', 'Débora', 'Rut', 'María'],
      en: ['Esther', 'Deborah', 'Ruth', 'Mary'],
    },
    reference: 'Ester 4',
  },
  {
    id: 'rut',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'Rut', en: 'Ruth' },
    clues: {
      es: [
        'Decidí quedarme con mi suegra Noemí.',
        'Dije: tu pueblo será mi pueblo y tu Dios mi Dios.',
        'Soy parte de la familia del rey David.',
      ],
      en: [
        'I chose to stay with my mother-in-law Naomi.',
        'I said: your people will be my people and your God my God.',
        'I am part of King David\'s family line.',
      ],
    },
    options: {
      es: ['Rut', 'Ester', 'María', 'Débora'],
      en: ['Ruth', 'Esther', 'Mary', 'Deborah'],
    },
    reference: 'Rut 1',
  },
  {
    id: 'jose',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'José', en: 'Joseph' },
    clues: {
      es: [
        'Mi padre me dio una túnica especial.',
        'Fui vendido por mis hermanos.',
        'Dios me llevó a Egipto para salvar muchas vidas.',
      ],
      en: [
        'My father gave me a special robe.',
        'I was sold by my brothers.',
        'God brought me to Egypt to save many lives.',
      ],
    },
    options: {
      es: ['José', 'Abraham', 'Noé', 'Josué'],
      en: ['Joseph', 'Abraham', 'Noah', 'Joshua'],
    },
    reference: 'Génesis 37; Génesis 50',
  },
  {
    id: 'jonas',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'Jonás', en: 'Jonah' },
    clues: {
      es: [
        'Dios me envió a predicar a Nínive.',
        'Traté de huir en un barco.',
        'Oré dentro de un gran pez.',
      ],
      en: [
        'God sent me to preach to Nineveh.',
        'I tried to flee on a ship.',
        'I prayed inside a great fish.',
      ],
    },
    options: {
      es: ['Jonás', 'Elías', 'Daniel', 'Moisés'],
      en: ['Jonah', 'Elijah', 'Daniel', 'Moses'],
    },
    reference: 'Jonás 1-2',
  },
  {
    id: 'elias',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'Elías', en: 'Elijah' },
    clues: {
      es: [
        'Fui profeta en tiempos difíciles.',
        'Dios respondió con fuego en el monte Carmelo.',
        'Fui llevado en un torbellino.',
      ],
      en: [
        'I was a prophet in difficult times.',
        'God answered with fire on Mount Carmel.',
        'I was taken up in a whirlwind.',
      ],
    },
    options: {
      es: ['Elías', 'Daniel', 'Jonás', 'Gedeón'],
      en: ['Elijah', 'Daniel', 'Jonah', 'Gideon'],
    },
    reference: '1 Reyes 18; 2 Reyes 2',
  },
  {
    id: 'salomon',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'Salomón', en: 'Solomon' },
    clues: {
      es: [
        'Fui hijo del rey David.',
        'Pedí sabiduría a Dios.',
        'Construí el templo en Jerusalén.',
      ],
      en: [
        'I was King David\'s son.',
        'I asked God for wisdom.',
        'I built the temple in Jerusalem.',
      ],
    },
    options: {
      es: ['Salomón', 'David', 'Josué', 'Abraham'],
      en: ['Solomon', 'David', 'Joshua', 'Abraham'],
    },
    reference: '1 Reyes 3; 1 Reyes 6',
  },
  {
    id: 'josue',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'Josué', en: 'Joshua' },
    clues: {
      es: [
        'Serví junto a Moisés.',
        'Animé al pueblo a ser fuerte y valiente.',
        'Dios derribó los muros de Jericó.',
      ],
      en: [
        'I served alongside Moses.',
        'I encouraged the people to be strong and courageous.',
        'God brought down the walls of Jericho.',
      ],
    },
    options: {
      es: ['Josué', 'Gedeón', 'Moisés', 'Daniel'],
      en: ['Joshua', 'Gideon', 'Moses', 'Daniel'],
    },
    reference: 'Josué 1; Josué 6',
  },
  {
    id: 'juan-bautista',
    difficulty: 'medium',
    testament: 'new',
    name: { es: 'Juan el Bautista', en: 'John the Baptist' },
    clues: {
      es: [
        'Preparé el camino para el Señor.',
        'Prediqué arrepentimiento en el desierto.',
        'Bauticé a Jesús en el río Jordán.',
      ],
      en: [
        'I prepared the way for the Lord.',
        'I preached repentance in the wilderness.',
        'I baptized Jesus in the Jordan River.',
      ],
    },
    options: {
      es: ['Juan el Bautista', 'Pedro', 'Pablo', 'Timoteo'],
      en: ['John the Baptist', 'Peter', 'Paul', 'Timothy'],
    },
    reference: 'Mateo 3',
  },
  {
    id: 'maria-magdalena',
    difficulty: 'medium',
    testament: 'new',
    name: { es: 'María Magdalena', en: 'Mary Magdalene' },
    clues: {
      es: [
        'Seguí a Jesús y le serví con gratitud.',
        'Estuve cerca de la cruz.',
        'Vi al Señor resucitado y anuncié la noticia.',
      ],
      en: [
        'I followed Jesus and served Him with gratitude.',
        'I was near the cross.',
        'I saw the risen Lord and shared the news.',
      ],
    },
    options: {
      es: ['María Magdalena', 'María', 'Ester', 'Rut'],
      en: ['Mary Magdalene', 'Mary', 'Esther', 'Ruth'],
    },
    reference: 'Juan 20',
  },
  {
    id: 'abraham',
    difficulty: 'hard',
    testament: 'old',
    name: { es: 'Abraham', en: 'Abraham' },
    clues: {
      es: [
        'Dios me llamó a salir de mi tierra.',
        'Creí la promesa de Dios aunque parecía imposible.',
        'Soy conocido como padre de muchas naciones.',
      ],
      en: [
        'God called me to leave my land.',
        'I believed God\'s promise even when it seemed impossible.',
        'I am known as the father of many nations.',
      ],
    },
    options: {
      es: ['Abraham', 'Noé', 'Moisés', 'José'],
      en: ['Abraham', 'Noah', 'Moses', 'Joseph'],
    },
    reference: 'Génesis 12; Génesis 17',
  },
  {
    id: 'gedeon',
    difficulty: 'hard',
    testament: 'old',
    name: { es: 'Gedeón', en: 'Gideon' },
    clues: {
      es: [
        'Me sentí pequeño, pero Dios me llamó valiente.',
        'Dios redujo mi ejército a un grupo pequeño.',
        'Vencimos con trompetas, cántaros y antorchas.',
      ],
      en: [
        'I felt small, but God called me mighty.',
        'God reduced my army to a small group.',
        'We won with trumpets, jars, and torches.',
      ],
    },
    options: {
      es: ['Gedeón', 'Josué', 'Elías', 'Daniel'],
      en: ['Gideon', 'Joshua', 'Elijah', 'Daniel'],
    },
    reference: 'Jueces 6-7',
  },
  {
    id: 'debora',
    difficulty: 'hard',
    testament: 'old',
    name: { es: 'Débora', en: 'Deborah' },
    clues: {
      es: [
        'Fui profetisa y juez en Israel.',
        'Animé a Barac a obedecer a Dios.',
        'Canté una canción de victoria después de la batalla.',
      ],
      en: [
        'I was a prophetess and judge in Israel.',
        'I encouraged Barak to obey God.',
        'I sang a victory song after the battle.',
      ],
    },
    options: {
      es: ['Débora', 'Ester', 'Rut', 'María Magdalena'],
      en: ['Deborah', 'Esther', 'Ruth', 'Mary Magdalene'],
    },
    reference: 'Jueces 4-5',
  },
  {
    id: 'timoteo',
    difficulty: 'hard',
    testament: 'new',
    name: { es: 'Timoteo', en: 'Timothy' },
    clues: {
      es: [
        'Aprendí la fe desde joven por mi familia.',
        'Fui compañero de viaje de Pablo.',
        'Recibí cartas que me animaban a servir con fidelidad.',
      ],
      en: [
        'I learned faith from my family when I was young.',
        'I was Paul\'s travel companion.',
        'I received letters encouraging me to serve faithfully.',
      ],
    },
    options: {
      es: ['Timoteo', 'Pablo', 'Pedro', 'Juan el Bautista'],
      en: ['Timothy', 'Paul', 'Peter', 'John the Baptist'],
    },
    reference: '2 Timoteo 1',
  },
  {
    id: 'isaac',
    difficulty: 'easy',
    testament: 'old',
    name: { es: 'Isaac', en: 'Isaac' },
    clues: {
      es: [
        'Mi nacimiento fue una promesa para mis padres.',
        'Mi padre Abraham me llevó al monte Moriah.',
        'Fui padre de Jacob y Esaú.',
      ],
      en: [
        'My birth was a promise to my parents.',
        'My father Abraham took me to Mount Moriah.',
        'I was the father of Jacob and Esau.',
      ],
    },
    options: {
      es: ['Isaac', 'Jacob', 'Samuel', 'Abel'],
      en: ['Isaac', 'Jacob', 'Samuel', 'Abel'],
    },
    reference: 'Génesis 21; Génesis 22',
  },
  {
    id: 'jacob',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'Jacob', en: 'Jacob' },
    clues: {
      es: [
        'Soñé con una escalera que llegaba al cielo.',
        'Trabajé muchos años por Raquel.',
        'Dios me dio el nombre Israel.',
      ],
      en: [
        'I dreamed of a ladder reaching heaven.',
        'I worked many years for Rachel.',
        'God gave me the name Israel.',
      ],
    },
    options: {
      es: ['Jacob', 'Isaac', 'José', 'Abraham'],
      en: ['Jacob', 'Isaac', 'Joseph', 'Abraham'],
    },
    reference: 'Génesis 28; Génesis 32',
  },
  {
    id: 'samuel',
    difficulty: 'easy',
    testament: 'old',
    name: { es: 'Samuel', en: 'Samuel' },
    clues: {
      es: [
        'Escuché la voz de Dios cuando era niño.',
        'Serví en el templo con Elí.',
        'Ungí a Saúl y a David como reyes.',
      ],
      en: [
        'I heard God\'s voice when I was a child.',
        'I served in the temple with Eli.',
        'I anointed Saul and David as kings.',
      ],
    },
    options: {
      es: ['Samuel', 'David', 'Elías', 'Josué'],
      en: ['Samuel', 'David', 'Elijah', 'Joshua'],
    },
    reference: '1 Samuel 3; 1 Samuel 16',
  },
  {
    id: 'sanson',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'Sansón', en: 'Samson' },
    clues: {
      es: [
        'Dios me dio una fuerza extraordinaria.',
        'Mi cabello estaba ligado a mi voto nazareo.',
        'Derroté a muchos filisteos al final de mi vida.',
      ],
      en: [
        'God gave me extraordinary strength.',
        'My hair was tied to my Nazirite vow.',
        'I defeated many Philistines at the end of my life.',
      ],
    },
    options: {
      es: ['Sansón', 'Gedeón', 'Saúl', 'Jonás'],
      en: ['Samson', 'Gideon', 'Saul', 'Jonah'],
    },
    reference: 'Jueces 13-16',
  },
  {
    id: 'nehemias',
    difficulty: 'hard',
    testament: 'old',
    name: { es: 'Nehemías', en: 'Nehemiah' },
    clues: {
      es: [
        'Serví como copero del rey.',
        'Lloré al oír que Jerusalén estaba en ruinas.',
        'Guié la reconstrucción de los muros.',
      ],
      en: [
        'I served as the king\'s cupbearer.',
        'I wept when I heard Jerusalem was in ruins.',
        'I led the rebuilding of the walls.',
      ],
    },
    options: {
      es: ['Nehemías', 'Esdras', 'Daniel', 'Jeremías'],
      en: ['Nehemiah', 'Ezra', 'Daniel', 'Jeremiah'],
    },
    reference: 'Nehemías 1-6',
  },
  {
    id: 'isaias',
    difficulty: 'hard',
    testament: 'old',
    name: { es: 'Isaías', en: 'Isaiah' },
    clues: {
      es: [
        'Vi al Señor sentado en un trono alto.',
        'Dije: aquí estoy, envíame a mí.',
        'Profeticé sobre el siervo sufriente.',
      ],
      en: [
        'I saw the Lord seated on a high throne.',
        'I said: here I am, send me.',
        'I prophesied about the suffering servant.',
      ],
    },
    options: {
      es: ['Isaías', 'Jeremías', 'Ezequiel', 'Elías'],
      en: ['Isaiah', 'Jeremiah', 'Ezekiel', 'Elijah'],
    },
    reference: 'Isaías 6; Isaías 53',
  },
  {
    id: 'juan',
    difficulty: 'easy',
    testament: 'new',
    name: { es: 'Juan', en: 'John' },
    clues: {
      es: [
        'Soy conocido como el discípulo amado.',
        'Estuve junto a Jesús en momentos muy cercanos.',
        'Escribí sobre el Verbo que se hizo carne.',
      ],
      en: [
        'I am known as the beloved disciple.',
        'I was with Jesus in very close moments.',
        'I wrote about the Word becoming flesh.',
      ],
    },
    options: {
      es: ['Juan', 'Pedro', 'Mateo', 'Tomás'],
      en: ['John', 'Peter', 'Matthew', 'Thomas'],
    },
    reference: 'Juan 1; Juan 13',
  },
  {
    id: 'mateo',
    difficulty: 'easy',
    testament: 'new',
    name: { es: 'Mateo', en: 'Matthew' },
    clues: {
      es: [
        'Estaba sentado en la mesa de tributos cuando Jesús me llamó.',
        'Jesús me llamó mientras estaba sentado en la mesa de tributos.',
        'Preparé una comida donde muchos escucharon a Jesús.',
      ],
      en: [
        'I was sitting at the tax booth when Jesus called me.',
        'Jesus called me while I sat at the tax booth.',
        'I prepared a meal where many heard Jesus.',
      ],
    },
    options: {
      es: ['Mateo', 'Zaqueo', 'Pedro', 'Felipe'],
      en: ['Matthew', 'Zacchaeus', 'Peter', 'Philip'],
    },
    reference: 'Mateo 9',
  },
  {
    id: 'zaqueo',
    difficulty: 'medium',
    testament: 'new',
    name: { es: 'Zaqueo', en: 'Zacchaeus' },
    clues: {
      es: [
        'Era jefe de publicanos en Jericó.',
        'Subí a un árbol para ver a Jesús.',
        'Prometí devolver lo que había tomado injustamente.',
      ],
      en: [
        'I was a chief tax collector in Jericho.',
        'I climbed a tree to see Jesus.',
        'I promised to repay what I had taken unfairly.',
      ],
    },
    options: {
      es: ['Zaqueo', 'Mateo', 'Nicodemo', 'Lázaro'],
      en: ['Zacchaeus', 'Matthew', 'Nicodemus', 'Lazarus'],
    },
    reference: 'Lucas 19',
  },
  {
    id: 'nicodemo',
    difficulty: 'hard',
    testament: 'new',
    name: { es: 'Nicodemo', en: 'Nicodemus' },
    clues: {
      es: [
        'Era fariseo y maestro de Israel.',
        'Fui a hablar con Jesús de noche.',
        'Escuché que era necesario nacer de nuevo.',
      ],
      en: [
        'I was a Pharisee and teacher of Israel.',
        'I went to speak with Jesus at night.',
        'I heard that one must be born again.',
      ],
    },
    options: {
      es: ['Nicodemo', 'Zaqueo', 'Pablo', 'José de Arimatea'],
      en: ['Nicodemus', 'Zacchaeus', 'Paul', 'Joseph of Arimathea'],
    },
    reference: 'Juan 3',
  },
  {
    id: 'lazaro',
    difficulty: 'medium',
    testament: 'new',
    name: { es: 'Lázaro', en: 'Lazarus' },
    clues: {
      es: [
        'Vivía en Betania con mis hermanas.',
        'Jesús lloró antes de llamarme.',
        'Salí vivo de la tumba.',
      ],
      en: [
        'I lived in Bethany with my sisters.',
        'Jesus wept before calling me.',
        'I came out alive from the tomb.',
      ],
    },
    options: {
      es: ['Lázaro', 'Tomás', 'Felipe', 'Nicodemo'],
      en: ['Lazarus', 'Thomas', 'Philip', 'Nicodemus'],
    },
    reference: 'Juan 11',
  },
  {
    id: 'esteban',
    difficulty: 'hard',
    testament: 'new',
    name: { es: 'Esteban', en: 'Stephen' },
    clues: {
      es: [
        'Fui elegido para servir a la iglesia.',
        'Di testimonio con sabiduría y valentía.',
        'Vi a Jesús a la diestra de Dios antes de morir.',
      ],
      en: [
        'I was chosen to serve the church.',
        'I testified with wisdom and courage.',
        'I saw Jesus at God\'s right hand before I died.',
      ],
    },
    options: {
      es: ['Esteban', 'Felipe', 'Pablo', 'Timoteo'],
      en: ['Stephen', 'Philip', 'Paul', 'Timothy'],
    },
    reference: 'Hechos 6-7',
  },
  {
    id: 'adan',
    difficulty: 'easy',
    testament: 'old',
    name: { es: 'Adán', en: 'Adam' },
    clues: {
      es: [
        'Fui formado del polvo de la tierra.',
        'Viví en el jardín de Edén.',
        'Dios me dio la tarea de nombrar a los animales.',
      ],
      en: [
        'I was formed from the dust of the ground.',
        'I lived in the Garden of Eden.',
        'God gave me the task of naming the animals.',
      ],
    },
    options: {
      es: ['Adán', 'Noé', 'Abel', 'Set'],
      en: ['Adam', 'Noah', 'Abel', 'Seth'],
    },
    reference: 'Génesis 2',
  },
  {
    id: 'eva',
    difficulty: 'easy',
    testament: 'old',
    name: { es: 'Eva', en: 'Eve' },
    clues: {
      es: [
        'Fui la primera mujer.',
        'Viví en Edén con Adán.',
        'Soy llamada madre de todos los vivientes.',
      ],
      en: [
        'I was the first woman.',
        'I lived in Eden with Adam.',
        'I am called the mother of all living.',
      ],
    },
    options: {
      es: ['Eva', 'Sara', 'Rebeca', 'Raquel'],
      en: ['Eve', 'Sarah', 'Rebekah', 'Rachel'],
    },
    reference: 'Génesis 3',
  },
  {
    id: 'abel',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'Abel', en: 'Abel' },
    clues: {
      es: [
        'Fui pastor de ovejas y traje una ofrenda de mi rebaño.',
        'Presenté una ofrenda agradable a Dios.',
        'Mi hermano Caín se enojó conmigo.',
      ],
      en: [
        'I kept flocks and brought an offering from my flock.',
        'I presented an offering pleasing to God.',
        'My brother Cain became angry with me.',
      ],
    },
    options: {
      es: ['Abel', 'Caín', 'Set', 'Isaac'],
      en: ['Abel', 'Cain', 'Seth', 'Isaac'],
    },
    reference: 'Génesis 4',
  },
  {
    id: 'sara',
    difficulty: 'easy',
    testament: 'old',
    name: { es: 'Sara', en: 'Sarah' },
    clues: {
      es: [
        'Fui esposa de Abraham.',
        'Me reí al escuchar una promesa imposible.',
        'Tuve a Isaac en mi vejez.',
      ],
      en: [
        'I was Abraham\'s wife.',
        'I laughed when I heard an impossible promise.',
        'I had Isaac in my old age.',
      ],
    },
    options: {
      es: ['Sara', 'Rebeca', 'Raquel', 'Ana'],
      en: ['Sarah', 'Rebekah', 'Rachel', 'Hannah'],
    },
    reference: 'Génesis 18; Génesis 21',
  },
  {
    id: 'rebecca',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'Rebeca', en: 'Rebekah' },
    clues: {
      es: [
        'Di agua a un siervo y a sus camellos.',
        'Me casé con Isaac.',
        'Fui madre de Jacob y Esaú.',
      ],
      en: [
        'I gave water to a servant and his camels.',
        'I married Isaac.',
        'I was the mother of Jacob and Esau.',
      ],
    },
    options: {
      es: ['Rebeca', 'Sara', 'Raquel', 'Rut'],
      en: ['Rebekah', 'Sarah', 'Rachel', 'Ruth'],
    },
    reference: 'Génesis 24',
  },
  {
    id: 'raquel',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'Raquel', en: 'Rachel' },
    clues: {
      es: [
        'Jacob trabajó muchos años por mí.',
        'Fui hermana de Lea.',
        'Fui madre de José y Benjamín.',
      ],
      en: [
        'Jacob worked many years for me.',
        'I was Leah\'s sister.',
        'I was the mother of Joseph and Benjamin.',
      ],
    },
    options: {
      es: ['Raquel', 'Lea', 'Rebeca', 'Miriam'],
      en: ['Rachel', 'Leah', 'Rebekah', 'Miriam'],
    },
    reference: 'Génesis 29-30',
  },
  {
    id: 'aaron',
    difficulty: 'easy',
    testament: 'old',
    name: { es: 'Aarón', en: 'Aaron' },
    clues: {
      es: [
        'Fui hermano de Moisés.',
        'Hablé delante del faraón junto a Moisés.',
        'Fui el primer sumo sacerdote de Israel.',
      ],
      en: [
        'I was Moses\' brother.',
        'I spoke before Pharaoh with Moses.',
        'I was Israel\'s first high priest.',
      ],
    },
    options: {
      es: ['Aarón', 'Caleb', 'Josué', 'Samuel'],
      en: ['Aaron', 'Caleb', 'Joshua', 'Samuel'],
    },
    reference: 'Éxodo 4; Éxodo 28',
  },
  {
    id: 'miriam',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'Miriam', en: 'Miriam' },
    clues: {
      es: [
        'Fui hermana de Moisés y Aarón.',
        'Canté después del paso por el mar.',
        'Tomé un pandero para celebrar la victoria de Dios.',
      ],
      en: [
        'I was the sister of Moses and Aaron.',
        'I sang after the crossing of the sea.',
        'I took a tambourine to celebrate God\'s victory.',
      ],
    },
    options: {
      es: ['Miriam', 'Débora', 'Ana', 'Ester'],
      en: ['Miriam', 'Deborah', 'Hannah', 'Esther'],
    },
    reference: 'Éxodo 15',
  },
  {
    id: 'caleb',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'Caleb', en: 'Caleb' },
    clues: {
      es: [
        'Fui uno de los espías enviados a Canaán.',
        'Confié en Dios cuando otros tuvieron miedo.',
        'A los ochenta y cinco años aún pedí mi monte.',
      ],
      en: [
        'I was one of the spies sent to Canaan.',
        'I trusted God when others were afraid.',
        'At eighty-five I still asked for my mountain.',
      ],
    },
    options: {
      es: ['Caleb', 'Josué', 'Gedeón', 'Sansón'],
      en: ['Caleb', 'Joshua', 'Gideon', 'Samson'],
    },
    reference: 'Números 13-14; Josué 14',
  },
  {
    id: 'ana',
    difficulty: 'easy',
    testament: 'old',
    name: { es: 'Ana', en: 'Hannah' },
    clues: {
      es: [
        'Oré con lágrimas en el tabernáculo.',
        'Prometí dedicar mi hijo al Señor.',
        'Fui madre de Samuel.',
      ],
      en: [
        'I prayed with tears at the tabernacle.',
        'I promised to dedicate my son to the Lord.',
        'I was Samuel\'s mother.',
      ],
    },
    options: {
      es: ['Ana', 'Miriam', 'Rut', 'Sara'],
      en: ['Hannah', 'Miriam', 'Ruth', 'Sarah'],
    },
    reference: '1 Samuel 1',
  },
  {
    id: 'saul',
    difficulty: 'medium',
    testament: 'old',
    name: { es: 'Saúl', en: 'Saul' },
    clues: {
      es: [
        'Fui el primer rey de Israel.',
        'Samuel me ungió.',
        'Tuve celos de David.',
      ],
      en: [
        'I was the first king of Israel.',
        'Samuel anointed me.',
        'I became jealous of David.',
      ],
    },
    options: {
      es: ['Saúl', 'David', 'Salomón', 'Samuel'],
      en: ['Saul', 'David', 'Solomon', 'Samuel'],
    },
    reference: '1 Samuel 9-10; 1 Samuel 18',
  },
  {
    id: 'job',
    difficulty: 'hard',
    testament: 'old',
    name: { es: 'Job', en: 'Job' },
    clues: {
      es: [
        'Perdí mucho en un tiempo de prueba.',
        'Mis amigos intentaron explicar mi sufrimiento.',
        'Dios me respondió desde un torbellino.',
      ],
      en: [
        'I lost much during a time of testing.',
        'My friends tried to explain my suffering.',
        'God answered me from a whirlwind.',
      ],
    },
    options: {
      es: ['Job', 'Jeremías', 'Ezequiel', 'Nehemías'],
      en: ['Job', 'Jeremiah', 'Ezekiel', 'Nehemiah'],
    },
    reference: 'Job 1; Job 38',
  },
  {
    id: 'jeremias',
    difficulty: 'hard',
    testament: 'old',
    name: { es: 'Jeremías', en: 'Jeremiah' },
    clues: {
      es: [
        'Dios me llamó desde joven.',
        'Fui conocido por llorar por mi pueblo.',
        'Anuncié un nuevo pacto escrito en el corazón.',
      ],
      en: [
        'God called me from youth.',
        'I was known for weeping over my people.',
        'I announced a new covenant written on the heart.',
      ],
    },
    options: {
      es: ['Jeremías', 'Isaías', 'Ezequiel', 'Daniel'],
      en: ['Jeremiah', 'Isaiah', 'Ezekiel', 'Daniel'],
    },
    reference: 'Jeremías 1; Jeremías 31',
  },
  {
    id: 'ezequiel',
    difficulty: 'hard',
    testament: 'old',
    name: { es: 'Ezequiel', en: 'Ezekiel' },
    clues: {
      es: [
        'Fui profeta durante el exilio.',
        'Vi una visión de huesos secos.',
        'Dios me mostró un valle que volvió a vivir.',
      ],
      en: [
        'I was a prophet during the exile.',
        'I saw a vision of dry bones.',
        'God showed me a valley that lived again.',
      ],
    },
    options: {
      es: ['Ezequiel', 'Isaías', 'Jeremías', 'Esdras'],
      en: ['Ezekiel', 'Isaiah', 'Jeremiah', 'Ezra'],
    },
    reference: 'Ezequiel 37',
  },
  {
    id: 'andres',
    difficulty: 'easy',
    testament: 'new',
    name: { es: 'Andrés', en: 'Andrew' },
    clues: {
      es: [
        'Fui hermano de Pedro.',
        'Primero seguí a Juan el Bautista.',
        'Llevé a mi hermano a conocer a Jesús.',
      ],
      en: [
        'I was Peter\'s brother.',
        'I first followed John the Baptist.',
        'I brought my brother to meet Jesus.',
      ],
    },
    options: {
      es: ['Andrés', 'Pedro', 'Juan', 'Felipe'],
      en: ['Andrew', 'Peter', 'John', 'Philip'],
    },
    reference: 'Juan 1',
  },
  {
    id: 'felipe',
    difficulty: 'easy',
    testament: 'new',
    name: { es: 'Felipe', en: 'Philip' },
    clues: {
      es: [
        'Jesús me dijo: sígueme.',
        'Invité a Natanael a conocer a Jesús.',
        'Pregunté cómo alimentar a una multitud.',
      ],
      en: [
        'Jesus told me: follow me.',
        'I invited Nathanael to meet Jesus.',
        'I asked how to feed a crowd.',
      ],
    },
    options: {
      es: ['Felipe', 'Andrés', 'Tomás', 'Mateo'],
      en: ['Philip', 'Andrew', 'Thomas', 'Matthew'],
    },
    reference: 'Juan 1; Juan 6',
  },
  {
    id: 'tomas',
    difficulty: 'medium',
    testament: 'new',
    name: { es: 'Tomás', en: 'Thomas' },
    clues: {
      es: [
        'Me llamaban Dídimo.',
        'Dije que quería ver las heridas de Jesús.',
        'Confesé: Señor mío y Dios mío.',
      ],
      en: [
        'I was called Didymus.',
        'I said I wanted to see Jesus\' wounds.',
        'I confessed: my Lord and my God.',
      ],
    },
    options: {
      es: ['Tomás', 'Felipe', 'Juan', 'Pedro'],
      en: ['Thomas', 'Philip', 'John', 'Peter'],
    },
    reference: 'Juan 20',
  },
  {
    id: 'marta',
    difficulty: 'medium',
    testament: 'new',
    name: { es: 'Marta', en: 'Martha' },
    clues: {
      es: [
        'Vivía en Betania.',
        'Serví a Jesús en mi casa.',
        'Confesé que Jesús es el Cristo.',
      ],
      en: [
        'I lived in Bethany.',
        'I served Jesus in my home.',
        'I confessed that Jesus is the Christ.',
      ],
    },
    options: {
      es: ['Marta', 'María Magdalena', 'Elisabet', 'Lidia'],
      en: ['Martha', 'Mary Magdalene', 'Elizabeth', 'Lydia'],
    },
    reference: 'Lucas 10; Juan 11',
  },
  {
    id: 'elisabet',
    difficulty: 'medium',
    testament: 'new',
    name: { es: 'Elisabet', en: 'Elizabeth' },
    clues: {
      es: [
        'Fui esposa de Zacarías.',
        'En mi vejez tuve un hijo.',
        'Fui madre de Juan el Bautista.',
      ],
      en: [
        'I was Zechariah\'s wife.',
        'In my old age I had a son.',
        'I was the mother of John the Baptist.',
      ],
    },
    options: {
      es: ['Elisabet', 'María', 'Marta', 'Ana'],
      en: ['Elizabeth', 'Mary', 'Martha', 'Hannah'],
    },
    reference: 'Lucas 1',
  },
  {
    id: 'bernabe',
    difficulty: 'hard',
    testament: 'new',
    name: { es: 'Bernabé', en: 'Barnabas' },
    clues: {
      es: [
        'Mi nombre significa hijo de consolación.',
        'Acompañé a Pablo en viajes misioneros.',
        'Defendí a otros creyentes cuando necesitaban apoyo.',
      ],
      en: [
        'My name means son of encouragement.',
        'I traveled with Paul on missionary journeys.',
        'I supported other believers when they needed help.',
      ],
    },
    options: {
      es: ['Bernabé', 'Silas', 'Timoteo', 'Esteban'],
      en: ['Barnabas', 'Silas', 'Timothy', 'Stephen'],
    },
    reference: 'Hechos 4; Hechos 13',
  },
  {
    id: 'silas',
    difficulty: 'hard',
    testament: 'new',
    name: { es: 'Silas', en: 'Silas' },
    clues: {
      es: [
        'Viajé con Pablo.',
        'Fui encarcelado en Filipos.',
        'Canté himnos a Dios en la prisión.',
      ],
      en: [
        'I traveled with Paul.',
        'I was imprisoned in Philippi.',
        'I sang hymns to God in prison.',
      ],
    },
    options: {
      es: ['Silas', 'Bernabé', 'Timoteo', 'Felipe'],
      en: ['Silas', 'Barnabas', 'Timothy', 'Philip'],
    },
    reference: 'Hechos 16',
  },
  {
    id: 'lidia',
    difficulty: 'medium',
    testament: 'new',
    name: { es: 'Lidia', en: 'Lydia' },
    clues: {
      es: [
        'Vendía telas de púrpura.',
        'Escuché a Pablo junto al río.',
        'Abrí mi casa a los creyentes.',
      ],
      en: [
        'I sold purple cloth.',
        'I listened to Paul by the river.',
        'I opened my home to believers.',
      ],
    },
    options: {
      es: ['Lidia', 'Priscila', 'Marta', 'Elisabet'],
      en: ['Lydia', 'Priscilla', 'Martha', 'Elizabeth'],
    },
    reference: 'Hechos 16',
  },
  {
    id: 'priscila',
    difficulty: 'hard',
    testament: 'new',
    name: { es: 'Priscila', en: 'Priscilla' },
    clues: {
      es: [
        'Serví junto a mi esposo Aquila.',
        'Trabajé haciendo tiendas con Pablo.',
        'Ayudé a explicar mejor el camino de Dios a Apolos.',
      ],
      en: [
        'I served with my husband Aquila.',
        'I worked making tents with Paul.',
        'I helped explain God\'s way more accurately to Apollos.',
      ],
    },
    options: {
      es: ['Priscila', 'Lidia', 'Febe', 'Marta'],
      en: ['Priscilla', 'Lydia', 'Phoebe', 'Martha'],
    },
    reference: 'Hechos 18',
  },
  {
    id: 'jose-arimatea',
    difficulty: 'hard',
    testament: 'new',
    name: { es: 'José de Arimatea', en: 'Joseph of Arimathea' },
    clues: {
      es: [
        'Fui miembro del concilio.',
        'Esperaba el reino de Dios.',
        'Pedí el cuerpo de Jesús para sepultarlo.',
      ],
      en: [
        'I was a member of the council.',
        'I was waiting for the kingdom of God.',
        'I asked for Jesus\' body to bury Him.',
      ],
    },
    options: {
      es: ['José de Arimatea', 'Nicodemo', 'Zaqueo', 'Mateo'],
      en: ['Joseph of Arimathea', 'Nicodemus', 'Zacchaeus', 'Matthew'],
    },
    reference: 'Marcos 15',
  },
];
