import React from 'react';
import { Zap, ShieldCheck, Mail, Send, Phone, MessageSquare, ArrowUpRight, Heart } from 'lucide-react';
import { SUCCESS_METRICS } from '../data/studentsData';

interface FooterProps {
  onOpenBooking: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onScrollToSection }) => {
  return (
    <footer className="bg-oxford-950 border-t border-slate-800 text-slate-400 text-xs font-sans">
      
      {/* Top Banner inside footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-slate-800/80">
        <div className="bg-gradient-to-r from-blue-900/60 via-slate-900 to-cyan-900/60 rounded-3xl p-8 sm:p-12 border border-blue-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              Готовы сдать IELTS на 7.0–7.5 за 6–8 недель?
            </h3>
            <p className="text-sm text-slate-300 max-w-xl">
              Пройдите бесплатный диагностический тест сегодня и получите персональный аудит слабых мест от действующего экзаменатора.
            </p>
          </div>

          <button
            onClick={onOpenBooking}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-glow-blue transition-all cursor-pointer whitespace-nowrap active:scale-95 shrink-0"
          >
            Начать подготовку
          </button>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Col 1: Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-glow-blue">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-xl tracking-tight text-white">VELOX</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-600/30 border border-blue-500/40 text-blue-300">
                  IELTS
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Первая спринт-школа интенсивной подготовки к IELTS Academic и General Training. Средний балл выпускников — <strong>7.4</strong>. Сдача на целевой результат в 2.5 раза быстрее традиционных курсов.
            </p>

            <div className="flex items-center gap-3 pt-2 font-mono text-[11px]">
              <span className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 font-bold">
                British Council & IDP Ready
              </span>
              <span className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-amber-400 font-bold">
                Гарантия договора
              </span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm font-mono uppercase tracking-wider">Навигация</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onScrollToSection('results')} className="hover:text-white transition-colors cursor-pointer">
                  Результаты 7.0–8.5
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('calculator')} className="hover:text-white transition-colors cursor-pointer">
                  Калькулятор сроков
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('sandbox')} className="hover:text-white transition-colors cursor-pointer">
                  Тренажер До / После
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('methodology')} className="hover:text-white transition-colors cursor-pointer">
                  Спринт-методология
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('courses')} className="hover:text-white transition-colors cursor-pointer">
                  Тарифы и программы
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('instructors')} className="hover:text-white transition-colors cursor-pointer">
                  Экзаменаторы
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Free Materials */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm font-mono uppercase tracking-wider">Бесплатно</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); onOpenBooking(); }} className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                  <span>Диагностический Mock-тест</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); onOpenBooking(); }} className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                  <span>Гайд: Writing Task 2 на 8.0</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); onOpenBooking(); }} className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                  <span>50 идиом C1 для Speaking</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); onOpenBooking(); }} className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                  <span>Чек-лист дистракторов Listening</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contacts */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm font-mono uppercase tracking-wider">Контакты</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2 text-slate-300">
                <Send className="w-4 h-4 text-cyan-400" />
                <a href="https://t.me/" target="_blank" rel="noreferrer" className="hover:text-white">@velox_ielts_support</a>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-cyan-400" />
                <a href="mailto:support@velox-ielts.com" className="hover:text-white">support@velox-ielts.com</a>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Phone className="w-4 h-4 text-cyan-400" />
                <span>+7 (800) 555-35-90</span>
              </li>
              <li className="text-slate-500 pt-1">
                Ежедневно с 08:00 до 22:00 (МСК / GMT+3)
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} VELOX IELTS Academy. Все права защищены.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:underline">Политика конфиденциальности</a>
            <a href="#" className="hover:underline">Договор публичной оферты</a>
            <a href="#" className="hover:underline">Регламент гарантии результата</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
