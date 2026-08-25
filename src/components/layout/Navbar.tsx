'use client';

import React from 'react';
import { Flame, Zap, Award, Settings, Sparkles } from 'lucide-react';
import { UserStats } from '@/types';

interface NavbarProps {
  stats: UserStats;
  onOpenSettings: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  stats,
  onOpenSettings,
  activeTab,
  setActiveTab
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-indigo-100 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              FluencyLab AI
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              Pro
            </span>
          </div>
        </div>

        {/* Stats and Indicators */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Streak */}
          <div 
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900/60 text-orange-600 dark:text-orange-400 font-bold text-sm shadow-xs"
            title={`${stats.streak} วันติดต่อกัน`}
          >
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-bounce" />
            <span>{stats.streak}</span>
            <span className="hidden md:inline text-xs font-normal text-orange-700/80 dark:text-orange-300/80">วัน Streak</span>
          </div>

          {/* XP */}
          <div 
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-amber-700 dark:text-amber-400 font-bold text-sm shadow-xs"
            title={`${stats.xp} XP`}
          >
            <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>{stats.xp}</span>
            <span className="hidden md:inline text-xs font-normal text-amber-700/80 dark:text-amber-300/80">XP</span>
          </div>

          {/* Level */}
          <div 
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-bold text-sm shadow-xs"
          >
            <Award className="w-4 h-4 text-indigo-500" />
            <span>Lv.{stats.level}</span>
          </div>

          {/* Settings Button */}
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="ตั้งค่าและ API Key"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>

      </div>
    </header>
  );
};
