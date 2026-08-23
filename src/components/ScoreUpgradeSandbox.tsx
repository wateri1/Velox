import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, AlertTriangle, HelpCircle, Layers, Lightbulb } from 'lucide-react';

interface UpgradeExample {
  id: string;
  category: string;
  title: string;
  taskPrompt: string;
  band6Answer: {
    text: string;
    flaws: string[];
    lexicalScore: '6.0';
    cohesionScore: '6.0';
  };
  band75Answer: {
    text: string;
    upgrades: string[];
    lexicalScore: '7.5 – 8.0';
    cohesionScore: '8.0';
  };
  keyTakeaway: string;
}

const UPGRADE_EXAMPLES: UpgradeExample[] = [
  {
    id: 'writing-task-2',
    category: 'Writing Task 2',
    title: 'Аргументация в эссе: Общество и технологии',
    taskPrompt: 'Some people argue that technological development leads to increased social isolation. To what extent do you agree or disagree?',
    band6Answer: {
      text: 'In modern world, many people use smart phones all day. I think technology makes people isolated because they do not talk to each other in real life. For example, in cafes young people just look at screens and ignore their friends. This is bad for social life.',
      flaws: [
        'Примитивная разговорная лексика ("smart phones all day", "bad for social life")',
        'Повторяющиеся простые предложения ("I think...", "This is...")',
        'Поверхностная аргументация без академического анализа'
      ],
      lexicalScore: '6.0',
      cohesionScore: '6.0'
    },
    band75Answer: {
      text: 'While the ubiquity of digital devices is frequently cited as a catalyst for interpersonal detachment, I contend that technology primarily transforms, rather than diminishes, communicative dynamics. For instance, rather than fostering isolation, instant communication platforms facilitate unprecedented cross-border intellectual and emotional connectivity.',
      upgrades: [
        'Академическая лексика C1/C2 ("ubiquity of digital devices", "catalyst for interpersonal detachment", "cross-border connectivity")',
        'Сложноподчиненные уступительные конструкции ("While the ubiquity... I contend that...")',
        'Глубокая структурированная аргументация по дескриптору Task Response на 8.0'
      ],
      lexicalScore: '7.5 – 8.0',
      cohesionScore: '8.0'
    },
    keyTakeaway: 'Экзаменатор оценивает не длину текста, а точность академических терминов и способность выразить нюансы мысли без примитивных штампов.'
  },
  {
    id: 'speaking-part-3',
    category: 'Speaking Part 3',
    title: 'Абстрактная дискуссия: Экология и урбанистика',
    taskPrompt: 'Examiner: How do you think city planning will change in the next twenty years to combat climate change?',
    band6Answer: {
      text: 'Well, I think governments will plant more trees and make more parks. Also, they will ban dirty cars and make everyone drive electric cars because global warming is very dangerous for all of us.',
      flaws: [
        'Шаблонные соединители ("Well, I think", "Also, they will...")',
        'Детский вокабуляр ("dirty cars", "very dangerous for all of us")',
        'Монотонная интонация и отсутствие диапазона времен'
      ],
      lexicalScore: '6.0',
      cohesionScore: '6.0'
    },
    band75Answer: {
      text: 'Urban development will inevitably undergo a paradigm shift toward regenerative architecture. In all likelihood, municipal authorities will mandate zero-emission public transit networks and incentivize vertical greening, effectively mitigating the urban heat island effect.',
      upgrades: [
        'Идиоматическая гибкость и терминология ("paradigm shift", "regenerative architecture", "urban heat island effect")',
        'Маркеры модальности и вероятности ("will inevitably undergo", "in all likelihood")',
        'Беглая связность и естественный ритм ответа уровня C1'
      ],
      lexicalScore: '7.5 – 8.0',
      cohesionScore: '8.0'
    },
    keyTakeaway: 'В Speaking Part 3 на балл 7.5+ необходимо уходить от личного опыта ("I like trees") к обобщенному анализу тенденций и социально-экономических явлений.'
  },
  {
    id: 'writing-task-1',
    category: 'Writing Task 1',
    title: 'Academic Graph Overview: Динамика и тренды',
    taskPrompt: 'Summarise the information by selecting and reporting the main features of the energy consumption chart (2000–2025).',
    band6Answer: {
      text: 'The graph shows how much energy was used. First, oil was the highest in 2000. Then solar energy went up very fast. Wind energy also increased. Coal went down to the lowest point in 2025.',
      flaws: [
        'Отсутствие синопсиса (Overview) — невозможно получить выше 5.5 за Task Achievement',
        'Простые глаголы движения ("went up very fast", "went down")',
        'Список фактов вместо синтеза данных'
      ],
      lexicalScore: '6.0',
      cohesionScore: '6.0'
    },
    band75Answer: {
      text: 'Overall, the period was characterized by a dramatic transition toward renewable sources, with solar and wind energy witnessing exponential growth, while fossil fuel reliance experienced a steady contraction over the 25-year timeline.',
      upgrades: [
        'Идеальный 2-факторный Overview для высшего балла по Task Achievement',
        'Разнообразие глаголов динамики ("witnessing exponential growth", "experienced a steady contraction")',
        'Синтез трендов в одном выверенном предложении'
      ],
      lexicalScore: '7.5 – 8.0',
      cohesionScore: '8.0'
    },
    keyTakeaway: 'Написание правильного Overview в Task 1 по нашему шаблону поднимает балл за весь раздел с 5.5 до 7.5 за 2 дня практики.'
  }
];

export const ScoreUpgradeSandbox: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(UPGRADE_EXAMPLES[0].id);

  const currentExample = UPGRADE_EXAMPLES.find((ex) => ex.id === activeTab) || UPGRADE_EXAMPLES[0];

  return (
    <section id="sandbox" className="py-20 md:py-28 bg-slate-950 border-t border-slate-800/80 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" /> АНАТОМИЯ РОСТА БАЛЛА
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight">
            Интерактивный тренажер:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Band 6.0 vs Band 7.5+
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Посмотрите, как за счет точной замены лексики, синтаксических инверсий и дескрипторов экзаменатора обычный ответ превращается в проходной балл для Oxford и Express Entry.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8">
          {UPGRADE_EXAMPLES.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                activeTab === item.id
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-glow-blue'
                  : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>{item.category}</span>
            </button>
          ))}
        </div>

        {/* Sandbox Board */}
        <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-6 md:p-8 shadow-2xl backdrop-blur-xl space-y-6">
          
          {/* Exam Prompt Header */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div>
              <div className="text-[10px] uppercase font-mono font-bold text-cyan-400">Тема задания экзаменатора:</div>
              <p className="text-sm font-semibold text-white mt-0.5">{currentExample.taskPrompt}</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono font-bold shrink-0">
              {currentExample.title}
            </span>
          </div>

          {/* Side by Side Comparison Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Left: Band 6.0 */}
            <div className="rounded-2xl bg-slate-950/90 border border-red-900/30 p-6 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                    <span className="font-bold text-white text-base">Типичный ответ на Band 6.0</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded font-mono font-bold text-xs bg-red-950/60 text-red-400 border border-red-800/40">
                    Band 6.0
                  </span>
                </div>

                {/* Sample Text */}
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 font-mono text-xs leading-relaxed italic">
                  "{currentExample.band6Answer.text}"
                </div>

                {/* Flaws List */}
                <div className="mt-4 space-y-2">
                  <div className="text-[11px] font-bold text-red-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Почему экзаменатор снижает балл:
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-400">
                    {currentExample.band6Answer.flaws.map((flaw, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-red-400 shrink-0 font-mono">✕</span>
                        <span>{flaw}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Score Badges */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Lexical Resource: <strong className="text-red-400">6.0</strong></span>
                <span>Cohesion: <strong className="text-red-400">6.0</strong></span>
              </div>
            </div>

            {/* Right: Band 7.5 - 8.0 */}
            <div className="rounded-2xl bg-gradient-to-b from-blue-950/40 to-slate-950/90 border border-cyan-500/40 p-6 flex flex-col justify-between space-y-5 shadow-glow-cyan">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="font-bold text-white text-base">Прокачанный ответ Velox на 7.5–8.0</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded font-mono font-black text-xs bg-amber-500 text-slate-950 shadow-glow-gold">
                    Band 7.5 – 8.0
                  </span>
                </div>

                {/* Sample Text with Highlight */}
                <div className="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-cyan-100 font-mono text-xs leading-relaxed">
                  "{currentExample.band75Answer.text}"
                </div>

                {/* Upgrades List */}
                <div className="mt-4 space-y-2">
                  <div className="text-[11px] font-bold text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    За что экзаменатор ставит высокий балл:
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {currentExample.band75Answer.upgrades.map((upg, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-emerald-400 shrink-0 font-mono">✓</span>
                        <span>{upg}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Score Badges */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-300">
                <span>Lexical Resource: <strong className="text-amber-400">8.0</strong></span>
                <span>Cohesion: <strong className="text-emerald-400">8.0</strong></span>
              </div>
            </div>

          </div>

          {/* Key Examiner Insight */}
          <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-500/30 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-blue-500/20 text-blue-300 shrink-0">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-white uppercase font-mono">Инсайт экзаменатора:</div>
              <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{currentExample.keyTakeaway}</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
