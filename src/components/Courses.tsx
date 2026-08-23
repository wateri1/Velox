import React from 'react';
import { Check, Sparkles, ArrowRight, ShieldCheck, Clock, Award, HelpCircle } from 'lucide-react';
import { COURSES_DATA } from '../data/coursesData';

interface CoursesProps {
  onOpenBooking: (courseId?: string) => void;
}

export const Courses: React.FC<CoursesProps> = ({ onOpenBooking }) => {
  return (
    <section id="courses" className="py-20 md:py-28 bg-oxford-950 border-t border-slate-800/80 relative">
      {/* Background radial */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold tracking-wide">
            <Award className="w-3.5 h-3.5" /> ФОРМАТЫ СПРИНТ-ПОДГОТОВКИ
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight">
            Выберите программу для вашего{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-300">
              целевого балла
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Все тарифы включают аудит, доступ к платформе симуляции тестов и юридическую гарантию результата в официальном договоре.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {COURSES_DATA.map((course) => {
            return (
              <div
                key={course.id}
                className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all relative ${
                  course.isPopular
                    ? 'bg-gradient-to-b from-blue-950/80 via-slate-900 to-oxford-950 border-2 border-blue-500 shadow-glow-blue lg:-translate-y-2'
                    : 'bg-slate-900/80 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Popular Pill */}
                {course.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[11px] font-bold font-mono uppercase tracking-wider px-4 py-1 rounded-full shadow-lg">
                    Хит выбор студентов
                  </div>
                )}

                <div className="space-y-6">
                  
                  {/* Top info */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold font-mono text-cyan-400 uppercase tracking-wider">
                        {course.badge}
                      </span>
                      <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/30">
                        Цель: Band {course.targetBand}
                      </span>
                    </div>

                    <h3 className="text-2xl font-black text-white">{course.name}</h3>
                    <p className="text-xs text-slate-400 mt-1">{course.tagline}</p>
                  </div>

                  {/* Duration & Intensity Pill */}
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" /> {course.duration}
                    </span>
                    <span className="text-slate-300 font-bold">
                      {course.mockTestsCount} Mock-тестов
                    </span>
                  </div>

                  {/* Price */}
                  <div className="pt-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-display font-black text-white font-mono">
                        {course.price}
                      </span>
                      <span className="text-sm text-slate-500 line-through font-mono">
                        {course.oldPrice}
                      </span>
                    </div>
                    {course.pricePerMonth && (
                      <div className="text-xs text-cyan-400 font-medium mt-1 font-mono">
                        {course.pricePerMonth}
                      </div>
                    )}
                  </div>

                  {/* Feature Checkpoints */}
                  <div className="space-y-3 pt-4 border-t border-slate-800">
                    <div className="text-[11px] font-mono uppercase text-slate-400 font-bold">Что входит в спринт:</div>
                    <ul className="space-y-2.5 text-xs text-slate-300">
                      {course.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <div className="p-0.5 rounded bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <span className="leading-relaxed">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Guarantee Note */}
                  <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 text-amber-200 text-[11px] flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>Гарантия:</strong> {course.guaranteeText}</span>
                  </div>

                </div>

                {/* Card CTA */}
                <div className="pt-6">
                  <button
                    onClick={() => onOpenBooking(course.id)}
                    className={`w-full py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 ${
                      course.isPopular
                        ? 'bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-glow-blue'
                        : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Записаться на этот тариф</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[11px] text-slate-500 text-center mt-2">
                    Бесплатный входной тест включен
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
