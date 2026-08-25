'use client';

import React from 'react';
import { 
  Trophy, 
  Flame, 
  CheckCircle2, 
  Lock, 
  Sparkles, 
  Zap, 
  Award,
  Star
} from 'lucide-react';
import { UserStats } from '@/types';
import { INITIAL_ACHIEVEMENTS } from '@/data/achievementsData';

interface QuestsAndBadgesProps {
  stats: UserStats;
}

export const QuestsAndBadges: React.FC<QuestsAndBadgesProps> = ({ stats }) => {
  // Daily Quests
  const dailyQuests = [
    {
      id: 'q-1',
      title: 'ทบทวนคำศัพท์ Flashcard 5 คำ',
      target: 5,
      current: Math.min(5, stats.masteredWordIds.length),
      rewardXP: 30
    },
    {
      id: 'q-2',
      title: 'ฝึกสนทนากับ AI Tutor 1 ครั้ง',
      target: 1,
      current: Math.min(1, stats.conversationsDone),
      rewardXP: 40
    },
    {
      id: 'q-3',
      title: 'ทำควิซภาษาอังกฤษได้คะแนนเต็ม',
      target: 1,
      current: Math.min(1, stats.quizzesCompleted),
      rewardXP: 50
    }
  ];

  return (
    <div className="space-y-8 pb-16 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Trophy className="w-6 h-6 text-amber-500" />
          ภารกิจและเหรียญรางวัล (Quests & Achievements)
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          สะสมเหรียญรางวัล พิชิตภารกิจประจำวัน และเพิ่มระดับ Level ของคุณ
        </p>
      </div>

      {/* Level Tier Hero */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 p-6 sm:p-8 text-white shadow-xl shadow-orange-500/20 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
            ระดับปัจจุบัน (Current Rank)
          </span>
          <h2 className="text-3xl font-black">
            Level {stats.level} : {stats.level === 1 ? 'Novice Explorer' : stats.level < 5 ? 'Language Adventurer' : 'Fluency Master'}
          </h2>
          <p className="text-xs sm:text-sm text-amber-100 max-w-md">
            สะสม XP ต่อไปเพื่อปลดล็อกเหรียญตราและสิทธิพิเศษเพิ่มเติม!
          </p>
        </div>

        <div className="text-center bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/20 shrink-0 min-w-[180px]">
          <div className="text-xs text-amber-100 font-semibold mb-1">XP ทั้งหมด</div>
          <div className="text-3xl font-black flex items-center justify-center gap-1">
            <Zap className="w-6 h-6 fill-yellow-300 text-yellow-300" />
            <span>{stats.xp}</span>
          </div>
          <div className="text-[11px] text-amber-200 mt-1">
            อีก {stats.level * 150 - stats.xp > 0 ? stats.level * 150 - stats.xp : 50} XP สู่ Level {stats.level + 1}
          </div>
        </div>
      </div>

      {/* Daily Quests Section */}
      <div className="rounded-3xl bg-white dark:bg-slate-800 p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500" />
            ภารกิจประจำวัน (Daily Quests)
          </h2>
          <span className="text-xs font-bold text-amber-600 bg-amber-50 dark:bg-amber-950 px-2.5 py-1 rounded-full">
            รีเซ็ตทุกเที่ยงคืน
          </span>
        </div>

        <div className="space-y-3">
          {dailyQuests.map((quest) => {
            const isCompleted = quest.current >= quest.target;
            const percent = Math.round((quest.current / quest.target) * 100);

            return (
              <div
                key={quest.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-600" />
                    )}
                    <span className={`text-sm font-bold ${isCompleted ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-200'}`}>
                      {quest.title}
                    </span>
                  </div>

                  {/* Mini Progress */}
                  <div className="w-full max-w-xs bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${isCompleted ? 'bg-emerald-500' : 'bg-amber-500'} transition-all`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3">
                  <span className="text-xs font-semibold text-slate-400">
                    {quest.current} / {quest.target}
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 text-xs font-bold flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    +{quest.rewardXP} XP
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Badges & Achievements Grid */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-600" />
          เหรียญตราเกียรติยศ (Badges Collection)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INITIAL_ACHIEVEMENTS.map((ach) => {
            const isUnlocked = stats.unlockedAchievements.includes(ach.id) || (ach.id === 'ach-first-word');

            return (
              <div
                key={ach.id}
                className={`rounded-2xl p-5 border transition-all ${
                  isUnlocked
                    ? 'bg-white dark:bg-slate-800 border-amber-200 dark:border-amber-900/60 shadow-sm'
                    : 'bg-slate-50/70 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl">{ach.icon}</span>
                  {isUnlocked ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      ปลดล็อกแล้ว ✓
                    </span>
                  ) : (
                    <Lock className="w-4 h-4 text-slate-400" />
                  )}
                </div>

                <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-0.5">
                  {ach.titleTh}
                </h3>
                <p className="text-xs text-slate-400 font-medium mb-2">
                  {ach.title}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
                  {ach.description}
                </p>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
                  <span className="text-slate-400">รางวัล</span>
                  <span className="font-bold text-amber-600 dark:text-amber-400">+{ach.rewardXP} XP</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
