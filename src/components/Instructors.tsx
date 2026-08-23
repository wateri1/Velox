import React from 'react';
import { Award, ShieldCheck, CheckCircle2, GraduationCap, Users } from 'lucide-react';
import { INSTRUCTORS_DATA } from '../data/instructorsData';

export const Instructors: React.FC = () => {
  return (
    <section id="instructors" className="py-20 md:py-28 bg-slate-950 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-bold tracking-wide">
            <GraduationCap className="w-3.5 h-3.5" /> КОМАНДА ЭКЗАМЕНАТОРОВ И МЕНТОРОВ
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight">
            Вас готовят эксперты с личным баллом{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-300">
              8.5 — 9.0
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Никаких студентов-стажеров. Ваши эссе и устную речь проверяют преподаватели с международной сертификацией CELTA/Delta и опытом работы в экзаменационных центрах.
          </p>
        </div>

        {/* Instructors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INSTRUCTORS_DATA.map((inst) => {
            return (
              <div
                key={inst.id}
                className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-slate-700 transition-all group shadow-xl"
              >
                <div className="space-y-5">
                  
                  {/* Photo & Score Badge */}
                  <div className="relative">
                    <img
                      src={inst.avatar}
                      alt={inst.name}
                      className="w-20 h-20 rounded-2xl object-cover ring-2 ring-blue-500/40"
                    />
                    <div className="absolute top-0 right-0 bg-amber-500 text-slate-950 px-3 py-1 rounded-xl text-xs font-mono font-black shadow-glow-gold">
                      IELTS {inst.ieltsScore.toFixed(1)}
                    </div>
                  </div>

                  {/* Name & Title */}
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {inst.name}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400 font-semibold mt-1">
                      {inst.role}
                    </p>
                    <div className="text-[11px] text-slate-400 mt-1">
                      Опыт подготовки: {inst.experienceYears} лет
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {inst.bio}
                  </p>

                  {/* Specialty Focus */}
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                    <span className="text-slate-500 uppercase font-mono text-[10px] block mb-1">Специализация:</span>
                    <span className="text-slate-200 font-medium">{inst.specialty}</span>
                  </div>

                  {/* Certificates Tags */}
                  <div className="space-y-1.5 pt-1">
                    <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">Сертификаты:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {inst.certificates.map((cert, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300 border border-slate-700"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Footer Metric */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Сдали на 7.0+:</span>
                  <span className="font-bold text-emerald-400">{inst.studentsPassed7Plus}+ студентов</span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
