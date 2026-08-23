import React from 'react';
import { X, ShieldCheck, CheckCircle2, Award, Download, ExternalLink, GraduationCap, Clock } from 'lucide-react';
import { STUDENTS_DATA, StudentScore } from '../data/studentsData';

interface TRFModalProps {
  studentId: string | null;
  onClose: () => void;
  onOpenBooking: () => void;
}

export const TRFModal: React.FC<TRFModalProps> = ({ studentId, onClose, onOpenBooking }) => {
  if (!studentId) return null;

  const student = STUDENTS_DATA.find((s) => s.id === studentId);
  if (!student) return null;

  const getCefrLevel = (band: number) => {
    if (band >= 8.5) return 'C2 Mastery';
    if (band >= 7.0) return 'C1 Effective Operational Proficiency';
    if (band >= 5.5) return 'B2 Vantage';
    return 'B1 Threshold';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-oxford-950 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Official Test Report Form (TRF)
              </div>
              <div className="text-[11px] text-slate-400">
                Верификация официального сертификата IELTS
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Content - Styled like the IELTS TRF */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Certificate Paper Container */}
          <div className="bg-slate-950 p-6 rounded-xl border border-slate-700/80 relative shadow-inner space-y-5 font-mono">
            
            {/* Watermark/Stamp */}
            <div className="absolute top-8 right-8 border-2 border-emerald-500/40 text-emerald-400 rounded-full px-3 py-1 text-[10px] uppercase font-bold tracking-widest rotate-[-12deg] pointer-events-none bg-emerald-950/30">
              VERIFIED SCORE
            </div>

            {/* Test Partner Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="text-left">
                <div className="text-sm font-bold text-white tracking-widest uppercase">INTERNATIONAL ENGLISH LANGUAGE TESTING SYSTEM</div>
                <div className="text-[10px] text-slate-400">British Council • IDP: IELTS Australia • Cambridge Assessment English</div>
              </div>
            </div>

            {/* Candidate & Test Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-slate-900/90 p-2.5 rounded border border-slate-800">
                <div className="text-[9px] text-slate-500 uppercase">Candidate Name</div>
                <div className="font-bold text-white truncate">{student.name}</div>
              </div>
              <div className="bg-slate-900/90 p-2.5 rounded border border-slate-800">
                <div className="text-[9px] text-slate-500 uppercase">Test Date</div>
                <div className="font-bold text-white">{student.examDate}</div>
              </div>
              <div className="bg-slate-900/90 p-2.5 rounded border border-slate-800">
                <div className="text-[9px] text-slate-500 uppercase">Module</div>
                <div className="font-bold text-cyan-400">{student.module.toUpperCase()}</div>
              </div>
              <div className="bg-slate-900/90 p-2.5 rounded border border-slate-800">
                <div className="text-[9px] text-slate-500 uppercase">TRF Number</div>
                <div className="font-bold text-amber-400 text-[11px] truncate">{student.trfNumber}</div>
              </div>
            </div>

            {/* Official Scores Table */}
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold mb-2">Test Results Breakdown</div>
              <div className="grid grid-cols-5 gap-2 text-center">
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <div className="text-[10px] text-slate-400">Listening</div>
                  <div className="text-xl font-black text-cyan-400 mt-1">{student.subScores.listening.toFixed(1)}</div>
                </div>
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <div className="text-[10px] text-slate-400">Reading</div>
                  <div className="text-xl font-black text-cyan-400 mt-1">{student.subScores.reading.toFixed(1)}</div>
                </div>
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <div className="text-[10px] text-slate-400">Writing</div>
                  <div className="text-xl font-black text-amber-400 mt-1">{student.subScores.writing.toFixed(1)}</div>
                </div>
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <div className="text-[10px] text-slate-400">Speaking</div>
                  <div className="text-xl font-black text-amber-400 mt-1">{student.subScores.speaking.toFixed(1)}</div>
                </div>
                <div className="bg-amber-500/20 p-3 rounded-lg border border-amber-500/40 shadow-glow-gold">
                  <div className="text-[10px] text-amber-300 font-bold">OVERALL</div>
                  <div className="text-2xl font-black text-amber-400 mt-0.5">{student.finalScore.toFixed(1)}</div>
                </div>
              </div>
            </div>

            {/* CEFR Level Tag */}
            <div className="flex items-center justify-between text-xs bg-slate-900/80 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-400">CEFR Level Equivalent:</span>
              <span className="font-bold text-emerald-400">{getCefrLevel(student.finalScore)}</span>
            </div>

          </div>

          {/* Student Success Story Snapshot */}
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-cyan-400" />
                Цель студента: {student.targetGoal}
              </span>
              <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Срок: {student.durationWeeks} недель
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {student.fullStory}
            </p>
            <div className="text-[11px] text-slate-400 bg-slate-900 p-2.5 rounded font-mono">
              <strong>Ключевой фактор прорыва:</strong> {student.keyStrategyUsed}
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-4 bg-oxford-950 border-t border-slate-800 flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            Закрыть
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-bold shadow-glow-blue transition-all"
          >
            Получить такой же план подготовки
          </button>
        </div>

      </div>
    </div>
  );
};
