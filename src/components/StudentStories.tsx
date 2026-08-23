import React, { useState } from 'react';
import { Play, Sparkles, Quote, Award, CheckCircle2, GraduationCap, MapPin, Building2 } from 'lucide-react';

interface Story {
  id: string;
  name: string;
  avatar: string;
  universityOrCompany: string;
  country: string;
  score: string;
  timeline: string;
  headline: string;
  videoDuration: string;
  quote: string;
  tags: string[];
}

const STORIES: Story[] = [
  {
    id: 'story-1',
    name: 'Камилла Саттарова',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    universityOrCompany: 'University College London (UCL)',
    country: 'Великобритания',
    score: 'Band 8.0 (L:9.0, R:8.5, W:7.5, S:7.5)',
    timeline: '8 недель',
    headline: 'Как поступить на LLM в Лондон со стипендией 100%',
    videoDuration: '4:15 мин',
    quote: 'Без 7.5 за Writing мою заявку даже не стали бы рассматривать. Velox выстроили мне идеальный каркас аргументации.',
    tags: ['Master of Laws', 'Full Scholarship', 'Academic']
  },
  {
    id: 'story-2',
    name: 'Александр Морозов',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    universityOrCompany: 'Booking.com (Амстердам)',
    country: 'Нидерланды',
    score: 'Band 7.5 (L:8.5, R:8.0, W:7.0, S:7.5)',
    timeline: '7 недель',
    headline: 'Оффер в европейский бигтех за 2 месяца',
    videoDuration: '3:40 мин',
    quote: 'Занимался прямо после работы по 1.5 часа. Спринт-формат с ежедневными аудио-разборами идеально вписался в график.',
    tags: ['Tech Relocation', 'Knowledge Migrant', 'General Training']
  },
  {
    id: 'story-3',
    name: 'Данияр Жумабеков',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    universityOrCompany: 'NUS Business School (Сингапур)',
    country: 'Сингапур',
    score: 'Band 8.0 (L:8.5, R:8.5, W:7.5, S:8.0)',
    timeline: '7 недель',
    headline: 'Поступление на топовый MBA в Азии с первой попытки',
    videoDuration: '5:10 мин',
    quote: 'Экзаменатор научил меня экономить 10 минут на Task 1 и сразу распознавать дистракторы в Listening Section 4.',
    tags: ['MBA NUS', 'Asia Top-1', 'Academic']
  }
];

export const StudentStories: React.FC = () => {
  const [activeStory, setActiveStory] = useState<Story>(STORIES[0]);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  return (
    <section className="py-20 md:py-28 bg-oxford-950 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold tracking-wide">
            <GraduationCap className="w-3.5 h-3.5" /> ИСТОРИИ ПОСТУПЛЕНИЯ И РЕЛОКАЦИИ
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight">
            Где учатся и работают наши{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              выпускники 7.5+
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Посмотрите видео-интервью и узнайте, как высокий балл IELTS открыл двери в лучшие университеты мира и международные компании.
          </p>
        </div>

        {/* Featured Video Player / Case Spotlight */}
        <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-6 md:p-8 shadow-2xl backdrop-blur-xl mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Video Box / Simulation */}
            <div className="lg:col-span-7 relative rounded-2xl bg-slate-950 border border-slate-800 aspect-video overflow-hidden group flex items-center justify-center">
              <img
                src={activeStory.avatar}
                alt={activeStory.name}
                className="absolute inset-0 w-full h-full object-cover opacity-30 filter blur-sm scale-105 group-hover:scale-100 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

              {/* Play Button or Playing State */}
              <div className="relative z-10 text-center space-y-3">
                <button
                  onClick={() => setIsPlayingVideo(!isPlayingVideo)}
                  className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white flex items-center justify-center mx-auto shadow-glow-blue hover:scale-110 transition-all cursor-pointer"
                >
                  <Play className="w-6 h-6 fill-white ml-1" />
                </button>
                <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  Смотреть интервью ({activeStory.videoDuration})
                </div>
                <div className="text-[11px] text-cyan-400 font-mono">
                  {activeStory.headline}
                </div>
              </div>

              {/* Top Pill on Video */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-900/90 border border-slate-700/80 px-3 py-1 rounded-full text-xs font-mono font-bold text-amber-400">
                <Award className="w-3.5 h-3.5" /> {activeStory.score}
              </div>
            </div>

            {/* Case Info (Right 5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-cyan-400 font-bold uppercase">Кейс выпускника:</span>
                  <span className="text-xs font-mono text-slate-400">• Спринт {activeStory.timeline}</span>
                </div>
                <h3 className="text-2xl font-black text-white">{activeStory.name}</h3>
                <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                  <Building2 className="w-4 h-4 text-emerald-400" />
                  <span>{activeStory.universityOrCompany} ({activeStory.country})</span>
                </div>
              </div>

              <blockquote className="text-sm text-slate-300 italic bg-slate-950 p-4 rounded-xl border border-slate-800/80 leading-relaxed">
                <Quote className="w-5 h-5 text-cyan-400 mb-1 opacity-70" />
                "{activeStory.quote}"
              </blockquote>

              <div className="flex flex-wrap gap-2">
                {activeStory.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

            </div>

          </div>
        </div>

        {/* Thumbnail Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STORIES.map((story) => (
            <button
              key={story.id}
              onClick={() => { setActiveStory(story); setIsPlayingVideo(false); }}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-4 ${
                activeStory.id === story.id
                  ? 'bg-slate-900 border-cyan-500/50 shadow-glow-cyan'
                  : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
              }`}
            >
              <img
                src={story.avatar}
                alt={story.name}
                className="w-12 h-12 rounded-xl object-cover ring-2 ring-slate-700"
              />
              <div className="min-w-0">
                <div className="font-bold text-white text-sm truncate">{story.name}</div>
                <div className="text-xs text-amber-400 font-mono font-bold">{story.score.split(' ')[0]} {story.score.split(' ')[1]}</div>
                <div className="text-[11px] text-slate-400 truncate">{story.universityOrCompany}</div>
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
