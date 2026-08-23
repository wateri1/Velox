export interface CoursePlan {
  id: string;
  badge: string;
  name: string;
  tagline: string;
  targetBand: string;
  duration: string;
  intensity: string;
  isPopular?: boolean;
  price: string;
  oldPrice: string;
  pricePerMonth?: string;
  features: string[];
  guaranteeText: string;
  mockTestsCount: number;
  suitableFor: string;
}

export const COURSES_DATA: CoursePlan[] = [
  {
    id: 'sprint-70',
    badge: 'Самый быстрый старт',
    name: 'IELTS Sprint 7.0+',
    tagline: 'Интенсивный прорыв на балл 7.0–7.5 за 6–8 недель',
    targetBand: '7.0 – 7.5',
    duration: '6 – 8 недель',
    intensity: '3 занятия в неделю + ежедневные мини-задания',
    isPopular: true,
    price: '195 000 ₸',
    oldPrice: '260 000 ₸',
    pricePerMonth: 'от 65 000 ₸/мес в рассрочку',
    features: [
      'Полный аудит стартового уровня с персональным планом',
      '24 живых интерактивных урока с Senior-тренером (IELTS 8.5+)',
      'Ежедневная проверка эссе и Speaking с аудио-разбором (до 24 часов)',
      'Банк готовых проверенных шаблонов для Writing Task 1 & 2 на 7.5+',
      '6 полных компьютерных симуляций экзамена в реальном тайминге',
      'Закрытый чат поддержки с куратором-экзаменатором 7 дней в неделю'
    ],
    guaranteeText: 'Гарантия +1.0–1.5 балла к текущему уровню или бесплатный повторный курс',
    mockTestsCount: 6,
    suitableFor: 'Для тех, у кого уровень B1–B2 и нужно срочно сдать тест для визы или университета'
  },
  {
    id: 'vip-mastery',
    badge: 'Премиум & Максимум',
    name: 'VIP IELTS 7.5–8.5 Mastery',
    tagline: 'Персональная подготовка 1-на-1 с действующим экзаменатором',
    targetBand: '7.5 – 8.5',
    duration: '8 – 10 недель',
    intensity: 'Индивидуальный график + персональный ментор',
    price: '375 000 ₸',
    oldPrice: '490 000 ₸',
    pricePerMonth: 'от 125 000 ₸/мес в рассрочку',
    features: [
      'Все занятия 1-на-1 с официальным сертифицированным экзаменатором',
      'Неограниченная проверка Writing (Task 1 & Task 2) с разбором каждого слова',
      'Индивидуальные симуляции Speaking по видеосвязи с анализом мимики и пауз',
      'Персональная база C1/C2 лексики под вашу профессиональную сферу',
      '10 официальных mock-тестов с подробным отчетом по дескрипторам',
      'Прямой контакт с ведущим экспертом в мессенджере 24/7'
    ],
    guaranteeText: 'Юридическая гарантия сдачи на 7.5+ либо полный возврат оплаты',
    mockTestsCount: 10,
    suitableFor: 'Для топовых вузов (Ivy League, Oxbridge, NUS) и кандидатов на иммиграцию с высокими требованиями'
  },
  {
    id: 'booster-ws',
    badge: 'Целевой бустер',
    name: 'Writing & Speaking Bootcamp',
    tagline: 'Устранение «провисания» самых сложных модулей за 4 недели',
    targetBand: '7.0 – 7.5',
    duration: '4 недели',
    intensity: 'Интенсивная практика каждый день',
    price: '125 000 ₸',
    oldPrice: '170 000 ₸',
    pricePerMonth: 'от 41 500 ₸/мес в рассрочку',
    features: [
      '16 целевых воркшопов по сложным типам эссе (Agree/Disagree, Two-Part, etc.)',
      '20 проверенных эссе с построчной коррекцией грамматики и связности',
      'Тренажёр стрессоустойчивости для Speaking Part 2 и Part 3',
      'Спецкурс по сложным грамматическим структурам (Inversions, Mixed Conditionals)',
      '4 диагностических мини-теста Writing & Speaking',
      'Доступ к закрытой библиотеке эссе на Band 8.0-9.0'
    ],
    guaranteeText: 'Гарантированный рост Writing и Speaking минимум на +1.0 балл',
    mockTestsCount: 4,
    suitableFor: 'Для тех, у кого Listening и Reading уже 7.0+, но Writing или Speaking застряли на 5.5-6.0'
  }
];
