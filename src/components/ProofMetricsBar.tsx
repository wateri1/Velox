import React from 'react';
import { Award, Users, Clock, ShieldCheck, Target, Sparkles } from 'lucide-react';
import { SUCCESS_METRICS } from '../data/studentsData';

export const ProofMetricsBar: React.FC = () => {
  const stats = [
    {
      icon: Award,
      value: 'Band 7.4',
      label: 'Средний результат',
      sublabel: 'при среднемировом показателе 6.2',
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
      borderColor: 'border-amber-500/20'
    },
    {
      icon: Target,
      value: SUCCESS_METRICS.firstTimePassRate,
      label: 'Сдача с 1-й попытки',
      sublabel: 'на целевой балл (7.0, 7.5, 8.0+)',
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      borderColor: 'border-cyan-500/20'
    },
    {
      icon: Clock,
      value: SUCCESS_METRICS.averageWeeksToTarget,
      label: 'Средний срок подготовки',
      sublabel: 'вместо 8–12 месяцев на стандартных курсах',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20'
    },
    {
      icon: Users,
      value: SUCCESS_METRICS.totalStudentsTrained,
      label: 'Успешных студентов',
      sublabel: 'поступили в Oxbridge, UCL, TUM, NUS и иммигрировали',
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/20'
    }
  ];

  return (
    <section className="py-12 bg-slate-950/90 border-y border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div 
                key={idx} 
                className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/90 hover:border-slate-700 transition-all hover:bg-slate-900/80 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${stat.bgColor} ${stat.borderColor} border ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                    Верифицировано
                  </span>
                </div>
                <div className={`text-3xl sm:text-4xl font-display font-black tracking-tight ${stat.color} font-mono mb-1`}>
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-white mb-1">
                  {stat.label}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {stat.sublabel}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
