import React from 'react';
import { 
  Zap, 
  Clock, 
  Target, 
  MessageSquare, 
  ShieldCheck, 
  XCircle, 
  CheckCircle2, 
  Sparkles, 
  Flame,
  Brain,
  FileCheck2,
  Headphones
} from 'lucide-react';

export const Methodology: React.FC = () => {
  const pillars = [
    {
      icon: Target,
      tag: 'Пилон 1',
      title: 'Калибровка по дескрипторам экзаменатора',
      desc: 'Мы не учим «общий английский». Вы тренируете ровно те 4 критерия, за которые официальный экзаменатор ставит 7.5+: Task Response, Cohesion, Lexical Resource и Grammatical Accuracy.',
      badge: '0% лишней информации',
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10'
    },
    {
      icon: MessageSquare,
      tag: 'Пилон 2',
      title: 'Аудио-разбор ошибок за 24 часа',
      desc: 'На обычных курсах эссе проверяют раз в неделю. У нас вы отправляете текст или аудио ежедневно и получаете 5-минутный войс от экзаменатора с разбором каждого слова и произношения.',
      badge: 'Скорость обратной связи',
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10'
    },
    {
      icon: FileCheck2,
      tag: 'Пилон 3',
      title: 'Матрица шаблонов Writing 7.5+',
      desc: 'Вам больше не нужно мучительно думать над введением и связками. Вы получаете проверенные структуры для 5 типов эссе, которые гарантируют балл 7.5+ по логике и связности.',
      badge: 'Экономия 15 мин на тесте',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10'
    },
    {
      icon: Headphones,
      tag: 'Пилон 4',
      title: 'Стресс-симуляции экзамена 1-на-1',
      desc: 'Каждую субботу вы проходите полный компьютерный mock-тест в условиях реального экзаменационного тайминга. На реальный тест вы приходите с абсолютным хладнокровием.',
      badge: 'Снятие ступора на Speaking',
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10'
    }
  ];

  return (
    <section id="methodology" className="py-20 md:py-28 bg-slate-950 border-t border-slate-800/80 relative">
      {/* Glow */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold tracking-wide">
            <Zap className="w-3.5 h-3.5" /> СПРИНТ-ИНЖЕНЕРИЯ ОБУЧЕНИЯ
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight">
            Почему мы готовим к 7.0–8.0{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              в 2.5 раза быстрее?
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Большинство языковых школ затягивают процесс на 9–12 месяцев. Мы устранили всю «воду» и создали концентрированную систему быстрых итераций.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-xl ${p.bgColor} ${p.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono uppercase text-slate-400 font-bold bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      {p.tag}
                    </span>
                  </div>

                  <h3 className="font-bold text-white text-base leading-snug group-hover:text-cyan-300 transition-colors">
                    {p.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {p.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80">
                  <span className="text-[11px] font-mono font-bold text-cyan-400 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> {p.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Side by Side Comparison Matrix Table */}
        <div className="bg-slate-900/90 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl backdrop-blur-xl">
          
          <div className="p-6 md:p-8 border-b border-slate-800 bg-oxford-950/80 flex items-center justify-between">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Сравнение подходов к подготовке
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Где вы теряете месяцы и деньги, и почему спринты дают прорыв за недели
              </p>
            </div>
            <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
              +1.5 балла за 7 недель
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800">
            
            {/* Left: Traditional Courses */}
            <div className="p-6 md:p-8 space-y-6 bg-slate-950/40">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center text-red-400">
                  <XCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">Обычные курсы и репетиторы</h4>
                  <p className="text-xs text-slate-400">Срок: 8–12 месяцев • Результат: 6.0–6.5</p>
                </div>
              </div>

              <ul className="space-y-4 text-xs sm:text-sm text-slate-400">
                <li className="flex items-start gap-3">
                  <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Изучение общей грамматики:</strong> месяцы уходят на разбор тем, которые не повышают балл на тесте.</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Редкая проверка эссе:</strong> сочинения проверяют раз в неделю простым исправлением ошибок без критериев.</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Абстрактный Speaking:</strong> свободные разговоры на общие темы без симуляции формата Part 2 и Part 3.</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Нет гарантии результата:</strong> в случае несдачи курсы просто предлагают докупить ещё 3 месяца.</span>
                </li>
              </ul>
            </div>

            {/* Right: Velox Sprint Engine */}
            <div className="p-6 md:p-8 space-y-6 bg-gradient-to-b from-blue-950/20 to-transparent">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">Спринт-система VELOX IELTS</h4>
                  <p className="text-xs text-emerald-400 font-mono font-bold">Срок: 6–8 недель • Результат: 7.0–8.0</p>
                </div>
              </div>

              <ul className="space-y-4 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Хирургическая точность:</strong> отработка только дескрипторов 7.5+ (C1 collocations, complex syntax, cohesive devices).</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Ежедневный фидбек за 24 часа:</strong> голосовой и текстовый разбор каждого эссе и аудио-ответа действующим экзаменатором.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Тренажёр стресса и пауз:</strong> спикинг-сессии 1-на-1 с таймером и моделированием каверзных вопросов экзаменатора.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Официальная гарантия в договоре:</strong> бесплатный повторный курс или возврат средств при невыполнении цели.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
