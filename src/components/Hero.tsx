import React, { useState } from 'react';
import { 
  Award, 
  ArrowRight, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  TrendingUp, 
  GraduationCap,
  FileCheck,
  Zap,
  Play,
  Pause
} from 'lucide-react';
import { STUDENTS_DATA, SUCCESS_METRICS } from '../data/studentsData';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenTRF: (studentId: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenTRF, onScrollToSection }) => {
  const [activeStudentIndex, setActiveStudentIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const student = STUDENTS_DATA[activeStudentIndex];
  const scoreDelta = (student.finalScore - student.initialScore).toFixed(1);

  return (
    <section className="relative pt-6 pb-20 md:py-24 overflow-hidden">
      {/* Background Gradients & Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Thesis & Value Proposition */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Speed & Credibility Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 shadow-lg">
              <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-pulse"></span>
              <span className="text-xs font-semibold text-slate-200">
                Спринт-методология подготовки к IELTS
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1 font-mono">
                <Clock className="w-3.5 h-3.5" /> В 2.5× быстрее
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-[1.1]">
                Сдайте IELTS на{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 underline decoration-amber-500/40 decoration-wavy decoration-2">
                  7.0 — 7.5+
                </span>{' '}
                за 6–8 недель.
              </h1>
              
              <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl">
                Без многомесячной «воды» и бесполезной зубрежки. Персональные спринты с действующими экзаменаторами IELTS: точные шаблоны Writing 7.5+, тренажёр Speaking и разбор ошибок за 24 часа.
              </p>
            </div>

            {/* Core Proof Pillars (Marketing Focused) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white font-mono">+1.5 – 2.0 балла</div>
                  <div className="text-xs text-slate-400">средний рост за 7 недель</div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white font-mono">{SUCCESS_METRICS.firstTimePassRate}</div>
                  <div className="text-xs text-slate-400">сдают на целевой балл с 1-й попытки</div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white font-mono">Разбор за 3 часа</div>
                  <div className="text-xs text-slate-400">голосовой аудит от экзаменатора</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-base shadow-glow-blue hover:shadow-cyan-500/40 transition-all flex items-center justify-center gap-3 cursor-pointer group active:scale-95"
              >
                <Sparkles className="w-5 h-5 text-cyan-200" />
                <span>Записаться на бесплатный пробный тест</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </button>

              <button
                onClick={() => onScrollToSection('results')}
                className="px-6 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 hover:text-white font-semibold text-base transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileCheck className="w-5 h-5 text-cyan-400" />
                <span>Смотреть сертификаты 7.0–8.5</span>
              </button>
            </div>

            {/* Micro Social Proof */}
            <div className="flex items-center gap-4 pt-2 text-xs text-slate-400">
              <div className="flex -space-x-2 overflow-hidden">
                {STUDENTS_DATA.slice(0, 4).map((s) => (
                  <img
                    key={s.id}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-900 object-cover"
                    src={s.avatar}
                    alt={s.name}
                  />
                ))}
              </div>
              <div>
                <span className="text-white font-semibold">{SUCCESS_METRICS.totalStudentsTrained}</span> поступили в вузы UK, США, Европы и получили визы в 2024–2026
              </div>
            </div>

          </div>

          {/* Right Column: Sleek Student Result & Scorecard Spotlight */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl bg-slate-900/95 border border-slate-700/80 p-6 md:p-7 shadow-2xl backdrop-blur-xl space-y-5">
              
              {/* Student Switcher Pills on Top */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-[11px] font-mono font-bold uppercase text-slate-400">
                  Истории выпускников:
                </span>
                <div className="flex items-center gap-1">
                  {STUDENTS_DATA.slice(0, 3).map((st, idx) => (
                    <button
                      key={st.id}
                      onClick={() => { setActiveStudentIndex(idx); setIsPlayingAudio(false); }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                        activeStudentIndex === idx
                          ? 'bg-blue-600 text-white shadow-glow-blue'
                          : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      ★ {st.finalScore.toFixed(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Student Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={student.avatar}
                    alt={student.name}
                    className="w-13 h-13 rounded-2xl object-cover ring-2 ring-blue-500/40"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-white text-base">{student.name}</h3>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                        {student.module}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{student.role}</p>
                    <div className="text-[11px] text-cyan-400 font-medium flex items-center gap-1 mt-1">
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span className="truncate max-w-[200px]">{student.targetGoal}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right font-mono">
                  <div className="text-[9px] uppercase tracking-wider text-slate-400">Спринт</div>
                  <div className="text-sm font-bold text-cyan-400 flex items-center gap-1 justify-end">
                    <Clock className="w-3.5 h-3.5" /> {student.durationWeeks} нед.
                  </div>
                </div>
              </div>

              {/* Band Score Transformation Bar */}
              <div className="bg-slate-950/90 rounded-2xl p-4 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  {/* Start Score */}
                  <div className="text-center">
                    <div className="text-[9px] text-slate-400 uppercase font-mono">До курса</div>
                    <div className="text-2xl font-mono font-bold text-slate-400">
                      {student.initialScore.toFixed(1)}
                    </div>
                  </div>

                  {/* Delta */}
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      +{scoreDelta} Band
                    </span>
                    <ArrowRight className="w-4 h-4 text-cyan-400 my-1" />
                    <span className="text-[9px] text-slate-500 font-mono">за {student.durationWeeks} недель</span>
                  </div>

                  {/* Final Band Score */}
                  <div className="text-center px-4 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/40 shadow-glow-gold">
                    <div className="text-[9px] text-amber-300 font-mono font-bold uppercase">Итог теста</div>
                    <div className="text-3xl font-mono font-black text-amber-400">
                      {student.finalScore.toFixed(1)}
                    </div>
                  </div>
                </div>

                {/* Sub-scores Grid */}
                <div className="grid grid-cols-4 gap-2 pt-3 border-t border-slate-800/80 font-mono text-center text-xs">
                  <div className="bg-slate-900/90 p-2 rounded-xl border border-slate-800">
                    <div className="text-[9px] text-slate-400">Listening</div>
                    <div className="text-sm font-bold text-cyan-400">{student.subScores.listening.toFixed(1)}</div>
                  </div>
                  <div className="bg-slate-900/90 p-2 rounded-xl border border-slate-800">
                    <div className="text-[9px] text-slate-400">Reading</div>
                    <div className="text-sm font-bold text-cyan-400">{student.subScores.reading.toFixed(1)}</div>
                  </div>
                  <div className="bg-slate-900/90 p-2 rounded-xl border border-slate-800">
                    <div className="text-[9px] text-slate-400">Writing</div>
                    <div className="text-sm font-bold text-amber-400">{student.subScores.writing.toFixed(1)}</div>
                  </div>
                  <div className="bg-slate-900/90 p-2 rounded-xl border border-slate-800">
                    <div className="text-[9px] text-slate-400">Speaking</div>
                    <div className="text-sm font-bold text-amber-400">{student.subScores.speaking.toFixed(1)}</div>
                  </div>
                </div>
              </div>

              {/* Audio Speaking Snippet */}
              <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 flex items-center justify-between gap-3">
                <button
                  onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                  className={`p-2.5 rounded-xl flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                    isPlayingAudio
                      ? 'bg-amber-500 text-slate-950 shadow-glow-gold'
                      : 'bg-blue-600/20 text-blue-400 hover:bg-blue-600/30'
                  }`}
                  title={isPlayingAudio ? 'Пауза' : 'Слушать Speaking'}
                >
                  {isPlayingAudio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-300 font-semibold truncate">Speaking Sample ({student.audioDuration})</span>
                    <span className="text-amber-400 font-bold">{student.subScores.speaking} Band</span>
                  </div>
                  
                  {/* Waveform */}
                  <div className="flex items-center gap-1 mt-1 h-2.5">
                    {[40, 70, 30, 90, 60, 100, 45, 80, 50, 75, 95, 40].map((h, idx) => (
                      <span
                        key={idx}
                        className={`w-1 rounded-full transition-all duration-300 ${
                          isPlayingAudio 
                            ? 'bg-amber-400 animate-pulse' 
                            : 'bg-slate-700'
                        }`}
                        style={{ 
                          height: isPlayingAudio ? `${h}%` : '25%',
                          animationDelay: `${idx * 0.08}s`
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between pt-1 text-xs">
                <button
                  onClick={() => onOpenTRF(student.id)}
                  className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1.5 underline decoration-cyan-500/40 hover:decoration-cyan-400 cursor-pointer"
                >
                  <FileCheck className="w-4 h-4" /> Верифицировать сертификат TRF
                </button>
                <span className="text-[11px] text-slate-400 font-mono">
                  {student.examDate}
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
