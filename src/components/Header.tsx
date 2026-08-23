import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Menu, X } from 'lucide-react';
import { SUCCESS_METRICS } from '../data/studentsData';

interface HeaderProps {
  onOpenBooking: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking, onScrollToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Результаты 7.0–8.5', id: 'results' },
    { label: 'Калькулятор срока', id: 'calculator' },
    { label: 'До / После', id: 'sandbox' },
    { label: 'Спринт-методология', id: 'methodology' },
    { label: 'Курсы', id: 'courses' },
    { label: 'Экзаменаторы', id: 'instructors' },
    { label: 'FAQ', id: 'faq' },
  ];

  const handleNavClick = (id: string) => {
    onScrollToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Real-time Proof Ticker */}
      <div className="bg-oxford-950 border-b border-slate-800 text-xs py-2 px-4 text-slate-300 font-mono tracking-wide relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-400 font-semibold uppercase text-[11px] tracking-wider">Live результат:</span>
            <span className="hidden sm:inline text-slate-300">
              Сдано тестов в этом месяце: <strong className="text-white">{SUCCESS_METRICS.testsPassedThisMonth}</strong>
            </span>
            <span className="text-slate-500 hidden sm:inline">•</span>
            <span className="text-slate-300">
              Средний балл выпускников: <strong className="text-amber-400">Band {SUCCESS_METRICS.averageScore}</strong>
            </span>
            <span className="text-slate-500 hidden md:inline">•</span>
            <span className="hidden md:inline text-slate-300">
              Сдача на целевой балл с 1-й попытки: <strong className="text-cyan-400">{SUCCESS_METRICS.firstTimePassRate}</strong>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Официальный формат British Council / IDP
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-oxford-950/90 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-500 flex items-center justify-center shadow-glow-blue group-hover:scale-105 transition-transform">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-extrabold text-xl tracking-tight text-white">VELOX</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-600/30 border border-blue-500/40 text-blue-300">
                    IELTS
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 font-medium tracking-wide">
                  Спринт-подготовка к 7.0–8.5
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Header Right Actions */}
            <div className="hidden sm:flex items-center gap-3">
              <button
                onClick={onOpenBooking}
                className="relative group overflow-hidden px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-semibold shadow-glow-blue hover:shadow-cyan-500/30 transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-cyan-200" />
                <span>Бесплатный Mock-тест</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-oxford-950/98 backdrop-blur-2xl border-b border-slate-800 px-4 pt-4 pb-6 mt-3 space-y-3">
            <div className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/60 rounded-lg flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </button>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-800">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-semibold text-center flex items-center justify-center gap-2 shadow-glow-blue"
              >
                <Sparkles className="w-4 h-4" />
                <span>Записаться на бесплатный пробный тест</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
