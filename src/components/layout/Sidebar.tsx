'use client';

import React from 'react';
import { 
  LayoutDashboard, 
  Layers, 
  HelpCircle, 
  BotMessageSquare, 
  PenTool,
  BookOpen, 
  Trophy
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    {
      id: 'dashboard',
      label: 'ภาพรวม',
      sublabel: 'Dashboard',
      icon: LayoutDashboard,
      badge: null
    },
    {
      id: 'vocab',
      label: 'คลังคำศัพท์ Flashcards',
      sublabel: 'Vocabulary & SRS',
      icon: Layers,
      badge: 'Hot'
    },
    {
      id: 'writing',
      label: 'ตรวจการเขียน Writing Lab',
      sublabel: 'AI Essay & Grammar',
      icon: PenTool,
      badge: 'New AI'
    },
    {
      id: 'ai-tutor',
      label: 'ผู้ช่วยสนทนา AI Tutor',
      sublabel: 'AI Roleplay & Voice',
      icon: BotMessageSquare,
      badge: 'AI Powered'
    },
    {
      id: 'quiz',
      label: 'ประลองควิซ & ไวยากรณ์',
      sublabel: 'Quiz Arena',
      icon: HelpCircle,
      badge: null
    },
    {
      id: 'reader',
      label: 'เรื่องสั้นฝึกอ่าน',
      sublabel: 'Story Reader',
      icon: BookOpen,
      badge: null
    },
    {
      id: 'achievements',
      label: 'ภารกิจและเหรียญรางวัล',
      sublabel: 'Quests & Badges',
      icon: Trophy,
      badge: null
    }
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 shrink-0 border-r border-indigo-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 p-4 space-y-2 min-h-[calc(100vh-4rem)]">
        <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          เมนูหลัก (Learning Hub)
        </div>

        <nav className="space-y-1.5 flex-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all text-left font-medium text-sm group ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/25 font-semibold translate-x-1'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-800/80 hover:text-indigo-600 dark:hover:text-indigo-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-xl transition-colors ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-100 dark:group-hover:bg-slate-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="leading-tight">{item.label}</div>
                    <div
                      className={`text-xs ${
                        isActive ? 'text-indigo-100' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {item.sublabel}
                    </div>
                  </div>
                </div>

                {item.badge && (
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : item.badge === 'AI Powered'
                        ? 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300'
                        : 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Motivational Card */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-slate-800 dark:to-slate-800/50 border border-indigo-100 dark:border-slate-700/60">
          <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-1">
            💡 Pro Tip of the Day
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            ฝึกพูดภาษาอังกฤษออกเสียงวันละ 10 นาที จะช่วยให้ลิ้นและกล้ามเนื้อรูปปากจดจำได้เร็วขึ้นถึง 3 เท่า!
          </p>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 px-2 py-2 flex items-center justify-around">
        {menuItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
                isActive
                  ? 'text-indigo-600 dark:text-indigo-400 font-bold scale-105'
                  : 'text-slate-500 hover:text-indigo-600 dark:text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-1 line-clamp-1">{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    </>
  );
};
