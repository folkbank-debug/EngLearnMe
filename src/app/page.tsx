'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { DashboardView } from '@/components/dashboard/DashboardView';
import { FlashcardDeck } from '@/components/flashcards/FlashcardDeck';
import { WritingLab } from '@/components/writing/WritingLab';
import { QuizArena } from '@/components/quiz/QuizArena';
import { AITutorChat } from '@/components/ai-tutor/AITutorChat';
import { StoryReader } from '@/components/reader/StoryReader';
import { QuestsAndBadges } from '@/components/gamification/QuestsAndBadges';
import { SettingsModal } from '@/components/settings/SettingsModal';
import { StorageService } from '@/lib/storage';
import { INITIAL_QUIZZES } from '@/data/quizzesData';
import { UserStats, VocabWord } from '@/types';

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [stats, setStats] = useState<UserStats>(StorageService.getStats());
  const [words, setWords] = useState<VocabWord[]>(StorageService.getVocabulary());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setStats(StorageService.getStats());
    setWords(StorageService.getVocabulary());
  }, []);

  const handleAddXP = (amount: number) => {
    const updated = StorageService.addXP(amount);
    setStats({ ...updated });
  };

  const handleUpdateWordStatus = (wordId: string, isMastered: boolean) => {
    StorageService.updateWordStatus(wordId, isMastered);
    setWords(StorageService.getVocabulary());
    setStats(StorageService.getStats());
  };

  const handleAddCustomWord = (newWord: Omit<VocabWord, 'id'>) => {
    StorageService.addCustomWord(newWord);
    setWords(StorageService.getVocabulary());
  };

  const handleCompleteQuiz = (score: number, total: number) => {
    const currentStats = StorageService.getStats();
    currentStats.quizzesCompleted += 1;
    StorageService.saveStats(currentStats);
    setStats({ ...currentStats });
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-bold text-slate-600 dark:text-slate-400">
            กำลังโหลด FluencyLab AI...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Top Navigation */}
      <Navbar
        stats={stats}
        onOpenSettings={() => setIsSettingsOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Layout Body */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Content View Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <DashboardView
              stats={stats}
              words={words}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'vocab' && (
            <FlashcardDeck
              words={words}
              onUpdateWordStatus={handleUpdateWordStatus}
              onAddXP={handleAddXP}
              onAddCustomWord={handleAddCustomWord}
            />
          )}

          {activeTab === 'writing' && (
            <WritingLab
              onAddXP={handleAddXP}
              onOpenSettings={() => setIsSettingsOpen(true)}
            />
          )}

          {activeTab === 'quiz' && (
            <QuizArena
              quizzes={INITIAL_QUIZZES}
              onCompleteQuiz={handleCompleteQuiz}
              onAddXP={handleAddXP}
            />
          )}

          {activeTab === 'ai-tutor' && (
            <AITutorChat
              onAddXP={handleAddXP}
              onOpenSettings={() => setIsSettingsOpen(true)}
            />
          )}

          {activeTab === 'reader' && (
            <StoryReader onAddXP={handleAddXP} />
          )}

          {activeTab === 'achievements' && (
            <QuestsAndBadges stats={stats} />
          )}
        </main>
      </div>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}
