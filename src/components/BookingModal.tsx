import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, ShieldCheck, Clock, Award, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCourseId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, initialCourseId }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [targetScore, setTargetScore] = useState('7.5');
  const [currentLevel, setCurrentLevel] = useState('B2 (5.5 - 6.0)');
  const [module, setModule] = useState<'Academic' | 'General'>('Academic');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setName('');
    setContact('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Header */}
            <div className="space-y-2 pr-8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold">
                <Sparkles className="w-3.5 h-3.5" /> БЕСПЛАТНЫЙ DIAGNOSTIC TEST + ПЛАН
              </div>
              <h3 className="text-2xl font-display font-black text-white">
                Запишитесь на экспресс-аудит вашего уровня
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Определите ваш реальный балл по 4 разделам IELTS и получите персональную дорожную карту спринта от экзаменатора.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Module selection */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase text-slate-400 font-bold">Модуль IELTS:</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Academic', 'General'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setModule(m)}
                      className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        module === m
                          ? 'bg-blue-600 text-white shadow-glow-blue border border-blue-500'
                          : 'bg-slate-950 border border-slate-800 text-slate-400'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Target & Current Level Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase text-slate-400 font-bold">Желаемый балл:</label>
                  <select
                    value={targetScore}
                    onChange={(e) => setTargetScore(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-xs font-mono font-bold text-amber-400 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="7.0">Band 7.0 (Good user)</option>
                    <option value="7.5">Band 7.5 (High competitive)</option>
                    <option value="8.0">Band 8.0 (Superior user)</option>
                    <option value="8.5">Band 8.5+ (Expert user)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase text-slate-400 font-bold">Текущий уровень:</label>
                  <select
                    value={currentLevel}
                    onChange={(e) => setCurrentLevel(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="B1 (4.5 - 5.0)">B1 Intermediate (4.5 – 5.0)</option>
                    <option value="B2 (5.5 - 6.0)">B2 Upper-Int (5.5 – 6.0)</option>
                    <option value="C1 (6.5+)">C1 Advanced (6.5+)</option>
                    <option value="unknown">Не знаю свой уровень</option>
                  </select>
                </div>
              </div>

              {/* Name input */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase text-slate-400 font-bold">Ваше имя:</label>
                <input
                  type="text"
                  required
                  placeholder="Например: Александр"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Contact input (Phone / Telegram) */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase text-slate-400 font-bold">Телефон или Telegram:</label>
                <input
                  type="text"
                  required
                  placeholder="+7 (___) ___-__-__ или @username"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-glow-blue transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 mt-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Записаться на бесплатный аудит</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Trust badges */}
              <div className="flex items-center justify-center gap-4 text-[11px] text-slate-400 pt-2">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Конфиденциально
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" /> Свяжемся в течение 15 минут
                </span>
              </div>

            </form>
          </div>
        ) : (
          /* Success Screen */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-white">
                Заявка успешно принята, {name}!
              </h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Старший академический куратор свяжется с вами по контакту <strong className="text-cyan-400 font-mono">{contact}</strong> в течение 15 минут, чтобы назначить удобное время для онлайн Mock-теста.
              </p>
            </div>

            {/* Bonus Gift Box */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left space-y-2 font-mono text-xs">
              <div className="text-amber-400 font-bold flex items-center gap-1.5">
                <Award className="w-4 h-4" /> Ваш бонус уже отправлен в чат:
              </div>
              <ul className="space-y-1 text-slate-400 text-[11px]">
                <li>✓ Гайд «5 шаблонов для Writing Task 2 на Band 8.0»</li>
                <li>✓ Чек-лист 50 редких идиоматических фраз C1 для Speaking Part 3</li>
                <li>✓ Карта распределения времени на компьютерном тесте IELTS</li>
              </ul>
            </div>

            <button
              onClick={handleReset}
              className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all cursor-pointer"
            >
              Вернуться на главную
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
