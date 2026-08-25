'use client';

import React from 'react';
import { 
  Flame, 
  Zap, 
  Layers, 
  HelpCircle, 
  BotMessageSquare, 
  PenTool,
  BookOpen, 
  Volume2, 
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { UserStats, VocabWord } from '@/types';
import { SpeechService } from '@/lib/speech';

interface DashboardViewProps {
  stats: UserStats;
  words: VocabWord[];
  setActiveTab: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  stats,
  words,
  setActiveTab
}) => {
  // Word of the day
  const wordOfTheDay = words[0] || {
    word: 'Resilient',
    phonetic: '/rɪˈzɪl.jənt/',
    partOfSpeech: 'adjective',
    meaningTh: 'ยืดหยุ่น ฟื้นตัวเร็วเมื่อเจอปัญหา',
    exampleEn: 'She proved to be resilient in the face of continuous challenges.',
    exampleTh: 'เธอพิสูจน์ให้เห็นถึงความเข้มแข็งและลุกขึ้นสู้ใหม่ได้เสมอ'
  };

  const progressPercent = Math.min(100, Math.round((stats.dailyGoalProgress / stats.dailyGoalTarget) * 100));

  return (
    <div className="space-y-8 pb-16">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 text-white p-6 sm:p-8 shadow-xl shadow-indigo-500/15">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              ยินดีต้อนรับสู่ FluencyLab AI
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              สวัสดีผู้เรียนคนเก่ง! พร้อมฝึกภาษาอังกฤษวันนี้แล้วหรือยัง? 🚀
            </h1>
            <p className="text-indigo-100 text-sm sm:text-base max-w-xl">
              เป้าหมายวันนี้: ทำคะแนนให้ถึง {stats.dailyGoalTarget} XP เพื่อรักษา Streak ให้ต่อเนื่อง!
            </p>
          </div>

          {/* Daily Goal Gauge */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/20 min-w-[240px] flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-semibold text-indigo-100 mb-2">
              <span>เป้าหมายประจำวัน</span>
              <span>{stats.dailyGoalProgress} / {stats.dailyGoalTarget} XP</span>
            </div>
            <div className="w-full bg-black/20 rounded-full h-3 overflow-hidden p-0.5">
              <div 
                className="bg-gradient-to-r from-amber-400 to-orange-400 h-full rounded-full transition-all duration-500 shadow-sm"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-indigo-200">
              <span className="flex items-center gap-1 font-bold text-amber-300">
                <Flame className="w-3.5 h-3.5 fill-amber-300" />
                Streak: {stats.streak} วัน
              </span>
              <span>{progressPercent}% สำเร็จ</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Launch Cards */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            โหมดการฝึกฝนแนะนำ (Recommended Practice)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {/* Card 1: Flashcards */}
          <div 
            onClick={() => setActiveTab('vocab')}
            className="group cursor-pointer rounded-2xl bg-white dark:bg-slate-800/90 p-5 border border-indigo-50 dark:border-slate-700/60 shadow-sm hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-500/40 transition-all hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base mb-1">
              คำศัพท์ Flashcards
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
              ฝึกจำศัพท์ Spaced Repetition พร้อมส่งออก/นำเข้าคลังคำศัพท์
            </p>
            <div className="flex items-center text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
              <span>เริ่มท่องศัพท์</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Card 2: AI Writing Lab */}
          <div 
            onClick={() => setActiveTab('writing')}
            className="group cursor-pointer rounded-2xl bg-white dark:bg-slate-800/90 p-5 border border-indigo-50 dark:border-slate-700/60 shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-500/40 transition-all hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-indigo-600 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm">
              <PenTool className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-1.5 mb-1">
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">
                ตรวจการเขียน AI
              </h3>
              <span className="text-[10px] bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 font-bold px-1.5 py-0.5 rounded-sm">
                New
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
              ประเมิน CEFR, ตรวจแก้ไวยากรณ์, แนะนำคำศัพท์ และปรับโทนภาษา
            </p>
            <div className="flex items-center text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
              <span>เริ่มตรวจการเขียน</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Card 3: AI Tutor */}
          <div 
            onClick={() => setActiveTab('ai-tutor')}
            className="group cursor-pointer rounded-2xl bg-white dark:bg-slate-800/90 p-5 border border-indigo-50 dark:border-slate-700/60 shadow-sm hover:shadow-md hover:border-violet-200 dark:hover:border-violet-500/40 transition-all hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <BotMessageSquare className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">
                AI Speaking
              </h3>
              <span className="text-[10px] bg-violet-100 text-violet-700 dark:bg-violet-900/60 dark:text-violet-300 font-bold px-1.5 py-0.5 rounded-sm">
                AI
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
              จำลองบทสนทนาสถานการณ์จริง ฝึกพูดและรับคำแนะนำแกรมม่า
            </p>
            <div className="flex items-center text-xs font-bold text-violet-600 dark:text-violet-400 group-hover:translate-x-1 transition-transform">
              <span>เริ่มคุยกับ AI</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Card 4: Quiz Arena */}
          <div 
            onClick={() => setActiveTab('quiz')}
            className="group cursor-pointer rounded-2xl bg-white dark:bg-slate-800/90 p-5 border border-indigo-50 dark:border-slate-700/60 shadow-sm hover:shadow-md hover:border-amber-200 dark:hover:border-amber-500/40 transition-all hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base mb-1">
              ประลองควิซ
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
              ทดสอบความแม่นยำ เติมคำ เรียงประโยค และการฟังเสียงสะกดคำ
            </p>
            <div className="flex items-center text-xs font-bold text-amber-600 dark:text-amber-400 group-hover:translate-x-1 transition-transform">
              <span>เริ่มทำควิซ</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Card 5: Story Reader */}
          <div 
            onClick={() => setActiveTab('reader')}
            className="group cursor-pointer rounded-2xl bg-white dark:bg-slate-800/90 p-5 border border-indigo-50 dark:border-slate-700/60 shadow-sm hover:shadow-md hover:border-emerald-200 dark:hover:border-emerald-500/40 transition-all hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base mb-1">
              เรื่องสั้นฝึกอ่าน
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
              ฝึกอ่านบทความสั้น มีคำแปลและควิซทดสอบความเข้าใจเนื้อเรื่อง
            </p>
            <div className="flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform">
              <span>เริ่มอ่านเรื่องสั้น</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Word of the Day & Skill Mastery Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Word of the Day */}
        <div className="lg:col-span-2 rounded-3xl bg-white dark:bg-slate-800/90 p-6 border border-indigo-100 dark:border-slate-700/60 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 font-bold text-xs">
                🌟 Word of the Day
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                {wordOfTheDay.level}
              </span>
            </div>
            <button
              onClick={() => SpeechService.speak(wordOfTheDay.word)}
              className="p-2.5 rounded-full bg-indigo-50 hover:bg-indigo-100 dark:bg-slate-700 dark:hover:bg-slate-600 text-indigo-600 dark:text-indigo-400 transition-colors shadow-xs"
              title="ฟังเสียงอ่านคำศัพท์"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-baseline gap-3">
              <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {wordOfTheDay.word}
              </h3>
              <span className="text-slate-400 font-mono text-sm">
                {wordOfTheDay.phonetic}
              </span>
              <span className="text-xs italic text-indigo-600 dark:text-indigo-400 font-medium">
                ({wordOfTheDay.partOfSpeech})
              </span>
            </div>

            <p className="text-lg font-bold text-slate-800 dark:text-slate-200">
              {wordOfTheDay.meaningTh}
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  &ldquo;{wordOfTheDay.exampleEn}&rdquo;
                </p>
                <button
                  onClick={() => SpeechService.speak(wordOfTheDay.exampleEn)}
                  className="shrink-0 text-slate-400 hover:text-indigo-600 transition-colors p-1"
                  title="ฟังเสียงตัวอย่างประโยค"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {wordOfTheDay.exampleTh}
              </p>
            </div>
          </div>
        </div>

        {/* Learning Stats Summary */}
        <div className="rounded-3xl bg-white dark:bg-slate-800/90 p-6 border border-indigo-100 dark:border-slate-700/60 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              ความคืบหน้ารวม (Progress)
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                <span className="text-xs text-slate-600 dark:text-slate-400">คำศัพท์ที่จำได้แล้ว</span>
                <span className="font-extrabold text-indigo-600 dark:text-indigo-400">{stats.masteredWordIds.length} / {words.length} คำ</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                <span className="text-xs text-slate-600 dark:text-slate-400">ควิซที่ทำสำเร็จ</span>
                <span className="font-extrabold text-amber-600 dark:text-amber-400">{stats.quizzesCompleted} ชุด</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                <span className="text-xs text-slate-600 dark:text-slate-400">บทสนทนา AI</span>
                <span className="font-extrabold text-violet-600 dark:text-violet-400">{stats.conversationsDone} ครั้ง</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('achievements')}
            className="mt-6 w-full py-2.5 px-4 rounded-xl bg-indigo-50 dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-slate-600 font-bold text-xs transition-colors text-center"
          >
            ดูเหรียญรางวัลและความสำเร็จทั้งหมด 🏆
          </button>
        </div>

      </div>
    </div>
  );
};
