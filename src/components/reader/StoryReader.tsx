'use client';

import React, { useState } from 'react';
import { 
  BookOpen, 
  Volume2, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Sparkles, 
  ArrowLeft,
  HelpCircle,
  Award
} from 'lucide-react';
import { StoryItem } from '@/types';
import { INITIAL_STORIES } from '@/data/storiesData';
import { SpeechService } from '@/lib/speech';
import confetti from 'canvas-confetti';

interface StoryReaderProps {
  onAddXP: (amount: number) => void;
}

export const StoryReader: React.FC<StoryReaderProps> = ({ onAddXP }) => {
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);
  const [activeSentenceId, setActiveSentenceId] = useState<string | null>(null);
  const [showAllTranslations, setShowAllTranslations] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);

  const handleSelectStory = (story: StoryItem) => {
    setSelectedStory(story);
    setActiveSentenceId(null);
    setShowAllTranslations(false);
    setQuizAnswers({});
    setIsQuizSubmitted(false);
  };

  const handleBackToList = () => {
    setSelectedStory(null);
  };

  const handlePlayStoryAudio = () => {
    if (!selectedStory) return;
    const fullText = selectedStory.paragraphs
      .map((p) => p.sentences.map((s) => s.en).join(' '))
      .join('. ');
    SpeechService.speak(fullText);
  };

  const handleCheckQuiz = () => {
    if (!selectedStory) return;
    setIsQuizSubmitted(true);
    let correctCount = 0;
    selectedStory.comprehensionQuiz.forEach((q, idx) => {
      if (quizAnswers[idx] === q.answer) {
        correctCount += 1;
      }
    });

    onAddXP(correctCount * 20 + 30);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.7 }
    });
  };

  return (
    <div className="space-y-6 pb-16 max-w-4xl mx-auto">
      {/* View 1: Stories Catalog */}
      {!selectedStory ? (
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-emerald-600" />
              คลังเรื่องสั้นฝึกอ่าน (Graded Reader)
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              ฝึกอ่านภาษาอังกฤษทีละประโยค มีคำแปลไทยเทียบเคียง และควิซทดสอบความเข้าใจ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INITIAL_STORIES.map((story) => (
              <div
                key={story.id}
                onClick={() => handleSelectStory(story)}
                className="group cursor-pointer rounded-3xl bg-white dark:bg-slate-800 p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:border-emerald-300 dark:hover:border-emerald-500/40 transition-all hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{story.coverEmoji}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {story.level}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {story.readTimeMinutes} นาที
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {story.titleTh}
                  </p>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {story.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">
                    {story.vocabulary.length} คำศัพท์หลัก
                  </span>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform">
                    อ่านเรื่องนี้ →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* View 2: Story Reader View */
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              onClick={handleBackToList}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-emerald-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              กลับไปหน้ารวมเรื่องสั้น
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowAllTranslations(!showAllTranslations)}
                className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-colors ${
                  showAllTranslations
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-white dark:bg-slate-800 border-slate-200 text-slate-600'
                }`}
              >
                {showAllTranslations ? '🇹🇭 ซ่อนคำแปลทั้งหมด' : '🇹🇭 แสดงคำแปลทั้งหมด'}
              </button>

              <button
                onClick={handlePlayStoryAudio}
                className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-emerald-600/20"
              >
                <Volume2 className="w-4 h-4" />
                ฟังเสียงอ่านทั้งเรื่อง
              </button>
            </div>
          </div>

          {/* Story Container */}
          <div className="rounded-3xl bg-white dark:bg-slate-800 p-6 sm:p-10 border border-emerald-100 dark:border-slate-700/60 shadow-lg space-y-8">
            {/* Title */}
            <div className="text-center space-y-2 border-b border-slate-100 dark:border-slate-700 pb-6">
              <span className="text-4xl">{selectedStory.coverEmoji}</span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {selectedStory.title}
              </h2>
              <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                {selectedStory.titleTh}
              </p>
            </div>

            {/* Interactive Sentence-by-sentence Reader */}
            <div className="space-y-6">
              {selectedStory.paragraphs.map((p, pIdx) => (
                <div key={pIdx} className="space-y-3">
                  {p.sentences.map((sent) => {
                    const isActive = activeSentenceId === sent.id;
                    const showTranslation = showAllTranslations || isActive;

                    return (
                      <div
                        key={sent.id}
                        onClick={() => setActiveSentenceId(isActive ? null : sent.id)}
                        className={`p-3.5 rounded-2xl cursor-pointer transition-all border ${
                          isActive
                            ? 'bg-emerald-50/80 dark:bg-slate-700/70 border-emerald-300 dark:border-emerald-500 shadow-xs'
                            : 'bg-transparent hover:bg-slate-50 dark:hover:bg-slate-700/30 border-transparent'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-base sm:text-lg font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                            {sent.en}
                          </p>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              SpeechService.speak(sent.en);
                            }}
                            className="shrink-0 p-1.5 rounded-full text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-slate-600 transition-colors"
                            title="ฟังเสียงประโยคนี้"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>

                        {showTranslation && (
                          <p className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-300 font-medium mt-1.5 pt-1.5 border-t border-emerald-100 dark:border-slate-600">
                            🇹🇭 {sent.th}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Key Vocabulary Shelf */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-4">
              <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                คำศัพท์สำคัญในเรื่องนี้ (Key Vocabulary)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedStory.vocabulary.map((vocab, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-sm text-slate-900 dark:text-white">
                        {vocab.word} <span className="text-xs text-slate-400 font-mono font-normal">{vocab.phonetic}</span>
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                        {vocab.meaningTh}
                      </div>
                    </div>
                    <button
                      onClick={() => SpeechService.speak(vocab.word)}
                      className="p-1.5 text-slate-400 hover:text-emerald-600 transition-colors"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Comprehension Quiz Section */}
            <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-700">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-emerald-600" />
                แบบทดสอบความเข้าใจเนื้อเรื่อง (Comprehension Check)
              </h3>

              <div className="space-y-6">
                {selectedStory.comprehensionQuiz.map((quiz, qIdx) => (
                  <div key={qIdx} className="space-y-3 p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-700">
                    <p className="font-bold text-sm text-slate-800 dark:text-slate-200">
                      {qIdx + 1}. {quiz.question}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {quiz.options.map((opt, oIdx) => {
                        const isSelected = quizAnswers[qIdx] === oIdx;
                        let btnStyle = 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300';

                        if (isQuizSubmitted) {
                          if (oIdx === quiz.answer) {
                            btnStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold';
                          } else if (isSelected && oIdx !== quiz.answer) {
                            btnStyle = 'border-rose-500 bg-rose-50 dark:bg-rose-950 text-rose-800 dark:text-rose-300 line-through';
                          }
                        } else if (isSelected) {
                          btnStyle = 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold';
                        }

                        return (
                          <button
                            key={oIdx}
                            disabled={isQuizSubmitted}
                            onClick={() => setQuizAnswers({ ...quizAnswers, [qIdx]: oIdx })}
                            className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {isQuizSubmitted && oIdx === quiz.answer && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isQuizSubmitted && (
                      <p className="text-xs text-slate-500 italic mt-2">
                        💡 เฉลย: {quiz.explanation}
                      </p>
                    )}
                  </div>
                ))}

                {!isQuizSubmitted ? (
                  <button
                    onClick={handleCheckQuiz}
                    disabled={Object.keys(quizAnswers).length < selectedStory.comprehensionQuiz.length}
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-sm shadow-md shadow-emerald-600/20"
                  >
                    ส่งคำตอบและรับ XP (+50 XP)
                  </button>
                ) : (
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold text-center text-sm">
                    ✨ บันทึกคะแนนและเพิ่ม XP ให้คุณเรียบร้อยแล้ว!
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
