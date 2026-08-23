import React, { useState, useMemo } from 'react';
import { 
  Award, 
  Search, 
  Filter, 
  Volume2, 
  VolumeX, 
  FileText, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  GraduationCap, 
  ChevronDown, 
  ChevronUp,
  FileCheck,
  Play,
  Pause
} from 'lucide-react';
import { STUDENTS_DATA, StudentScore } from '../data/studentsData';

interface ResultsShowcaseProps {
  onOpenTRF: (studentId: string) => void;
  onOpenBooking: () => void;
}

export const ResultsShowcase: React.FC<ResultsShowcaseProps> = ({ onOpenTRF, onOpenBooking }) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | '7.0' | '7.5' | '8.0' | 'academic' | 'general' | 'fast'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedEssayId, setExpandedEssayId] = useState<string | null>(null);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);

  const filteredStudents = useMemo(() => {
    return STUDENTS_DATA.filter((student) => {
      // Filter logic
      if (selectedFilter === '7.0' && student.finalScore !== 7.0) return false;
      if (selectedFilter === '7.5' && student.finalScore !== 7.5) return false;
      if (selectedFilter === '8.0' && student.finalScore < 8.0) return false;
      if (selectedFilter === 'academic' && student.module !== 'Academic') return false;
      if (selectedFilter === 'general' && student.module !== 'General Training') return false;
      if (selectedFilter === 'fast' && student.durationWeeks > 7) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          student.name.toLowerCase().includes(q) ||
          student.city.toLowerCase().includes(q) ||
          student.targetGoal.toLowerCase().includes(q) ||
          student.role.toLowerCase().includes(q) ||
          student.keyStrategyUsed.toLowerCase().includes(q)
        );
      }

      return true;
    });
  }, [selectedFilter, searchQuery]);

  const toggleAudio = (id: string) => {
    if (playingAudioId === id) {
      setPlayingAudioId(null);
    } else {
      setPlayingAudioId(id);
    }
  };

  const toggleEssay = (id: string) => {
    setExpandedEssayId(expandedEssayId === id ? null : id);
  };

  return (
    <section id="results" className="py-20 md:py-28 bg-oxford-950 relative">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold tracking-wide">
            <Award className="w-3.5 h-3.5" /> ВЕРИФИЦИРОВАННЫЕ РЕЗУЛЬТАТЫ СТУДЕНТОВ
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight">
            Они сдали на{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-300">
              7.0, 7.5 и 8.0+
            </span>{' '}
            за считанные недели
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Каждый результат подтвержден официальным сертификатом British Council / IDP. Изучите реальные баллы, слушайте ответы Speaking и смотрите, как изменились их эссе.
          </p>
        </div>

        {/* Filters & Search Toolbar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800 backdrop-blur-md">
          
          {/* Quick Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedFilter === 'all'
                  ? 'bg-blue-600 text-white shadow-glow-blue'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              Все ({STUDENTS_DATA.length})
            </button>
            <button
              onClick={() => setSelectedFilter('7.5')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold font-mono transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                selectedFilter === '7.5'
                  ? 'bg-amber-500 text-slate-950 font-black shadow-glow-gold'
                  : 'text-amber-300 hover:bg-amber-500/10 border border-amber-500/20'
              }`}
            >
              ★ Band 7.5
            </button>
            <button
              onClick={() => setSelectedFilter('8.0')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold font-mono transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                selectedFilter === '8.0'
                  ? 'bg-amber-400 text-slate-950 font-black shadow-glow-gold'
                  : 'text-amber-200 hover:bg-amber-400/10 border border-amber-400/20'
              }`}
            >
              ★ Band 8.0+
            </button>
            <button
              onClick={() => setSelectedFilter('7.0')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                selectedFilter === '7.0'
                  ? 'bg-blue-600 text-white shadow-glow-blue'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              Band 7.0
            </button>
            <button
              onClick={() => setSelectedFilter('academic')}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                selectedFilter === 'academic'
                  ? 'bg-cyan-600 text-white'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              Academic
            </button>
            <button
              onClick={() => setSelectedFilter('general')}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                selectedFilter === 'general'
                  ? 'bg-cyan-600 text-white'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              General
            </button>
            <button
              onClick={() => setSelectedFilter('fast')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1 ${
                selectedFilter === 'fast'
                  ? 'bg-emerald-600 text-white'
                  : 'text-emerald-400 hover:bg-emerald-500/10 border border-emerald-500/20'
              }`}
            >
              <Clock className="w-3.5 h-3.5" /> Спринты ≤ 7 нед
            </button>
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Поиск по имени, городу, цели..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
            />
          </div>

        </div>

        {/* Student Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map((student) => {
            const isEssayOpen = expandedEssayId === student.id;
            const isAudioPlaying = playingAudioId === student.id;
            const scoreDelta = (student.finalScore - student.initialScore).toFixed(1);

            return (
              <div
                key={student.id}
                className="rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700/90 shadow-xl overflow-hidden flex flex-col justify-between transition-all group"
              >
                <div className="p-6 space-y-5">
                  
                  {/* Card Header: Avatar, Name, Destination */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={student.avatar}
                        alt={student.name}
                        className="w-12 h-12 rounded-xl object-cover ring-2 ring-slate-800 group-hover:ring-blue-500/40 transition-all"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-white text-base leading-tight">
                            {student.name}
                          </h4>
                          <span className="text-xs text-slate-400">({student.age} г.)</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">{student.role}</p>
                        <div className="text-[11px] text-cyan-400 font-medium flex items-center gap-1 mt-1">
                          <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate max-w-[190px]">{student.targetGoal}</span>
                        </div>
                      </div>
                    </div>

                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700 shrink-0">
                      {student.module === 'Academic' ? 'ACADEMIC' : 'GENERAL'}
                    </span>
                  </div>

                  {/* Score Transformation Pill Box */}
                  <div className="bg-slate-950/80 rounded-xl p-3.5 border border-slate-800/80">
                    <div className="flex items-center justify-between">
                      {/* Before */}
                      <div className="text-center">
                        <div className="text-[9px] text-slate-400 uppercase font-mono">Старт</div>
                        <div className="text-xl font-mono font-bold text-slate-400">
                          {student.initialScore.toFixed(1)}
                        </div>
                      </div>

                      {/* Delta Indicator */}
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                          +{scoreDelta} Band
                        </span>
                        <div className="flex items-center gap-1 text-[10px] text-slate-400 font-mono mt-1">
                          <Clock className="w-3 h-3 text-cyan-400" />
                          <span>{student.durationWeeks} нед. спринта</span>
                        </div>
                      </div>

                      {/* Final High Band */}
                      <div className="text-center px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 shadow-glow-gold">
                        <div className="text-[9px] text-amber-300 font-mono font-bold uppercase">Итог</div>
                        <div className="text-2xl font-mono font-black text-amber-400">
                          {student.finalScore.toFixed(1)}
                        </div>
                      </div>
                    </div>

                    {/* Sub-scores Progress Bars */}
                    <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-1.5 font-mono text-[11px]">
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="text-slate-400">Listening:</span>
                        <span className="font-bold text-cyan-400">{student.subScores.listening.toFixed(1)}</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-cyan-500 h-full rounded-full" 
                          style={{ width: `${(student.subScores.listening / 9) * 100}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-slate-300 pt-0.5">
                        <span className="text-slate-400">Reading:</span>
                        <span className="font-bold text-cyan-400">{student.subScores.reading.toFixed(1)}</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-cyan-500 h-full rounded-full" 
                          style={{ width: `${(student.subScores.reading / 9) * 100}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-slate-300 pt-0.5">
                        <span className="text-slate-400">Writing:</span>
                        <span className="font-bold text-amber-400">{student.subScores.writing.toFixed(1)}</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-amber-400 h-full rounded-full" 
                          style={{ width: `${(student.subScores.writing / 9) * 100}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-slate-300 pt-0.5">
                        <span className="text-slate-400">Speaking:</span>
                        <span className="font-bold text-amber-400">{student.subScores.speaking.toFixed(1)}</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-amber-400 h-full rounded-full" 
                          style={{ width: `${(student.subScores.speaking / 9) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Student Quote */}
                  <p className="text-xs text-slate-300 italic bg-slate-950/40 p-3 rounded-xl border border-slate-800/60 leading-relaxed">
                    "{student.highlightQuote}"
                  </p>

                  {/* Audio Speaking Snippet Simulator */}
                  <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 flex items-center justify-between gap-3">
                    <button
                      onClick={() => toggleAudio(student.id)}
                      className={`p-2.5 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                        isAudioPlaying
                          ? 'bg-amber-500 text-slate-950 shadow-glow-gold'
                          : 'bg-blue-600/20 text-blue-400 hover:bg-blue-600/30'
                      }`}
                      title={isAudioPlaying ? 'Пауза' : 'Слушать ответ Speaking'}
                    >
                      {isAudioPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="text-slate-300 font-semibold truncate">Speaking Part 2/3 Sample</span>
                        <span className="text-amber-400 font-bold">{student.subScores.speaking} Band</span>
                      </div>
                      
                      {/* Animated Audio Waveform */}
                      <div className="flex items-center gap-1 mt-1.5 h-3">
                        {[40, 70, 30, 90, 60, 100, 45, 80, 50, 75, 95, 40, 65, 85].map((h, idx) => (
                          <span
                            key={idx}
                            className={`w-1 rounded-full transition-all duration-300 ${
                              isAudioPlaying 
                                ? 'bg-amber-400 animate-pulse' 
                                : 'bg-slate-700'
                            }`}
                            style={{ 
                              height: isAudioPlaying ? `${h}%` : '20%',
                              animationDelay: `${idx * 0.08}s`
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Essay Upgrade Expandable Drawer */}
                  <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/50">
                    <button
                      onClick={() => toggleEssay(student.id)}
                      className="w-full px-3.5 py-2.5 text-xs text-slate-300 hover:text-white flex items-center justify-between bg-slate-900/40 hover:bg-slate-900/80 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5 font-medium">
                        <FileText className="w-3.5 h-3.5 text-amber-400" />
                        <span>Как прокачали эссе до {student.subScores.writing} Band</span>
                      </span>
                      {isEssayOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {isEssayOpen && (
                      <div className="p-3.5 space-y-3 text-xs border-t border-slate-800 bg-slate-950/90 animate-fadeIn">
                        <div>
                          <div className="text-[10px] uppercase font-mono text-red-400 font-bold flex items-center justify-between mb-1">
                            <span>До спринта:</span>
                            <span>{student.essayFeedback.beforeBand}</span>
                          </div>
                          <div className="p-2 rounded bg-red-950/20 border border-red-900/40 text-slate-300 font-mono text-[11px] leading-relaxed">
                            "{student.essayFeedback.beforeSentence}"
                          </div>
                        </div>

                        <div>
                          <div className="text-[10px] uppercase font-mono text-emerald-400 font-bold flex items-center justify-between mb-1">
                            <span>После прокачки:</span>
                            <span>{student.essayFeedback.afterBand}</span>
                          </div>
                          <div className="p-2 rounded bg-emerald-950/20 border border-emerald-900/40 text-emerald-200 font-mono text-[11px] leading-relaxed">
                            "{student.essayFeedback.afterSentence}"
                          </div>
                        </div>

                        <p className="text-[11px] text-slate-400 italic pt-1 border-t border-slate-800/60">
                          <strong>Разбор экзаменатора:</strong> {student.essayFeedback.improvementExplanation}
                        </p>
                      </div>
                    )}
                  </div>

                </div>

                {/* Card Footer: Verified TRF CTA */}
                <div className="px-6 py-3.5 bg-slate-950 border-t border-slate-800/90 flex items-center justify-between">
                  <button
                    onClick={() => onOpenTRF(student.id)}
                    className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1.5 cursor-pointer group-hover:underline"
                  >
                    <FileCheck className="w-4 h-4" />
                    <span>Верифицировать TRF</span>
                  </button>

                  <span className="text-[11px] text-slate-400 font-mono">
                    TRF: {student.trfNumber.slice(0, 8)}...
                  </span>
                </div>

              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredStudents.length === 0 && (
          <div className="text-center py-16 bg-slate-900/40 rounded-2xl border border-slate-800">
            <p className="text-slate-400 text-base">По вашему запросу результатов не найдено.</p>
            <button
              onClick={() => { setSelectedFilter('all'); setSearchQuery(''); }}
              className="mt-3 text-sm text-cyan-400 hover:underline font-semibold"
            >
              Сбросить фильтры
            </button>
          </div>
        )}

        {/* Bottom Callout in Results */}
        <div className="mt-16 text-center p-8 rounded-2xl bg-gradient-to-r from-blue-900/40 via-oxford-900 to-cyan-900/40 border border-blue-500/30">
          <h3 className="text-2xl font-bold text-white mb-2">
            Хотите такой же результат через 6–8 недель?
          </h3>
          <p className="text-slate-300 text-sm max-w-xl mx-auto mb-6">
            Пройдите бесплатный диагностический mock-тест и получите поминутный разбор вашей речи и эссе от действующего экзаменатора IELTS.
          </p>
          <button
            onClick={onOpenBooking}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-glow-blue transition-all cursor-pointer active:scale-95 inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Записаться на бесплатный разбор</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
