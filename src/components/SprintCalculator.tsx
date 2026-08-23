import React, { useState } from 'react';
import { Calculator, Sparkles, ArrowRight, Zap, TrendingUp, ShieldCheck } from 'lucide-react';

interface SprintCalculatorProps {
  onOpenBooking: () => void;
}

export const SprintCalculator: React.FC<SprintCalculatorProps> = ({ onOpenBooking }) => {
  const [currentScore, setCurrentScore] = useState<number>(5.5);
  const [targetScore, setTargetScore] = useState<number>(7.5);
  const [weeklyHours, setWeeklyHours] = useState<number>(8);
  const [moduleType, setModuleType] = useState<'Academic' | 'General'>('Academic');
  const [goal, setGoal] = useState<'masters' | 'immigration' | 'career'>('masters');

  // Compute calculated weeks
  const scoreGap = Math.max(0, targetScore - currentScore);
  
  const estimatedWeeks = React.useMemo(() => {
    if (scoreGap <= 0) return 4;
    // Velocity calculation: each 0.5 band takes ~3-4 weeks at 8 hrs/week
    let baseWeeksPerHalfBand = 3.5;
    if (weeklyHours >= 12) baseWeeksPerHalfBand = 2.5;
    if (weeklyHours <= 5) baseWeeksPerHalfBand = 5;

    const totalWeeks = Math.ceil((scoreGap / 0.5) * baseWeeksPerHalfBand);
    return Math.max(4, Math.min(14, totalWeeks));
  }, [scoreGap, weeklyHours]);

  const traditionalWeeks = Math.ceil(estimatedWeeks * 2.8);
  const hoursSaved = (traditionalWeeks - estimatedWeeks) * 12;

  const handleTargetChange = (score: number) => {
    setTargetScore(score);
  };

  return (
    <section id="calculator" className="py-20 md:py-28 bg-oxford-950 border-t border-slate-800/80 relative">
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-bold tracking-wide">
            <Calculator className="w-3.5 h-3.5" /> КАЛЬКУЛЯТОР СПРИНТА И СРОКОВ
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight">
            Рассчитайте персональный срок достижения{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-300">
              Band {targetScore.toFixed(1)}
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Наш алгоритм основан на базе результатов 2,400+ выпускников. Узнайте, сколько недель спринта вам потребуется до целевого балла.
          </p>
        </div>

        {/* Main Interactive Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Box (Left 7 Cols) */}
          <div className="lg:col-span-7 bg-slate-900/90 rounded-3xl border border-slate-800 p-6 md:p-8 space-y-8 backdrop-blur-xl shadow-2xl">
            
            {/* Control 1: Current Score */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
                  1. Ваш текущий уровень (или балл до подготовки):
                </label>
                <span className="text-sm font-black font-mono text-cyan-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                  {currentScore.toFixed(1)} ({currentScore <= 5.0 ? 'B1 Intermediate' : currentScore <= 6.0 ? 'B2 Upper-Int' : 'C1 Advanced'})
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[5.0, 5.5, 6.0, 6.5].map((score) => (
                  <button
                    key={score}
                    type="button"
                    onClick={() => setCurrentScore(score)}
                    className={`py-3 rounded-xl font-mono font-bold text-sm transition-all cursor-pointer ${
                      currentScore === score
                        ? 'bg-blue-600 text-white shadow-glow-blue border border-blue-400/50'
                        : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {score.toFixed(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Control 2: Target Score */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
                  2. Желаемый целевой балл IELTS:
                </label>
                <span className="text-sm font-black font-mono text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/30">
                  ★ Band {targetScore.toFixed(1)}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[7.0, 7.5, 8.0, 8.5].map((score) => (
                  <button
                    key={score}
                    type="button"
                    onClick={() => handleTargetChange(score)}
                    className={`py-3 rounded-xl font-mono font-black text-sm transition-all cursor-pointer ${
                      targetScore === score
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-glow-gold'
                        : 'bg-slate-950 border border-slate-800 text-slate-300 hover:text-amber-400 hover:bg-slate-800'
                    }`}
                  >
                    {score.toFixed(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Control 3: Weekly Commitment */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
                  3. Сколько часов в неделю готовы практиковаться:
                </label>
                <span className="text-xs font-bold font-mono text-slate-300">
                  {weeklyHours} часов / нед
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { hours: 5, label: '4–6 ч (Лайт)' },
                  { hours: 8, label: '8–10 ч (Спринт)' },
                  { hours: 14, label: '14+ ч (Буткемп)' },
                ].map((item) => (
                  <button
                    key={item.hours}
                    type="button"
                    onClick={() => setWeeklyHours(item.hours)}
                    className={`py-3 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                      weeklyHours === item.hours
                        ? 'bg-cyan-600 text-white shadow-glow-cyan'
                        : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Control 4: Module & Goal */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-2">
                <label className="text-[11px] font-mono text-slate-400 font-bold uppercase">Модуль экзамена:</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Academic', 'General'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setModuleType(m)}
                      className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        moduleType === m
                          ? 'bg-slate-800 text-white border border-slate-600'
                          : 'bg-slate-950 border border-slate-800 text-slate-500'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-mono text-slate-400 font-bold uppercase">Главная цель:</label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="masters">Магистратура / PhD за рубежом</option>
                  <option value="immigration">Иммиграция (Express Entry / AU)</option>
                  <option value="career">Релокация и оффер в IT / Corp</option>
                </select>
              </div>
            </div>

          </div>

          {/* Results Prediction Card (Right 5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="rounded-3xl bg-gradient-to-b from-blue-950/60 via-slate-900 to-oxford-950 border border-cyan-500/40 p-6 md:p-8 shadow-2xl backdrop-blur-xl space-y-6 relative overflow-hidden">
              
              {/* Top Pill */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30">
                  Ваш персональный прогноз
                </span>
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Точность 94%
                </span>
              </div>

              {/* Core Output Number */}
              <div className="bg-slate-950/90 rounded-2xl p-5 border border-slate-800 text-center space-y-2">
                <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">Необходимый срок подготовки:</div>
                <div className="text-4xl sm:text-5xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 font-mono">
                  {estimatedWeeks} недель
                </div>
                <div className="text-xs font-semibold text-emerald-400 flex items-center justify-center gap-1.5">
                  <TrendingUp className="w-4 h-4" /> Рост с {currentScore.toFixed(1)} до {targetScore.toFixed(1)} (+{scoreGap.toFixed(1)} Band)
                </div>
              </div>

              {/* Velocity Comparison Stats */}
              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-400">Спринт Velox:</span>
                  <span className="font-bold text-white text-sm">{estimatedWeeks} недель ({estimatedWeeks * weeklyHours} часов)</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between text-slate-500">
                  <span>Обычные курсы:</span>
                  <span className="line-through">{traditionalWeeks} недель (~{traditionalWeeks * 6} часов)</span>
                </div>

                <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-emerald-300 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-emerald-400" /> Чистая экономия:
                  </span>
                  <span className="font-bold">~{hoursSaved} часов и 6 мес.</span>
                </div>
              </div>

              {/* 3-Phase Sprint Roadmap */}
              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                <div className="text-[11px] font-mono font-bold uppercase text-slate-400 mb-2">Этапы вашего спринта:</div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2 text-slate-300">
                    <span className="text-cyan-400 font-mono font-bold">1–2 нед:</span>
                    <span>Устранение ловушек в Listening & Reading + база шаблонов Writing Task 2</span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-300">
                    <span className="text-cyan-400 font-mono font-bold">3–{Math.max(3, estimatedWeeks - 2)} нед:</span>
                    <span>Ежедневные спикинг-спринты 1-на-1 + отработка эссе по дескриптору 7.5+</span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-300">
                    <span className="text-cyan-400 font-mono font-bold">{Math.max(4, estimatedWeeks - 1)}–{estimatedWeeks} нед:</span>
                    <span>Компьютерные стресс-симуляции экзамена с официальной проверкой</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={onOpenBooking}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-glow-blue transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <Sparkles className="w-4 h-4" />
                <span>Зафиксировать план и получить Mock-тест</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
