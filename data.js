/* RutaB2 content: Lesson 1 (Saludos y presentaciones) + DELE B2 practice.
   Castilian Spanish (Spain). Edit freely: the app renders everything from these arrays. */
window.R = {};

/* ---------- 1. Vocabulary ----------
   es, pos (part of speech), g (gender: m, f, m/f, invariable "—"), sg, pl, en, ipa (Castilian), ex (example es), exEn, grp, tip */
R.vocab = [
  {es:"hola", pos:"interjection", g:"—", sg:"hola", pl:"—", en:"hello, hi", ipa:"ˈola", ex:"¡Hola! ¿Qué tal?", exEn:"Hi! How's it going?", grp:"Greetings", tip:"The h is always silent."},
  {es:"buenos días", pos:"set phrase (m. pl.)", g:"m", sg:"el día", pl:"los días", en:"good morning", ipa:"ˈbwenoz ˈðias", ex:"Buenos días, señora.", exEn:"Good morning, madam.", grp:"Greetings", tip:"Día ends in -a but is masculine: buenOS días."},
  {es:"buenas tardes", pos:"set phrase (f. pl.)", g:"f", sg:"la tarde", pl:"las tardes", en:"good afternoon / early evening", ipa:"ˈbwenas ˈtaɾðes", ex:"Buenas tardes, ¿cómo está usted?", exEn:"Good afternoon, how are you? (formal)", grp:"Greetings", tip:"In Spain la tarde runs from lunch (~2 pm) until about 8–9 pm."},
  {es:"buenas noches", pos:"set phrase (f. pl.)", g:"f", sg:"la noche", pl:"las noches", en:"good evening / good night", ipa:"ˈbwenaz ˈnotʃes", ex:"Buenas noches, hasta mañana.", exEn:"Good night, see you tomorrow.", grp:"Greetings", tip:"Used both to greet and to say goodbye at night."},
  {es:"adiós", pos:"interjection", g:"—", sg:"adiós", pl:"—", en:"goodbye", ipa:"aˈðjos", ex:"Adiós, ¡que te vaya bien!", exEn:"Goodbye, all the best!", grp:"Farewells", tip:"The d between vowels softens to [ð], like 'th' in 'this'."},
  {es:"hasta luego", pos:"set phrase", g:"—", sg:"—", pl:"—", en:"see you later (also just 'bye')", ipa:"ˈasta ˈlweɣo", ex:"¡Hasta luego, Marta!", exEn:"See you, Marta!", grp:"Farewells", tip:"In Spain it's the everyday 'bye', even if you won't see the person later."},
  {es:"hasta mañana", pos:"set phrase", g:"—", sg:"—", pl:"—", en:"see you tomorrow", ipa:"ˈasta maˈɲana", ex:"Hasta mañana, profesora.", exEn:"See you tomorrow, teacher.", grp:"Farewells", tip:"ñ = 'ny' as in 'canyon'."},
  {es:"el nombre", pos:"noun", g:"m", sg:"el nombre", pl:"los nombres", en:"name, first name", ipa:"el ˈnombɾe", ex:"Mi nombre es Lucía.", exEn:"My name is Lucía.", grp:"People", tip:"Single r between vowels or after a consonant (not n, l, s) is a quick tap [ɾ]."},
  {es:"el apellido", pos:"noun", g:"m", sg:"el apellido", pl:"los apellidos", en:"surname", ipa:"el apeˈʝiðo", ex:"Mis apellidos son Ruiz García.", exEn:"My surnames are Ruiz García.", grp:"People", tip:"Most speakers in Spain pronounce ll like y (yeísmo)."},
  {es:"el señor", pos:"noun", g:"m", sg:"el señor", pl:"los señores", en:"Mr.; gentleman, sir", ipa:"el seˈɲoɾ", ex:"El señor Gómez es profesor.", exEn:"Mr. Gómez is a teacher.", grp:"People", tip:"Consonant ending → add -es for the plural."},
  {es:"la señora", pos:"noun", g:"f", sg:"la señora", pl:"las señoras", en:"Mrs.; lady, madam", ipa:"la seˈɲoɾa", ex:"Buenos días, señora Ruiz.", exEn:"Good morning, Mrs. Ruiz.", grp:"People", tip:"Stress on the second-to-last syllable: se-ÑO-ra."},
  {es:"el amigo / la amiga", pos:"noun", g:"m/f", sg:"el amigo · la amiga", pl:"los amigos · las amigas", en:"friend", ipa:"aˈmiɣo / aˈmiɣa", ex:"Este es Pablo, un amigo del trabajo.", exEn:"This is Pablo, a friend from work.", grp:"People", tip:"A mixed group is los amigos (masculine plural covers both)."},
  {es:"el / la estudiante", pos:"noun", g:"m/f", sg:"el estudiante · la estudiante", pl:"los / las estudiantes", en:"student", ipa:"el estuˈðjante", ex:"Soy estudiante de español.", exEn:"I'm a student of Spanish.", grp:"People", tip:"Same form for both genders; only the article changes. No article after ser with professions."},
  {es:"el profesor / la profesora", pos:"noun", g:"m/f", sg:"el profesor · la profesora", pl:"los profesores · las profesoras", en:"teacher", ipa:"el pɾofeˈsoɾ", ex:"Lucía es la profesora.", exEn:"Lucía is the teacher.", grp:"People", tip:"Masculine ends in a consonant → feminine adds -a."},
  {es:"el país", pos:"noun", g:"m", sg:"el país", pl:"los países", en:"country", ipa:"el paˈis", ex:"¿De qué país eres?", exEn:"What country are you from?", grp:"Places", tip:"The accent on í splits the vowels into two syllables: pa-ís. It stays in the plural: pa-í-ses."},
  {es:"la ciudad", pos:"noun", g:"f", sg:"la ciudad", pl:"las ciudades", en:"city", ipa:"la θjuˈðað", ex:"Madrid es una ciudad grande.", exEn:"Madrid is a big city.", grp:"Places", tip:"Castilian c before i = [θ] (English 'th' in 'think'). Words in -dad are feminine."},
  {es:"España", pos:"proper noun", g:"f", sg:"España", pl:"—", en:"Spain", ipa:"esˈpaɲa", ex:"Vivo en España.", exEn:"I live in Spain.", grp:"Places", tip:"No article: en España, not *en la España."},
  {es:"el idioma", pos:"noun", g:"m", sg:"el idioma", pl:"los idiomas", en:"language", ipa:"el iˈðjoma", ex:"Hablo dos idiomas.", exEn:"I speak two languages.", grp:"Places", tip:"Masculine despite -a (Greek origin, like el problema, el tema)."},
  {es:"el trabajo", pos:"noun", g:"m", sg:"el trabajo", pl:"los trabajos", en:"work, job", ipa:"el tɾaˈβaxo", ex:"Es un amigo del trabajo.", exEn:"He's a friend from work.", grp:"People", tip:"j = [x], a raspy sound from the back of the throat, stronger in Spain than in Latin America."},
  {es:"español / española", pos:"adjective / noun", g:"m/f", sg:"español · española", pl:"españoles · españolas", en:"Spanish; Spaniard", ipa:"espaˈɲol / espaˈɲola", ex:"Carmen es española.", exEn:"Carmen is Spanish.", grp:"Origin", tip:"Nationalities are not capitalised in Spanish."},
  {es:"inglés / inglesa", pos:"adjective / noun", g:"m/f", sg:"inglés · inglesa", pl:"ingleses · inglesas", en:"English", ipa:"iŋˈɡles / iŋˈɡlesa", ex:"Mi amigo es inglés.", exEn:"My friend is English.", grp:"Origin", tip:"The written accent disappears when a syllable is added: inglés → ingleses."},
  {es:"estadounidense", pos:"adjective / noun", g:"m/f (same form)", sg:"estadounidense", pl:"estadounidenses", en:"American (from the US)", ipa:"estaðouniˈðense", ex:"Tom es estadounidense, de Chicago.", exEn:"Tom is American, from Chicago.", grp:"Origin", tip:"Adjectives in -e have one form for both genders."},
  {es:"bien", pos:"adverb", g:"—", sg:"bien", pl:"—", en:"well, fine", ipa:"bjen", ex:"Estoy muy bien, gracias.", exEn:"I'm very well, thanks.", grp:"Feelings", tip:"One syllable: bien, not bi-en."},
  {es:"mal", pos:"adverb", g:"—", sg:"mal", pl:"—", en:"badly, not well", ipa:"mal", ex:"Hoy estoy un poco mal.", exEn:"I'm not great today.", grp:"Feelings", tip:"Spanish l is always 'light' (tongue tip on the ridge), never the dark English l of 'ball'."},
  {es:"regular", pos:"adjective / adverb", g:"m/f (same form)", sg:"regular", pl:"regulares", en:"so-so", ipa:"reɣuˈlaɾ", ex:"—¿Qué tal? —Regular.", exEn:"—How's it going? —So-so.", grp:"Feelings", tip:"r at the start of a word is a trill [r], like rr."},
  {es:"cansado / cansada", pos:"adjective", g:"m/f", sg:"cansado · cansada", pl:"cansados · cansadas", en:"tired", ipa:"kanˈsaðo", ex:"Estoy muy cansada.", exEn:"I'm very tired. (woman speaking)", grp:"Feelings", tip:"States use estar: estoy cansado."},
  {es:"contento / contenta", pos:"adjective", g:"m/f", sg:"contento · contenta", pl:"contentos · contentas", en:"happy, pleased", ipa:"konˈtento", ex:"Estamos muy contentos aquí.", exEn:"We're very happy here.", grp:"Feelings", tip:"Spanish t is dental: tongue against the back of the upper teeth, no puff of air."},
  {es:"nervioso / nerviosa", pos:"adjective", g:"m/f", sg:"nervioso · nerviosa", pl:"nerviosos · nerviosas", en:"nervous", ipa:"neɾˈβjoso", ex:"Estoy un poco nervioso.", exEn:"I'm a bit nervous.", grp:"Feelings", tip:"v sounds like a soft b [β] between vowels; Spanish has no English v sound."},
  {es:"encantado / encantada", pos:"adjective (greeting)", g:"m/f", sg:"encantado · encantada", pl:"encantados · encantadas", en:"pleased to meet you", ipa:"eŋkanˈtaðo", ex:"Encantada, yo soy Lucía.", exEn:"Nice to meet you, I'm Lucía. (woman speaking)", grp:"Introductions", tip:"Agrees with the speaker: a woman says encantada."},
  {es:"gracias", pos:"interjection / noun (f. pl.)", g:"f", sg:"la gracia", pl:"las gracias", en:"thank you", ipa:"ˈɡɾaθjas", ex:"Muchas gracias.", exEn:"Thank you very much.", grp:"Courtesy", tip:"Castilian: gra-[θ]ias. Not 'grasias'."},
  {es:"por favor", pos:"set phrase", g:"—", sg:"—", pl:"—", en:"please", ipa:"poɾ faˈβoɾ", ex:"Un café, por favor.", exEn:"A coffee, please.", grp:"Courtesy", tip:"Stress the last syllable: fa-VOR."},
  {es:"perdón", pos:"interjection / noun (m.)", g:"m", sg:"el perdón", pl:"—", en:"sorry; excuse me", ipa:"peɾˈðon", ex:"Perdón, ¿cómo te llamas?", exEn:"Sorry, what's your name?", grp:"Courtesy", tip:"Words ending in -n stressed on the last syllable need a written accent."},
  {es:"usted", pos:"pronoun (formal 'you', sg.)", g:"m/f", sg:"usted", pl:"ustedes", en:"you (formal)", ipa:"usˈteð", ex:"¿Cómo se llama usted?", exEn:"What is your name? (formal)", grp:"Courtesy", tip:"Takes the él/ella verb form. Final d is very soft or nearly silent in Madrid."}
];

/* ---------- 2. Phrases & usage patterns (grouped) ---------- */
R.phrases = [
  {title:"How are you? and how to answer", note:"Match the question to the relationship. In Spain, tú is the default with peers, colleagues and shop staff your age; usted for older strangers and formal settings.",
   items:[
    ["¿Qué tal?","How's it going? (neutral, very common)"],
    ["¿Cómo estás?","How are you? (tú)"],
    ["¿Cómo está usted?","How are you? (formal)"],
    ["¿Cómo estáis?","How are you all? (vosotros, Spain only)"],
    ["¿Qué tal todo?","How's everything?"],
    ["¿Qué tal el trabajo?","How's work going?"]],
   answers:[
    ["Muy bien, gracias. ¿Y tú?","Very well, thanks. And you?"],
    ["Bien, ¿y usted?","Fine, and you? (formal)"],
    ["Regular.","So-so."],
    ["Tirando.","Getting by. (colloquial, Spain)"],
    ["Fatal, estoy muy cansado.","Awful, I'm very tired."],
    ["No me puedo quejar.","Can't complain."]]},
  {title:"Introducing yourself and others", note:"Me llamo is the most natural way to give your name. Soy works for name, origin and profession.",
   items:[
    ["¿Cómo te llamas?","What's your name? (tú)"],
    ["¿Cómo se llama usted?","What's your name? (formal)"],
    ["Me llamo Tom.","My name is Tom. (lit. I call myself Tom)"],
    ["Soy Lucía, la profesora.","I'm Lucía, the teacher."],
    ["Mi nombre es Carmen Ruiz.","My name is Carmen Ruiz. (more formal)"],
    ["Te presento a Pablo.","Let me introduce Pablo to you."],
    ["Este es Pablo. / Esta es Marta.","This is Pablo. / This is Marta."]],
   answers:[
    ["Encantado. / Encantada.","Pleased to meet you. (agrees with speaker)"],
    ["Mucho gusto.","Nice to meet you."],
    ["Igualmente.","Likewise."],
    ["Un placer.","A pleasure."]]},
  {title:"Where are you from? Where do you live?", note:"Origin uses ser de. Where you live uses vivir en.",
   items:[
    ["¿De dónde eres?","Where are you from? (tú)"],
    ["¿De dónde es usted?","Where are you from? (formal)"],
    ["¿Dónde vives?","Where do you live?"],
    ["¿Qué idiomas hablas?","What languages do you speak?"]],
   answers:[
    ["Soy de Chicago.","I'm from Chicago."],
    ["Soy estadounidense.","I'm American."],
    ["Soy de Valencia, pero vivo en Londres.","I'm from Valencia, but I live in London."],
    ["Hablo inglés y un poco de español.","I speak English and a bit of Spanish."]]},
  {title:"Saying goodbye", note:"Hasta luego is the default 'bye' in Spain. Adiós can sound a little final, but it's also used in passing.",
   items:[
    ["Adiós.","Goodbye."],
    ["Hasta luego.","See you. / Bye."],
    ["Hasta mañana.","See you tomorrow."],
    ["Hasta pronto.","See you soon."],
    ["Nos vemos.","See you."],
    ["¡Que te vaya bien!","All the best! (uses subjunctive: B2 preview)"]],
   answers:[
    ["Venga, hasta luego.","OK then, bye. (very Spanish)"],
    ["Igualmente.","You too."],
    ["Chao.","Bye. (informal)"]]},
  {title:"Exam register: formal openings and closings (DELE writing)", note:"You will need these in DELE B2 Writing Tarea 1 (letter or email). Learn them now as fixed chunks.",
   items:[
    ["Estimado señor / Estimada señora:","Dear Sir / Madam: (colon, not comma)"],
    ["Me dirijo a usted para…","I am writing to you in order to…"],
    ["Espero que se encuentre bien.","I hope you are well. (subjunctive)"],
    ["Querida Marta:","Dear Marta: (informal)"],
    ["Espero que estés bien.","I hope you're well. (tú, subjunctive)"]],
   answers:[
    ["Atentamente,","Yours sincerely,"],
    ["Un cordial saludo,","Kind regards,"],
    ["Un abrazo,","Hugs / Best, (informal)"],
    ["Sin otro particular, le saluda atentamente,","Without further ado, yours sincerely, (very formal)"]]}
];

/* ---------- 3. Verbs (irregulars hard-coded, regulars generated in app.js) ---------- */
R.tenses = ["Presente","Pretérito indefinido","Pretérito imperfecto","Futuro","Condicional","Presente de subjuntivo","Imperfecto de subjuntivo","Pretérito perfecto"];
R.persons = ["yo","tú","él / ella / usted","nosotros/as","vosotros/as","ellos / ellas / ustedes"];
R.verbs = [
  {inf:"ser", en:"to be (identity, origin, profession)", forms:[
    ["soy","eres","es","somos","sois","son"],
    ["fui","fuiste","fue","fuimos","fuisteis","fueron"],
    ["era","eras","era","éramos","erais","eran"],
    ["seré","serás","será","seremos","seréis","serán"],
    ["sería","serías","sería","seríamos","seríais","serían"],
    ["sea","seas","sea","seamos","seáis","sean"],
    ["fuera","fueras","fuera","fuéramos","fuerais","fueran"],
    ["he sido","has sido","ha sido","hemos sido","habéis sido","han sido"]]},
  {inf:"estar", en:"to be (states, feelings, location)", forms:[
    ["estoy","estás","está","estamos","estáis","están"],
    ["estuve","estuviste","estuvo","estuvimos","estuvisteis","estuvieron"],
    ["estaba","estabas","estaba","estábamos","estabais","estaban"],
    ["estaré","estarás","estará","estaremos","estaréis","estarán"],
    ["estaría","estarías","estaría","estaríamos","estaríais","estarían"],
    ["esté","estés","esté","estemos","estéis","estén"],
    ["estuviera","estuvieras","estuviera","estuviéramos","estuvierais","estuvieran"],
    ["he estado","has estado","ha estado","hemos estado","habéis estado","han estado"]]},
  {inf:"tener", en:"to have", forms:[
    ["tengo","tienes","tiene","tenemos","tenéis","tienen"],
    ["tuve","tuviste","tuvo","tuvimos","tuvisteis","tuvieron"],
    ["tenía","tenías","tenía","teníamos","teníais","tenían"],
    ["tendré","tendrás","tendrá","tendremos","tendréis","tendrán"],
    ["tendría","tendrías","tendría","tendríamos","tendríais","tendrían"],
    ["tenga","tengas","tenga","tengamos","tengáis","tengan"],
    ["tuviera","tuvieras","tuviera","tuviéramos","tuvierais","tuvieran"],
    ["he tenido","has tenido","ha tenido","hemos tenido","habéis tenido","han tenido"]]},
  {inf:"llamarse", en:"to be called (reflexive, regular -ar)", regular:"ar", stem:"llam", reflexive:true},
  {inf:"hablar", en:"to speak (regular -ar model)", regular:"ar", stem:"habl"},
  {inf:"vivir", en:"to live (regular -ir model)", regular:"ir", stem:"viv"}
];

/* ---------- 3b. Grammar & exam notes ---------- */
R.grammar = [
  {h:"Subject pronouns, including vosotros", body:`<p>Spain uses <b>vosotros/as</b> for informal "you all" and <b>ustedes</b> for formal "you all". Latin America uses ustedes for both. Since you're learning Castilian, learn all six forms from day one.</p>
  <table class="stack"><thead><tr><th>Person</th><th>Pronoun</th><th>English</th></tr></thead><tbody>
  <tr><td>1 sg.</td><td>yo</td><td>I</td></tr><tr><td>2 sg. informal</td><td>tú</td><td>you</td></tr><tr><td>3 sg. / formal</td><td>él, ella, usted</td><td>he, she, you (formal)</td></tr>
  <tr><td>1 pl.</td><td>nosotros, nosotras</td><td>we</td></tr><tr><td>2 pl. informal</td><td>vosotros, vosotras</td><td>you all (Spain)</td></tr><tr><td>3 pl. / formal</td><td>ellos, ellas, ustedes</td><td>they, you all (formal)</td></tr></tbody></table>
  <p>Pronouns are usually dropped because the verb ending already shows the person: <i>Soy de Chicago</i>, not <i>Yo soy de Chicago</i> (unless you want contrast: <i>Yo soy de Chicago, ¿y tú?</i>).</p>`},
  {h:"Ser vs estar, first contact", body:`<p><b>Ser</b> answers "what / who / where from": identity, origin, nationality, profession. <b>Estar</b> answers "how / where": temporary states, feelings, location.</p>
  <ul><li>Soy Tom. Soy de Chicago. Soy estudiante. → <b>ser</b></li><li>Estoy cansado. Estoy en Madrid. ¿Cómo estás? → <b>estar</b></li></ul>
  <p class="exam">DELE B2 link: ser/estar errors are among the most penalised in the Corrección criterion. Contrasts like <i>es aburrido</i> (he's boring) vs <i>está aburrido</i> (he's bored) appear in cloze tasks.</p>`},
  {h:"Gender and number", body:`<ul><li>Most nouns in <b>-o</b> are masculine, <b>-a</b> feminine. Watch the exceptions: <i>el día, el idioma, el problema, la mano</i>.</li>
  <li>Nouns in <b>-dad, -ción, -sión</b> are feminine: <i>la ciudad, la nación</i>.</li>
  <li>Plural: vowel + <b>-s</b> (amigo → amigos); consonant + <b>-es</b> (señor → señores); <b>-z → -ces</b> (vez → veces).</li>
  <li>Accents can move or vanish in the plural: <i>inglés → ingleses</i>, <i>joven → jóvenes</i>, but <i>país → países</i> keeps it to split the vowels.</li>
  <li>Adjectives agree in gender and number: <i>un amigo contento, unas amigas contentas</i>. Adjectives in -e or a consonant (except nationalities) have one form: <i>estadounidense, regular</i>.</li></ul>`},
  {h:"Question words always carry an accent", body:`<p>¿<b>Cómo</b>? how · ¿<b>Qué</b>? what · ¿<b>Dónde</b>? where · ¿<b>De dónde</b>? where from · ¿<b>Quién</b>? who · ¿<b>Cuál</b>? which. Open every question with ¿ and every exclamation with ¡.</p>
  <p class="exam">Exam habit: in DELE writing, missing accents on question words and on <i>está / esté</i> count as spelling errors. Type them from day one (Spanish keyboard or long-press on mobile).</p>`},
  {h:"Exam preview: the subjunctive hiding in greetings", body:`<p>Two of today's fixed phrases contain the <b>presente de subjuntivo</b>, the single most important B2 grammar area:</p>
  <ul><li><i>Espero que <b>estés</b> bien.</i> (I hope you're well.) → esperar que + subjunctive</li><li><i>¡Que te <b>vaya</b> bien!</i> (All the best!) → que + subjunctive for wishes</li></ul>
  <p>Learn them as chunks now. In Lesson 20-something you'll see why they work, and you'll already own them. This is how the course weights toward the exam: every lesson banks a few B2 chunks early.</p>`}
];

/* ---------- 4. Listening dialogues ---------- */
R.dialogs = [
  {title:"En la escuela de idiomas (Salamanca)", reg:"Informal (tú)", lines:[
    ["Lucía","Buenos días. ¿Cómo te llamas?","Good morning. What's your name?"],
    ["Tom","Hola, buenos días. Me llamo Tom.","Hi, good morning. My name is Tom."],
    ["Lucía","Encantada, Tom. Yo soy Lucía, la profesora. ¿De dónde eres?","Nice to meet you, Tom. I'm Lucía, the teacher. Where are you from?"],
    ["Tom","Soy de Estados Unidos, de Chicago. ¿Y tú?","I'm from the United States, from Chicago. And you?"],
    ["Lucía","Yo soy de aquí, de Salamanca. ¿Hablas español?","I'm from here, from Salamanca. Do you speak Spanish?"],
    ["Tom","Un poco. Estoy un poco nervioso.","A little. I'm a bit nervous."],
    ["Lucía","¡Tranquilo! Aquí todos somos amigos.","Relax! We're all friends here."]],
   qs:[
    ["¿De dónde es Lucía?",["De Chicago","De Salamanca","De Madrid"],1],
    ["¿Cómo está Tom?",["Cansado","Contento","Nervioso"],2],
    ["¿Qué es Lucía?",["Profesora","Estudiante","Recepcionista"],0]]},
  {title:"En la calle (Madrid)", reg:"Very informal, colloquial Spain", lines:[
    ["Marta","¡Hola, Javi! ¿Qué tal?","Hi, Javi! How's it going?"],
    ["Javi","¡Hombre, Marta! Pues, tirando… Estoy muy cansado. ¿Y tú?","Hey, Marta! Well, getting by… I'm very tired. And you?"],
    ["Marta","Yo, muy bien. Mira, este es Pablo, un amigo del trabajo.","Me, very well. Look, this is Pablo, a friend from work."],
    ["Javi","Hola, Pablo, ¿qué tal? Encantado.","Hi, Pablo, how's it going? Nice to meet you."],
    ["Pablo","Igualmente.","Likewise."],
    ["Marta","Bueno, nos vamos. ¡Hasta luego!","Well, we're off. Bye!"],
    ["Javi","¡Venga, hasta luego!","OK then, bye!"]],
   qs:[
    ["¿Cómo está Javi?",["Muy bien","Muy cansado","Nervioso"],1],
    ["¿Quién es Pablo?",["El hermano de Marta","Un amigo del trabajo de Marta","Un profesor"],1],
    ["¿Qué significa «tirando»?",["Getting by","Running late","Very well"],0]]},
  {title:"En la recepción del hotel", reg:"Formal (usted)", lines:[
    ["Recepcionista","Buenas tardes, señora. ¿Cómo se llama usted?","Good afternoon, madam. What is your name?"],
    ["Carmen","Buenas tardes. Me llamo Carmen Ruiz García.","Good afternoon. My name is Carmen Ruiz García."],
    ["Recepcionista","Muy bien, señora Ruiz. ¿Es usted española?","Very good, Mrs. Ruiz. Are you Spanish?"],
    ["Carmen","Sí, soy de Valencia, pero vivo en Londres.","Yes, I'm from Valencia, but I live in London."],
    ["Recepcionista","Perfecto. Su habitación es la doscientos cuatro. ¡Bienvenida!","Perfect. Your room is 204. Welcome!"]],
   qs:[
    ["¿Dónde vive Carmen?",["En Valencia","En Londres","En Madrid"],1],
    ["¿Cuál es su primer apellido?",["García","Carmen","Ruiz"],2],
    ["¿Qué tratamiento usan?",["Tú","Usted","Vosotros"],1]]}
];

/* ---------- 5. Speaking: pronunciation + shadowing ---------- */
R.pron = [
  {h:"The five pure vowels", ipa:"a e i o u", how:"Each vowel is short and never glides. English 'no' slides to 'nou'; Spanish no stays flat. Keep the jaw still at the end of each vowel.", ex:"Hola, ¿cómo estás?"},
  {h:"Castilian θ (distinción)", ipa:"[θ] for z, ce, ci", how:"Put the tongue tip lightly between the teeth and blow, like 'th' in 'think'. Zaragoza, gracias, ciudad. S stays [s], so casa (house) and caza (hunting) are different words in Spain.", ex:"Gracias, la ciudad es preciosa."},
  {h:"The Spanish s", ipa:"[s̺] apical", how:"Castilian s is made with the tongue tip raised toward the gum ridge, giving a slightly 'whistly' sound close to 'sh'. Imitate it during shadowing; don't force it.", ex:"Somos estudiantes."},
  {h:"Jota [x]", ipa:"j, ge, gi", how:"Raise the back of the tongue toward the soft palate and push air through, like Scottish 'loch' but stronger. trabajo, Javi, gente.", ex:"Javi trabaja en Jaén."},
  {h:"Tap r vs trilled rr", ipa:"[ɾ] / [r]", how:"Single r between vowels is one quick tap (like American 'butter'): señora, pero. rr and word-initial r are a trill: perro, regular. Practise 'pero' vs 'perro'.", ex:"Pero el perro es regular."},
  {h:"Soft b/v, d, g", ipa:"[β] [ð] [ɣ]", how:"Between vowels these don't stop the air: lips nearly touch for b/v, tongue lightly touches the teeth for d ('th' in 'this'), back of tongue nearly touches for g. Buenos días: the d is soft, nada sounds like 'natha'.", ex:"Todo está bien, nada más."},
  {h:"Stress and written accents", ipa:"ˈ", how:"Words ending in a vowel, n or s stress the second-to-last syllable (SE-ño-ra); others stress the last (ciu-DAD). A written accent marks every exception: a-DIÓS, in-GLÉS, PA-ís.", ex:"Adiós, el profesor es inglés."}
];
R.shadow = [
  {es:"Hola, buenos días. Me llamo Tom.", focus:"Silent h; soft d in días; link 'buenos días' smoothly."},
  {es:"Encantada, yo soy Lucía.", focus:"Stress on Lu-CÍ-a and en-can-TA-da; c in Lucía = [θ]; soft d in encantada."},
  {es:"¿De dónde eres? Soy de Chicago.", focus:"Tap r in 'eres'; rising-then-falling question intonation."},
  {es:"Estoy un poco cansado, gracias.", focus:"θ in 'gracias'; soft d in 'cansado' [kanˈsaðo]."},
  {es:"Madrid es una ciudad muy bonita.", focus:"θ in ciudad; final d nearly silent or [θ]-like in Madrid speech."},
  {es:"¿Cómo está usted, señora Ruiz?", focus:"Formal intonation; ñ; final z = [θ]."},
  {es:"Vivo en Londres, pero soy de Valencia.", focus:"v = b; tap r in 'pero'; θ in Valencia."},
  {es:"Espero que estés muy bien.", focus:"B2 chunk: stress es-TÉS; keep 'que' short [ke]."}
];

/* ---------- 6. Exercises (missed ones are re-queued) ---------- */
R.exercises = [
  {id:"e1", t:"mc", q:"Good morning →", o:["Buenos días","Buenas días","Buen días"], a:0, x:"Día is masculine even though it ends in -a."},
  {id:"e2", t:"mc", q:"¿Cómo ___ (tú)?", o:["estás","eres","está"], a:0, x:"How you are right now = estar, tú form."},
  {id:"e3", t:"mc", q:"Yo ___ de Sevilla.", o:["soy","estoy","es"], a:0, x:"Origin uses ser."},
  {id:"e4", t:"mc", q:"Ella ___ cansada.", o:["está","es","estoy"], a:0, x:"Temporary state = estar."},
  {id:"e5", t:"type", q:"Plural of «la ciudad»: las ___", a:["ciudades"], x:"Consonant ending → add -es."},
  {id:"e6", t:"type", q:"Plural of «inglés» (m.):", a:["ingleses"], x:"The accent disappears: in-GLE-ses follows the normal stress rule."},
  {id:"e7", t:"mc", q:"___ idioma", o:["el","la"], a:0, x:"Idioma is masculine (like el problema, el tema)."},
  {id:"e8", t:"mc", q:"You greet an elderly stranger:", o:["¿Cómo está usted?","¿Cómo estás?","¿Qué pasa, tío?"], a:0, x:"Usted with older people you don't know."},
  {id:"e9", t:"type", q:"Translate: My name is Ana. (use llamarse)", a:["me llamo ana"], x:"Me llamo + name."},
  {id:"e10", t:"mc", q:"Someone says «Encantado». You reply:", o:["Igualmente.","De nada.","Hasta luego."], a:0, x:"Igualmente = likewise."},
  {id:"e11", t:"mc", q:"Vosotros ___ estudiantes.", o:["sois","son","sóis"], a:0, x:"Sois has no accent: it's one syllable."},
  {id:"e12", t:"type", q:"Nosotros ___ (vivir) en Madrid.", a:["vivimos"], x:"-ir verbs: -imos."},
  {id:"e13", t:"mc", q:"In Castilian, the z in «Zaragoza» sounds like…", o:["English 'th' in 'think'","English z in 'zoo'","English s in 'sun'"], a:0, x:"Distinción: z, ce, ci = [θ] in most of Spain."},
  {id:"e14", t:"mc", q:"Which word is stressed on the LAST syllable?", o:["ciudad","nombre","señora"], a:0, x:"Ends in d (not vowel/n/s) → last syllable, no written accent needed."},
  {id:"e15", t:"type", q:"Feminine of «español»:", a:["española"], x:"Nationalities in a consonant add -a."},
  {id:"e16", t:"mc", q:"It's 6 pm in Madrid. You say:", o:["Buenas tardes","Buenas noches","Buenos días"], a:0, x:"In Spain la tarde lasts until about 8–9 pm."},
  {id:"e17", t:"mc", q:"B2 chunk: Espero que ___ bien.", o:["estés","estás","estarás"], a:0, x:"Esperar que + presente de subjuntivo."},
  {id:"e18", t:"mc", q:"Best opening for a formal DELE letter:", o:["Estimada señora:","¡Hola, guapa!","Querida tía,"], a:0, x:"Estimado/a + colon."},
  {id:"e19", t:"type", q:"Ellos ___ (hablar) inglés.", a:["hablan"], x:"-ar verbs, ellos: -an."},
  {id:"e20", t:"mc", q:"«¿De dónde eres?» means…", o:["Where are you from?","Where are you?","Where do you live?"], a:0, x:"De dónde = from where."},
  {id:"e21", t:"mc", q:"Plural of «el país»:", o:["los países","los paises","las países"], a:0, x:"Keeps the accent to split pa-í-ses."},
  {id:"e22", t:"type", q:"tener, yo, presente:", a:["tengo"], x:"Irregular yo form: tengo."},
  {id:"e23", t:"mc", q:"ser, ellos, pretérito indefinido:", o:["fueron","eran","fueran"], a:0, x:"Eran = imperfecto; fueran = imperfecto de subjuntivo."},
  {id:"e24", t:"type", q:"Translate: I'm tired. (a man speaking)", a:["estoy cansado"], x:"Estar + adjective agreeing with the speaker."}
];

/* ---------- 8. Culture & real-life media ---------- */
R.culture = [
  {h:"Dos besos", p:"Among friends, and often on first meeting in social settings, people in Spain greet with two light cheek kisses (two men usually shake hands or hug instead). In job interviews and formal meetings, a handshake is the safe choice."},
  {h:"Clock-based greetings", p:"Buenos días until lunch (around 2 pm), buenas tardes until dinner or dark (around 8–9 pm), then buenas noches. Shop greetings are often shortened to «Hola, buenas»."},
  {h:"Tú is the default", p:"Spain uses tú much more than most of Latin America: with colleagues, many bosses, and shop staff. Usted remains with older people, officials and very formal situations. If unsure, start with usted and wait for «tutéame» or «¿nos tuteamos?»."},
  {h:"Two surnames", p:"Spaniards have two surnames: the first is traditionally the father's first surname, the second the mother's. Carmen Ruiz García is «la señora Ruiz». Women don't change surnames when they marry."}
];
R.media = [
  {name:"Unlimited Spanish (podcast, Óscar, Spain)", url:"https://podcasts.apple.com/podcast/id1060671460", lvl:"A2→B2", task:"Pick any early episode. Listen once for gist, then note 5 phrases you recognise from this lesson."},
  {name:"Easy Spanish (YouTube street interviews)", url:"https://www.youtube.com/@EasySpanish", lvl:"A1→B2", task:"Find an episode filmed in Spain. Turn on Spanish subtitles and pause every time someone greets or says goodbye."},
  {name:"RTVE Play (Spanish public TV & radio)", url:"https://www.rtve.es/play/", lvl:"B1→B2", task:"Watch the first 2 minutes of any news programme. Count how often presenters use usted vs tú."},
  {name:"El País (newspaper)", url:"https://elpais.com", lvl:"B2", task:"Read only the headlines today. Copy 3 that use ser or estar."},
  {name:"Instituto Cervantes: DELE B2 exam guide (PDF)", url:"https://agenda.cervantes.es/sites/default/files/guia_examen_dele_b2_0.pdf", lvl:"Exam", task:"Skim the task descriptions so the exam format feels familiar from day one."}
];

/* ---------- DELE B2 practice ---------- */
R.dele = {
  structure:[
    {p:"Comprensión de lectura", min:70, tasks:4, grp:1, what:"Long texts, matching, gapped text, multiple-choice cloze"},
    {p:"Comprensión auditiva", min:40, tasks:5, grp:2, what:"Conversations, interviews, radio pieces; each played twice"},
    {p:"Expresión e interacción escritas", min:80, tasks:2, grp:1, what:"A letter/email from a recording, then an article/opinion text; 150–180 words each"},
    {p:"Expresión e interacción orales", min:20, tasks:3, grp:2, what:"Evaluate proposals, describe a situation from a photo, discuss survey results; plus 20 min preparation"}
  ],
  cloze:{title:"Cómo saludar en una entrevista de trabajo",
    text:"Aunque el ambiente laboral en España es cada vez más informal, en una entrevista de trabajo la primera impresión sigue {1} decisiva. Los expertos recomiendan saludar con un apretón de manos, {2} en algunas empresas jóvenes los dos besos son habituales. En cuanto al tratamiento, lo más prudente es empezar de usted {3} el entrevistador proponga tutearse. Es conveniente que el candidato {4} puntual y que {5} preparado algunas preguntas sobre la empresa. Llegar con antelación transmite interés; {6}, llegar demasiado pronto puede incomodar. Durante la conversación, conviene mirar a los ojos {7} demostrar seguridad. Por último, no olvides despedirte con una sonrisa: {8} parezca un detalle menor, puede marcar la diferencia.",
    gaps:[
      [["siendo","ser","sido"],0,"seguir + gerundio: sigue siendo."],
      [["aunque","porque","para que"],0,"Concession: although in some companies…"],
      [["hasta que","desde que","mientras"],0,"hasta que + subjuntivo (proponga) for a future moment."],
      [["sea","es","será"],0,"Es conveniente que + subjuntivo."],
      [["haya","ha","habría"],0,"Perfect subjunctive after es conveniente que."],
      [["sin embargo","por lo tanto","es decir"],0,"Contrast: however."],
      [["para","por","a fin"],0,"Purpose + infinitive: para demostrar."],
      [["aunque","porque","ya que"],0,"aunque + subjuntivo: even if it seems."]
    ]},
  listening:{title:"Hablando claro: el tuteo en España", note:"Practice script written for this app (B2 level).",
    text:"Buenas tardes y bienvenidos a «Hablando claro». Hoy hablamos del tuteo. Hace apenas cuarenta años, en España lo normal era tratar de usted a cualquier persona desconocida, a los profesores e incluso, en algunas familias, a los propios padres. Sin embargo, desde los años ochenta el tú se ha ido extendiendo de forma imparable. Hoy los jóvenes españoles tutean casi siempre, también en el trabajo y en las tiendas. Eso no significa que el usted haya desaparecido: se mantiene en situaciones muy formales, con personas mayores y en la administración pública. Algunos expertos advierten de que los estudiantes extranjeros suelen usar el usted en exceso, lo que a veces se interpreta como frialdad. Su consejo es sencillo: observar cómo te hablan y responder del mismo modo. Y si dudas, pregunta: ¿nos tuteamos?",
    qs:[
      ["Hace cuarenta años, en España…",["se usaba usted con los desconocidos","se tuteaba a todo el mundo","solo se usaba usted con los padres"],0],
      ["Desde los años ochenta…",["el usted ha ganado terreno","el tú se ha extendido","ambos se usan por igual"],1],
      ["Según el programa, los jóvenes…",["tutean también en el trabajo","usan usted en las tiendas","evitan cualquier tratamiento"],0],
      ["El usted se mantiene…",["entre amigos","en la administración pública","en las redes sociales"],1],
      ["Abusar del usted puede interpretarse como…",["frialdad","mala educación","sentido del humor"],0],
      ["El consejo de los expertos es…",["usar siempre usted","imitar el trato que recibes","tutear siempre"],1]
    ]},
  writing:[
    {id:"w1", title:"Tarea 1: carta al director", min:40,
     prompt:"Usted ha escuchado en la radio un debate sobre si las empresas deberían obligar a sus empleados a tratar de usted a todos los clientes. Escriba una carta al director del programa en la que: se presente; diga qué le pareció el debate; exprese su opinión; cuente una experiencia personal; proponga una alternativa.",
     words:[150,180],
     model:"Estimado señor director:\n\nMe llamo Alex y soy un oyente habitual de su programa. Le escribo a raíz del debate que emitieron el pasado martes sobre el uso del usted en la atención al cliente, que me pareció muy interesante.\n\nEn mi opinión, obligar a los empleados a tratar de usted a todos los clientes no tiene mucho sentido. Es cierto que el usted transmite respeto, pero también puede crear distancia, sobre todo con los clientes jóvenes.\n\nLe cuento mi experiencia: cuando llegué a España, un camarero me tuteó desde el primer momento y, lejos de molestarme, me hizo sentir como en casa. En cambio, en un banco me trataron con tanta formalidad que me resultó frío.\n\nPor eso, propondría que las empresas formaran a sus empleados para que adaptaran el trato a cada cliente, en lugar de imponer una norma rígida.\n\nSin otro particular, le saluda atentamente,\n\nAlex"},
    {id:"w2", title:"Tarea 2: artículo de opinión", min:40,
     prompt:"El ayuntamiento de su ciudad propone sustituir las clases presenciales de español para adultos extranjeros por cursos en línea. Escriba un artículo de opinión para un blog local en el que: presente la propuesta; comente los datos de la encuesta; exponga ventajas e inconvenientes; dé su opinión razonada.",
     data:[["Prefieren clases presenciales",58],["Prefieren cursos en línea",27],["Les da igual",15]],
     dataNote:"Practice survey data, invented for this task.",
     words:[150,180]}
  ],
  rubric:[
    ["Adecuación a la tarea","Covers every point of the prompt; right text type and register (usted/tú, opening and closing)."],
    ["Coherencia","Clear paragraphs; connectors such as sin embargo, por un lado, en cambio, por eso; ideas flow."],
    ["Corrección","Accurate grammar (ser/estar, agreement, subjunctive after valuation and wishes) and spelling with accents."],
    ["Alcance","Range of vocabulary and structures: conditionals, relative clauses, B2 connectors, no repetition."]
  ],
  speaking:[
    {h:"Tarea 1: valorar propuestas", time:"6–7 min (monologue 3–4 + conversation 2–3)",
     prompt:"El ayuntamiento quiere ayudar a los extranjeros recién llegados a integrarse. Valore estas propuestas: diga cuáles le parecen mejores y por qué, qué inconvenientes ven y qué añadiría.",
     list:["Clases gratuitas de español en los centros cívicos","Un programa de «parejas lingüísticas» con vecinos","Una oficina de ayuda con trámites en varios idiomas","Visitas guiadas gratuitas por la ciudad","Fiestas de bienvenida en cada barrio","Una aplicación con información práctica"]},
    {h:"Tarea 2: describir una situación", time:"5–6 min",
     prompt:"Imagine una foto: en una fiesta, dos personas acaban de conocerse; una sonríe y extiende la mano, la otra parece algo incómoda. Describa la escena e imagine: quiénes son, qué ha pasado antes, de qué hablan, cómo termina la situación.",
     list:["Puede que sea… / Seguramente es…","Me imagino que acaban de…","Parece que está incómoda porque…","Lo más probable es que…"]},
    {h:"Tarea 3: comentar una encuesta", time:"3–4 min",
     prompt:"Encuesta (datos de práctica): «¿Con quién usa usted el tú?» Compañeros de trabajo 82 % · Su jefe 45 % · Dependientes en tiendas 61 % · Médicos 23 %. Compare sus respuestas con los datos y comente lo que le sorprende.",
     list:["Me llama la atención que + subjuntivo","Coincido con la mayoría en…","A diferencia de los encuestados, yo…","No me extraña que…"]}
  ],
  phrases:[
    ["Opinion","Creo que / Pienso que + indicativo · No creo que + subjuntivo · Desde mi punto de vista…"],
    ["Valuation","Me parece bien / fundamental / injusto que + subjuntivo · Lo mejor sería…"],
    ["Agreement","Estoy (totalmente) de acuerdo con… · Tiene razón, pero… · No lo veo así."],
    ["Hypothesis","Puede que + subjuntivo · A lo mejor + indicativo · Quizás + ambos · Si fuera yo, …"],
    ["Structure","En primer lugar… · Por un lado… por otro… · Además… · En resumen / Para concluir…"]
  ],
  roadmap:[
    {lvl:"A1", months:"1–3", hrs:120, focus:"Sounds, present tense, survival topics. Lessons 1–12."},
    {lvl:"A2", months:"4–6", hrs:130, focus:"Past tenses, daily life, short emails. DELE A2-style tasks for practice."},
    {lvl:"B1", months:"7–11", hrs:190, focus:"Subjunctive core, opinions, longer listening. Mock DELE B1 at month 10."},
    {lvl:"B2", months:"12–16", hrs:190, focus:"Full subjunctive, connectors, timed DELE B2 mocks every 2 weeks."},
    {lvl:"Exam", months:"16–18", hrs:60, focus:"Full mock exams under time; book a DELE session."}
  ]
};
