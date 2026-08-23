export interface StudentScore {
  id: string;
  name: string;
  age: number;
  city: string;
  avatar: string;
  role: string;
  targetGoal: string;
  module: 'Academic' | 'General Training';
  initialScore: number;
  finalScore: number;
  durationWeeks: number;
  examDate: string;
  trfNumber: string; // Test Report Form Number
  subScores: {
    listening: number;
    reading: number;
    writing: number;
    speaking: number;
  };
  highlightQuote: string;
  fullStory: string;
  keyStrategyUsed: string;
  speakingTopic: string;
  writingTopic: string;
  essayFeedback: {
    beforeSentence: string;
    beforeBand: string;
    afterSentence: string;
    afterBand: string;
    improvementExplanation: string;
  };
  audioDuration: string;
}

export const STUDENTS_DATA: StudentScore[] = [
  {
    id: 'student-1',
    name: 'Александр Морозов',
    age: 26,
    city: 'Алматы / Москва',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'Senior Frontend Engineer',
    targetGoal: 'Релокация в Нидерланды (Booking.com)',
    module: 'General Training',
    initialScore: 5.5,
    finalScore: 7.5,
    durationWeeks: 7,
    examDate: 'Февраль 2026',
    trfNumber: '25KZ004182MORA711G',
    subScores: {
      listening: 8.5,
      reading: 8.0,
      writing: 7.0,
      speaking: 7.5
    },
    highlightQuote: 'Сдал на 7.5 за 7 недель! Главный инсайт — перестать зубрить редкие идиомы и научиться бить точно в дескрипторы экзаменаторов.',
    fullStory: 'Мне нужен был балл не ниже 7.0 для рабочей визы Knowledge Migrant. Готовился сам полгода и застрял на 5.5 (особенно Writing и Speaking). В Velox меня заставили писать эссе по четким фреймворкам и каждый день проводили 15-минутные экспресс-спикинги под запись. Результат превзошел ожидания на полбалла!',
    keyStrategyUsed: 'Task 2 Structure Matrix + Daily 15-min Speaking Drills',
    speakingTopic: 'Part 3: The impact of automation on future workplaces',
    writingTopic: 'Some people think technology makes us more isolated. Discuss both views.',
    essayFeedback: {
      beforeSentence: 'Technology is very good because people can chat online and do many things without going out.',
      beforeBand: 'Band 5.5 (Simple lexis, repetitive syntax)',
      afterSentence: 'Technological advancements have significantly mitigated geographical barriers, fostering seamless cross-border collaboration and real-time connectivity.',
      afterBand: 'Band 7.5+ (Precise academic vocabulary, complex compound clause)',
      improvementExplanation: 'Замена примитивных связок на академическую лексику C1 (mitigated barriers, cross-border collaboration) и четкую логическую аргументацию.'
    },
    audioDuration: '0:48'
  },
  {
    id: 'student-2',
    name: 'Камилла Саттарова',
    age: 22,
    city: 'Ташкент / Лондон',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    role: 'Студентка бакалавриата',
    targetGoal: 'Магистратура в UCL (University College London)',
    module: 'Academic',
    initialScore: 6.0,
    finalScore: 8.0,
    durationWeeks: 8,
    examDate: 'Январь 2026',
    trfNumber: '26UZ001928SATK801A',
    subScores: {
      listening: 9.0,
      reading: 8.5,
      writing: 7.5,
      speaking: 7.5
    },
    highlightQuote: 'Получила Band 8.0 и оффер с полной стипендией! Listening сдала на абсолютный максимум 9.0.',
    fullStory: 'Для поступления на LLM в UCL требовалось не менее 7.5 overall и минимум 7.0 по каждому разделу. До Velox мой Writing не поднимался выше 6.0. Экзаменатор школы разобрал мои ошибки за 2 дня и показал, как раскрывать критерий Task Achievement на 8 баллов.',
    keyStrategyUsed: 'Academic Cohesion Mapping + Intensive Speed-Reading Scanning',
    speakingTopic: 'Part 2: Describe an international law case that influenced society',
    writingTopic: 'Is punishment or rehabilitation more effective in reducing crime?',
    essayFeedback: {
      beforeSentence: 'I think putting criminals in jail is not working well and we should teach them new skills.',
      beforeBand: 'Band 6.0 (Underdeveloped idea, informal tone)',
      afterSentence: 'While punitive incarceration serves as a deterrent, rehabilitative frameworks demonstrably yield lower recidivism rates by addressing the socioeconomic root causes.',
      afterBand: 'Band 8.0 (Sophisticated academic register, nuanced stance, zero ambiguity)',
      improvementExplanation: 'Использование терминов детерренса и рецидивизма, параллельных грамматических конструкций и академической точности.'
    },
    audioDuration: '1:12'
  },
  {
    id: 'student-3',
    name: 'Тимур Ибрагимов',
    age: 29,
    city: 'Астана / Ванкувер',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    role: 'Product Manager',
    targetGoal: 'Иммиграция в Канаду (Express Entry CLB 9/10)',
    module: 'General Training',
    initialScore: 6.0,
    finalScore: 7.5,
    durationWeeks: 6,
    examDate: 'Март 2026',
    trfNumber: '26KZ009384IBRT751G',
    subScores: {
      listening: 8.5,
      reading: 7.5,
      writing: 7.0,
      speaking: 7.5
    },
    highlightQuote: '6 недель спринта дали максимальные баллы для Express Entry (CLB 10). Сдал ровно за неделю до дедлайна пула кандидатов!',
    fullStory: 'Каждый балл в IELTS для Express Entry стоит десятков баллов CRS. Если бы я сдал на 6.5, шансов бы не было. Мы занимались по 4 раза в неделю в режиме спринта, моделируя стресс реального теста.',
    keyStrategyUsed: 'Audio Distractor Traps Training + Fast-Paced Task 1 Formal Letter templates',
    speakingTopic: 'Part 3: How consumer habits have evolved over the last decade',
    writingTopic: 'Letter to a city council requesting improved cycling infrastructure.',
    essayFeedback: {
      beforeSentence: 'Please build more bike roads because it is very dangerous to ride next to fast cars.',
      beforeBand: 'Band 6.0 (Informal tone, simple syntax)',
      afterSentence: 'I am writing to formally urge the municipal council to allocate municipal resources toward dedicated, barrier-separated cycling corridors.',
      afterBand: 'Band 7.5 (Polite formal letter conventions, high-level collocation choice)',
      improvementExplanation: 'Соблюдение официального тона для General Task 1, точные коллокации (barrier-separated corridors, allocate municipal resources).'
    },
    audioDuration: '0:55'
  },
  {
    id: 'student-4',
    name: 'Елена Васильева',
    age: 24,
    city: 'Минск / Мюнхен',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    role: 'Биотехнолог',
    targetGoal: 'Магистратура в TUM (Technical University of Munich)',
    module: 'Academic',
    initialScore: 5.5,
    finalScore: 7.0,
    durationWeeks: 6,
    examDate: 'Февраль 2026',
    trfNumber: '26BY003182VASE701A',
    subScores: {
      listening: 7.5,
      reading: 7.5,
      writing: 6.5,
      speaking: 7.0
    },
    highlightQuote: 'С 5.5 до 7.0 всего за 6 недель! В других школах мне обещали такой прогресс минимум за 8-10 месяцев.',
    fullStory: 'У меня оставалось всего 1.5 месяца до закрытия подачи документов в TUM. В Velox мне не давали учить лишние темы грамматики: мы сразу сфокусировались на моих критических ошибках в Reading True/False/Not Given и Speaking Part 2.',
    keyStrategyUsed: 'Reading Keyword Paraphrasing Decoder + Speaking Fluency Framework',
    speakingTopic: 'Part 2: Describe a scientific discovery that fascinated you',
    writingTopic: 'Should governments invest in space exploration or public healthcare?',
    essayFeedback: {
      beforeSentence: 'Space exploration is very expensive and sick people need hospitals more.',
      beforeBand: 'Band 5.5 (Superficial reasoning, basic connectors)',
      afterSentence: 'While astrophysics research yields long-term technological spillovers, immediate fiscal priority should inevitably be directed towards universal healthcare infrastructure.',
      afterBand: 'Band 7.5 (Subtle concession clause, advanced thematic lexis)',
      improvementExplanation: 'Использование уступительного придаточного предложения (While...) и четкой академической позиции.'
    },
    audioDuration: '0:50'
  },
  {
    id: 'student-5',
    name: 'Данияр Жумабеков',
    age: 27,
    city: 'Астана / Сингапур',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    role: 'Financial Analyst',
    targetGoal: 'NUS MBA (National University of Singapore)',
    module: 'Academic',
    initialScore: 6.5,
    finalScore: 8.0,
    durationWeeks: 7,
    examDate: 'Декабрь 2025',
    trfNumber: '25KZ008471ZHUD801A',
    subScores: {
      listening: 8.5,
      reading: 8.5,
      writing: 7.5,
      speaking: 8.0
    },
    highlightQuote: 'Band 8.0 с первой попытки! Преподаватели — действующие экзаменаторы, которые знают тест до миллиметра.',
    fullStory: 'Для топовой бизнес-школы NUS требовался идеальный профиль. У меня был хороший английский, но на пробниках я терял баллы из-за ловушек в Listening Section 4 и нехватки времени на Academic Task 1. Система Velox научила меня экономить до 8 минут на графиках.',
    keyStrategyUsed: 'Academic Task 1 Data Synthesizer + Native Idiomatic Collocations',
    speakingTopic: 'Part 3: Global financial market integration and risk contagion',
    writingTopic: 'Analyzing line graphs showing global energy transition trends (1990-2025).',
    essayFeedback: {
      beforeSentence: 'The line of solar energy went up very fast from 2010 to 2025.',
      beforeBand: 'Band 6.0 (Generic vocabulary, lacking synthesis)',
      afterSentence: 'Solar energy generation witnessed an exponential surge, outpacing fossil fuel reliance and culminating in a historic peak by 2025.',
      afterBand: 'Band 8.5 (Precise trend description, varied grammatical structures)',
      improvementExplanation: 'Точное описание динамики данных вместо простых глаголов (witnessed an exponential surge, outpacing, culminating).'
    },
    audioDuration: '1:05'
  },
  {
    id: 'student-6',
    name: 'Мадина Алиева',
    age: 23,
    city: 'Баку / Милан',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'Архитектор',
    targetGoal: 'Politecnico di Milano (Магистратура)',
    module: 'Academic',
    initialScore: 5.5,
    finalScore: 7.5,
    durationWeeks: 8,
    examDate: 'Февраль 2026',
    trfNumber: '26AZ004921ALIM751A',
    subScores: {
      listening: 8.0,
      reading: 7.5,
      writing: 7.0,
      speaking: 7.5
    },
    highlightQuote: 'Перепрыгнула с 5.5 на 7.5 за 2 месяца! Мои эссе проверяли с поминутным аудио-разбором каждого предложения.',
    fullStory: 'Самым ценным была обратная связь: каждый день я отправляла одно эссе и одну запись речи. На следующее утро у меня был подробный 5-минутный войс от экзаменатора с исправлениями произношения, грамматики и логики.',
    keyStrategyUsed: 'Voice-Feedback Loop + Lexical Resource Booster',
    speakingTopic: 'Part 2: Describe a modern building that blends sustainability and heritage',
    writingTopic: 'Preserving historic buildings vs modern urban development.',
    essayFeedback: {
      beforeSentence: 'Old buildings are nice and beautiful so we must not destroy them for new offices.',
      beforeBand: 'Band 5.5 (Emotional, non-academic style)',
      afterSentence: 'Preserving architectural heritage is vital for cultural continuity, provided historical facades are harmoniously integrated into modern urban infrastructure.',
      afterBand: 'Band 7.5 (Sophisticated condition clause, high-level vocabulary)',
      improvementExplanation: 'Исключение разговорных слов (nice, beautiful), применение академической терминологии (architectural heritage, cultural continuity, integrated facades).'
    },
    audioDuration: '0:58'
  }
];

export const SUCCESS_METRICS = {
  averageScore: 7.4,
  firstTimePassRate: '87.4%',
  averageWeeksToTarget: '7.8 недель',
  totalStudentsTrained: '2,480+',
  highestScoreAchieved: '8.5 Band',
  testsPassedThisMonth: 48
};
