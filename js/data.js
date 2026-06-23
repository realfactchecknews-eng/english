/* ====== VIOLET · EGE English content ======
   Формат заданий по образцу ФИПИ / Решу ЕГЭ.
   grammar  — задания 12–18 (видо-временные формы, формы слова)
   wordform — задания 19–25 (словообразование)
   vocab    — задания 26–31 (лексика, multiple choice)
   reading  — чтение
*/
const DATA = {

  /* ---------- ГРАММАТИКА: формы слова (12–18) ---------- */
  grammar: {
    title:"Грамматические формы",
    icon:"🧩",
    tag:"Задания 12–18",
    desc:"Преобразуй слово так, чтобы оно грамматически соответствовало тексту: времена, пассив, степени сравнения, множественное число.",
    type:"fill",
    items:[
      {stem:"Last summer we ___ to Italy for two weeks.", word:"GO",
       answer:["went"], rule:"Past Simple — действие в прошлом (last summer). Неправильный глагол go→went."},
      {stem:"By the time the show started, the children ___ already asleep.", word:"FALL",
       answer:["had fallen","had already fallen"], rule:"Past Perfect — действие завершилось ДО другого прошедшего (by the time). had + V3, fall→fallen."},
      {stem:"This is one of the ___ films I have ever seen.", word:"GOOD",
       answer:["best"], rule:"Превосходная степень: good→better→the best (one of the … films)."},
      {stem:"The new bridge ___ next year.", word:"BUILD",
       answer:["will be built"], rule:"Future Simple Passive — мост построят (его строят). will be + V3."},
      {stem:"Look! The kids ___ in the garden right now.", word:"PLAY",
       answer:["are playing"], rule:"Present Continuous — действие сейчас (Look!, right now). am/is/are + Ving."},
      {stem:"She told me she ___ the letter the day before.", word:"WRITE",
       answer:["had written"], rule:"Согласование времён + Past Perfect (the day before). had + written."},
      {stem:"There are three ___ standing near the gate.", word:"WOMAN",
       answer:["women"], rule:"Особое множественное число: woman→women."},
      {stem:"If I ___ you, I would accept the offer.", word:"BE",
       answer:["were"], rule:"Second conditional — нереальное условие. If I were you (сослагательное)."},
      {stem:"The report ___ by the manager at the moment.", word:"CHECK",
       answer:["is being checked"], rule:"Present Continuous Passive (at the moment). is being + V3."},
      {stem:"We ___ in this town since 2015.", word:"LIVE",
       answer:["have lived","have been living"], rule:"Present Perfect — результат к настоящему (since 2015). have + V3."},
    ]
  },

  /* ---------- СЛОВООБРАЗОВАНИЕ (19–25) ---------- */
  wordform: {
    title:"Словообразование",
    icon:"🔤",
    tag:"Задания 19–25",
    desc:"Образуй однокоренное слово нужной части речи с помощью приставок и суффиксов так, чтобы оно подходило по смыслу.",
    type:"fill",
    items:[
      {stem:"The discovery was of great ___ to medicine.", word:"IMPORTANT",
       answer:["importance"], rule:"Нужно существительное: important → importance (-ance)."},
      {stem:"He behaved in a very ___ way and everyone was shocked.", word:"CHILD",
       answer:["childish"], rule:"Прилагательное от child → childish (по-детски, незрело). Суффикс -ish."},
      {stem:"Unfortunately, the experiment was a complete ___.", word:"FAIL",
       answer:["failure"], rule:"Существительное: fail → failure (-ure)."},
      {stem:"The weather here is quite ___ — you never know what to expect.", word:"PREDICT",
       answer:["unpredictable"], rule:"Прилагательное с отрицанием: predict → predictable → unpredictable (un- + -able)."},
      {stem:"She gave a ___ of the new project to the board.", word:"DESCRIBE",
       answer:["description"], rule:"Существительное: describe → description (-ion, b→p)."},
      {stem:"Their ___ to help us was greatly appreciated.", word:"WILLING",
       answer:["willingness"], rule:"Существительное от прилагательного: willing → willingness (-ness)."},
      {stem:"It is ___ to smoke inside the building.", word:"LAW",
       answer:["unlawful","illegal"], rule:"Прилагательное: law → lawful → unlawful (не по закону). un- + -ful."},
      {stem:"The town has grown ___ over the last decade.", word:"RAPID",
       answer:["rapidly"], rule:"Наречие: rapid → rapidly (-ly)."},
      {stem:"He is one of the most ___ writers of his generation.", word:"SUCCESS",
       answer:["successful"], rule:"Прилагательное: success → successful (-ful)."},
      {stem:"There was a slight ___ between the two reports.", word:"DIFFER",
       answer:["difference"], rule:"Существительное: differ → difference (-ence)."},
    ]
  },

  /* ---------- ЛЕКСИКА: multiple choice (26–31) ---------- */
  vocab: {
    title:"Лексика и сочетаемость",
    icon:"🎯",
    tag:"Задания 26–31",
    desc:"Выбери слово, которое подходит по смыслу и сочетаемости. Здесь проверяются устойчивые выражения, фразовые глаголы и синонимы.",
    type:"choice",
    items:[
      {stem:"Scientists are trying to ___ a solution to the problem.", options:["find","make","do","get"], answer:0,
       rule:"find a solution — устойчивое сочетание (найти решение). make/do/get здесь не сочетаются."},
      {stem:"You should ___ attention to the road signs.", options:["pay","give","make","take"], answer:0,
       rule:"pay attention — фиксированное выражение «обращать внимание»."},
      {stem:"The plane ___ off exactly on time.", options:["took","got","made","went"], answer:0,
       rule:"take off — фразовый глагол «взлетать»."},
      {stem:"I completely ___ with your point of view.", options:["agree","accept","approve","admit"], answer:0,
       rule:"agree with — согласиться с (мнением). approve of, но не with."},
      {stem:"Could you ___ me a favour and close the window?", options:["do","make","give","take"], answer:0,
       rule:"do somebody a favour — оказать услугу."},
      {stem:"The company decided to ___ a new advertising campaign.", options:["launch","open","start up","raise"], answer:0,
       rule:"launch a campaign — запустить кампанию (устойчивое сочетание)."},
      {stem:"He was ___ of stealing the money but proved innocent.", options:["accused","blamed","charged","suspected"], answer:0,
       rule:"accused OF + -ing/noun. blame for, charge with — другие предлоги."},
      {stem:"Please ___ in this form and sign at the bottom.", options:["fill","write","put","do"], answer:0,
       rule:"fill in a form — заполнить бланк (фразовый глагол)."},
      {stem:"The noise next door prevented me ___ sleeping.", options:["from","of","to","at"], answer:0,
       rule:"prevent somebody FROM doing — помешать что-то делать."},
      {stem:"She has a real ___ for languages — she speaks five.", options:["talent","skill","ability","habit"], answer:0,
       rule:"a talent for — природный дар. skill at, ability to — другая сочетаемость."},
    ]
  },

  /* ---------- ЧТЕНИЕ ---------- */
  reading: {
    title:"Чтение",
    icon:"📖",
    tag:"Задания 10–11",
    desc:"Прочитай текст и заполни пропуски подходящими фрагментами (формат «вставь часть предложения»).",
    type:"reading",
    text:[
      "Many people believe that learning a foreign language as an adult is almost impossible. However, recent research suggests that this idea (A)___. Adults actually have several advantages: they understand grammar consciously and (B)___ from their own experience.",
      "The real obstacle is not age but motivation. People who study a language because they (C)___ tend to give up quickly. In contrast, learners with a clear personal goal — a job, an exam, or travel — (D)___ much faster, because every lesson feels meaningful to them."
    ],
    gaps:[
      {id:"A", options:["is far from true","has been proven","makes them tired","stops their progress"], answer:0,
       rule:"is far from true — «далеко от правды». Логика: идея опровергается (However)."},
      {id:"B", options:["can learn","cannot benefit","are forced","forget grammar"], answer:0,
       rule:"can learn from experience — продолжение перечисления преимуществ взрослых."},
      {id:"C", options:["have to rather than want to","love every minute","know the culture","travel a lot"], answer:0,
       rule:"have to rather than want to — учат по принуждению → быстро бросают."},
      {id:"D", options:["make progress","lose interest","stop learning","waste time"], answer:0,
       rule:"make progress much faster — контраст (In contrast) с теми, кто бросает."},
    ]
  },

  /* ---------- ИНФО-РАЗДЕЛЫ (письмо/говорение/аудирование) ---------- */
  writing: {
    title:"Письмо",
    icon:"✍️",
    tag:"Задания 37–38",
    desc:"Личное письмо (email) и развёрнутое высказывание с элементами рассуждения (opinion essay).",
  },
  speaking: {
    title:"Говорение",
    icon:"🎙️",
    tag:"Задания 1–4 (устн.)",
    desc:"Чтение вслух, вопросы по объявлению, описание фото и сравнение двух фотографий.",
  },
  listening: {
    title:"Аудирование",
    icon:"🎧",
    tag:"Задания 1–9",
    desc:"Стратегии для соответствия утверждений, True/False/Not stated и выбора ответа.",
  },
  irregular: {
    title:"Неправильные глаголы",
    icon:"⚡",
    tag:"Тренажёр",
    desc:"Быстрый флеш-тренажёр базовых неправильных глаголов: infinitive → Past Simple → Past Participle.",
  }
};

/* Неправильные глаголы для тренажёра */
const IRREGULAR = [
  ["be","was / were","been"],["begin","began","begun"],["break","broke","broken"],
  ["bring","brought","brought"],["build","built","built"],["buy","bought","bought"],
  ["catch","caught","caught"],["choose","chose","chosen"],["come","came","come"],
  ["do","did","done"],["draw","drew","drawn"],["drink","drank","drunk"],
  ["drive","drove","driven"],["eat","ate","eaten"],["fall","fell","fallen"],
  ["feel","felt","felt"],["find","found","found"],["fly","flew","flown"],
  ["forget","forgot","forgotten"],["get","got","got / gotten"],["give","gave","given"],
  ["go","went","gone"],["grow","grew","grown"],["have","had","had"],
  ["know","knew","known"],["leave","left","left"],["lose","lost","lost"],
  ["make","made","made"],["meet","met","met"],["pay","paid","paid"],
  ["read","read","read"],["ride","rode","ridden"],["run","ran","run"],
  ["say","said","said"],["see","saw","seen"],["sell","sold","sold"],
  ["send","sent","sent"],["sing","sang","sung"],["speak","spoke","spoken"],
  ["swim","swam","swum"],["take","took","taken"],["teach","taught","taught"],
  ["tell","told","told"],["think","thought","thought"],["throw","threw","thrown"],
  ["understand","understood","understood"],["wear","wore","worn"],["write","wrote","written"]
];

/* Письмо — шаблоны */
const WRITING = {
  email:{
    title:"Задание 37 · Личное письмо (email)",
    intro:"Отвечаешь другу по переписке. Объём 100–140 слов. Нужно ответить на 3 вопроса и задать 3 своих по указанной теме.",
    checklist:["Обращение: Dear + имя,","Благодарность за письмо + ссылка на прошлый контакт","Ответы на 3 вопроса друга","3 своих вопроса по заданной теме","Завершающая фраза + надежда на скорый ответ","Подпись: Best wishes, / Your name"],
    template:`Dear Mike,

Thanks a lot for your letter. I was really glad to hear from you again!
Sorry I haven't written for so long — I've been busy with my exams.

You asked me about ... . Well, ...
As for ..., I think ...
Speaking of ..., I usually ...

By the way, I'd love to know more about your trip. Where are you going? Who are you travelling with? How long will you stay there?

Anyway, I have to go now — my mum is calling me.
Hope to hear from you soon.

Best wishes,
Alex`,
    phrases:["Thanks a lot for your letter","I was glad to hear from you","Sorry I haven't written for so long","You asked me about…","As for…","By the way","Anyway, I've got to go","Write back soon","Best wishes"]
  },
  essay:{
    title:"Задание 38 · Развёрнутое высказывание (opinion essay)",
    intro:"Эссе-рассуждение «своё мнение». Объём 200–250 слов. Структура из 5 абзацев. Используй формальный стиль.",
    checklist:["§1 Вступление: перефразируй тему + обозначь, что есть разные мнения","§2 Твоё мнение + 2–3 аргумента с примерами","§3 Противоположное мнение + 1–2 аргумента","§4 Почему ты не согласен с противоположным мнением","§5 Вывод: повтори своё мнение другими словами"],
    template:`Nowadays many people argue whether ... . While some believe that ..., others are convinced that ... . In this essay I will express my point of view on this issue.

In my opinion, ... . Firstly, ... . For example, ... . Moreover, ... .

However, some people think otherwise. They claim that ... . They also point out that ... .

Nevertheless, I cannot agree with this opinion. ... . That is why their argument does not seem convincing to me.

To sum up, despite different views, I firmly believe that ... . People should ... .`,
    phrases:["Nowadays many people argue whether…","In my opinion / From my point of view","Firstly, … Secondly, … Moreover…","For instance / For example","However, some people think otherwise","Nevertheless, I cannot agree","To sum up / In conclusion","I firmly believe that…"]
  }
};
