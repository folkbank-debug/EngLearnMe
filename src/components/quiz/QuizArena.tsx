'use client';

import React, { useState } from 'react';
import { 
  HelpCircle, 
  Volume2, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  ArrowRight, 
  RotateCcw, 
  Award,
  Lightbulb
} from 'lucide-react';
import { QuizQuestion } from '@/types';
import { SpeechService } from '@/lib/speech';
import confetti from 'canvas-confetti';

interface QuizArenaProps {
  quizzes: QuizQuestion[];
  onCompleteQuiz: (score: number, total: number) => void;
  onAddXP: (amount: number) => void;
}

export const QuizArena: React.FC<QuizArenaProps> = ({
  quizzes,
  onCompleteQuiz,
  onAddXP
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [reorderedWords, setReorderedWords] = useState<string[]>([]);
  const [spellInput, setSpellInput] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const question = quizzes[currentIdx];

  const handleSelectOption = (opt: string) => {
    if (isChecked) return;
    setSelectedOption(opt);
  };

  const handleToggleReorderWord = (word: string, isPool: boolean) => {
    if (isChecked) return;
    if (isPool) {
      setReorderedWords((prev) => [...prev, word]);
    } else {
      // remove from reorderedWords
      const idx = reorderedWords.indexOf(word);
      if (idx !== -1) {
        const next = [...reorderedWords];
        next.splice(idx, 1);
        setReorderedWords(next);
      }
    }
  };

  const handleCheckAnswer = () => {
    if (!question || isChecked) return;

    let correct = false;

    if (question.type === 'multiple-choice' || question.type === 'fill-blank') {
      correct = selectedOption === question.correctAnswer;
    } else if (question.type === 'reorder') {
      const correctArr = Array.isArray(question.correctAnswer)
        ? question.correctAnswer
        : [question.correctAnswer];
      correct = reorderedWords.join(' ').toLowerCase() === correctArr.join(' ').toLowerCase();
    } else if (question.type === 'listen-spell') {
      correct = spellInput.trim().toLowerCase() === String(question.correctAnswer).trim().toLowerCase();
    }

    setIsCorrect(correct);
    setIsChecked(true);

    if (correct) {
      setScore((prev) => prev + 1);
      onAddXP(15);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < quizzes.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setReorderedWords([]);
      setSpellInput('');
      setIsChecked(false);
      setIsCorrect(false);
      setShowHint(false);
    } else {
      // Quiz finished
      setIsQuizCompleted(true);
      const totalScore = score + (isCorrect ? 1 : 0);
      onCompleteQuiz(totalScore, quizzes.length);
      onAddXP(50); // Bonus for finishing full set
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.6 }
      });
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setReorderedWords([]);
    setSpellInput('');
    setIsChecked(false);
    setIsCorrect(false);
    setScore(0);
    setIsQuizCompleted(false);
    setShowHint(false);
  };

  if (isQuizCompleted) {
    const finalScore = score;
    const percentage = Math.round((finalScore / quizzes.length) * 100);

    return (
      <div className="max-w-xl mx-auto text-center py-12 px-6 bg-white dark:bg-slate-800/90 rounded-3xl border border-indigo-100 dark:border-slate-700 shadow-xl space-y-6">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/30 animate-bounce">
          <Award className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">
            ยินดีด้วย! ทำควิซสำเร็จแล้ว 🎉
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            คุณทำคะแนนได้ {finalScore} จาก {quizzes.length} ข้อ ({percentage}%)
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-slate-900/60 border border-indigo-100 dark:border-slate-700 flex items-center justify-around">
          <div>
            <div className="text-xs text-slate-500">คะแนนความถูกต้อง</div>
            <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{percentage}%</div>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
          <div>
            <div className="text-xs text-slate-500">XP ที่ได้รับ</div>
            <div className="text-2xl font-black text-amber-500">+{finalScore * 15 + 50} XP</div>
          </div>
        </div>

        <button
          onClick={handleRestartQuiz}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          ทำแบบทดสอบอีกครั้ง
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-16">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-indigo-600" />
            ประลองควิซภาษาอังกฤษ (Quiz Arena)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            ทดสอบความแม่นยำด้านคำศัพท์ ไวยากรณ์ และการฟัง
          </p>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
            ข้อ {currentIdx + 1} / {quizzes.length}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
        <div 
          className="bg-indigo-600 h-full transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / quizzes.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-indigo-100 dark:border-slate-700/60 shadow-lg space-y-6">
        
        {/* Question Type & Level Tag */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 rounded-lg">
            {question.type === 'multiple-choice' && '🎯 ปรนัย (Multiple Choice)'}
            {question.type === 'fill-blank' && '📝 เติมคำในช่องว่าง'}
            {question.type === 'reorder' && '🧩 เรียงลำดับประโยค'}
            {question.type === 'listen-spell' && '🎧 ฟังเสียงและสะกดคำ'}
          </span>

          <span className="text-xs font-bold text-slate-400">
            ระดับ: {question.level}
          </span>
        </div>

        {/* Prompt */}
        <div className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100 leading-relaxed">
            {question.prompt}
          </h2>

          {/* Audio Prompt button if available */}
          {question.audioPrompt && (
            <button
              onClick={() => SpeechService.speak(question.audioPrompt!)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-slate-700 dark:text-indigo-300 font-bold text-xs transition-colors"
            >
              <Volume2 className="w-4 h-4" />
              คลิกเพื่อฟังเสียงคำศัพท์ (Listen)
            </button>
          )}
        </div>

        {/* Interaction Area based on Type */}
        {/* 1. Multiple Choice / Fill in Blank */}
        {(question.type === 'multiple-choice' || question.type === 'fill-blank') && question.options && (
          <div className="grid grid-cols-1 gap-3">
            {question.options.map((opt, i) => {
              const isSelected = selectedOption === opt;
              let btnStyle = 'border-slate-200 dark:border-slate-700 hover:border-indigo-300 bg-slate-50/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-200';

              if (isChecked) {
                if (opt === question.correctAnswer) {
                  btnStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold';
                } else if (isSelected && opt !== question.correctAnswer) {
                  btnStyle = 'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 line-through';
                }
              } else if (isSelected) {
                btnStyle = 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 font-bold shadow-xs';
              }

              return (
                <button
                  key={i}
                  disabled={isChecked}
                  onClick={() => handleSelectOption(opt)}
                  className={`w-full p-4 rounded-2xl border-2 text-left text-sm sm:text-base transition-all flex items-center justify-between ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {isChecked && opt === question.correctAnswer && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  )}
                  {isChecked && isSelected && opt !== question.correctAnswer && (
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* 2. Sentence Reorder */}
        {question.type === 'reorder' && question.wordsForReorder && (
          <div className="space-y-4">
            {/* Built Sentence Dropzone */}
            <div className="min-h-[64px] p-3.5 rounded-2xl bg-indigo-50/50 dark:bg-slate-900 border-2 border-dashed border-indigo-200 dark:border-slate-700 flex flex-wrap gap-2 items-center">
              {reorderedWords.length === 0 ? (
                <span className="text-xs text-slate-400 italic">
                  แตะที่คำศัพท์ด้านล่างเพื่อจัดเรียงประโยค
                </span>
              ) : (
                reorderedWords.map((word, idx) => (
                  <button
                    key={idx}
                    disabled={isChecked}
                    onClick={() => handleToggleReorderWord(word, false)}
                    className="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm shadow-xs hover:bg-indigo-700 transition-colors"
                  >
                    {word}
                  </button>
                ))
              )}
            </div>

            {/* Word Chips Pool */}
            <div className="flex flex-wrap gap-2">
              {question.wordsForReorder.map((word, idx) => {
                const countInReordered = reorderedWords.filter((w) => w === word).length;
                const totalInPool = question.wordsForReorder!.filter((w) => w === word).length;
                const isUsed = countInReordered >= totalInPool;

                return (
                  <button
                    key={idx}
                    disabled={isChecked || isUsed}
                    onClick={() => handleToggleReorderWord(word, true)}
                    className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition-all ${
                      isUsed
                        ? 'opacity-30 border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-indigo-400 shadow-xs'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. Listen & Spell */}
        {question.type === 'listen-spell' && (
          <div className="space-y-3">
            <input
              type="text"
              disabled={isChecked}
              placeholder="พิมพ์คำศัพท์ภาษาอังกฤษที่ได้ยิน..."
              value={spellInput}
              onChange={(e) => setSpellInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !isChecked && handleCheckAnswer()}
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 focus:border-indigo-600 focus:outline-hidden text-base text-slate-900 dark:text-white"
            />
          </div>
        )}

        {/* Hint toggle */}
        {question.hint && !isChecked && (
          <div className="text-right">
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-xs font-semibold text-amber-600 hover:underline inline-flex items-center gap-1"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              {showHint ? `คำใบ้: ${question.hint}` : 'ขอคำใบ้'}
            </button>
          </div>
        )}

        {/* Explanation Card after Checked */}
        {isChecked && (
          <div className={`p-4 rounded-2xl border ${
            isCorrect 
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
          }`}>
            <div className="flex items-center gap-2 font-bold text-sm mb-1">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span>ถูกต้องยอดเยี่ยม! (+15 XP)</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                  <span>ยังไม่ถูกต้องนะ!</span>
                </>
              )}
            </div>
            <p className="text-xs leading-relaxed opacity-90 mt-1">
              {question.explanationTh}
            </p>
          </div>
        )}

        {/* Action Button */}
        <div>
          {!isChecked ? (
            <button
              onClick={handleCheckAnswer}
              className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-500/25 transition-all"
            >
              ตรวจคำตอบ (Check Answer)
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:opacity-95 text-white font-bold text-sm shadow-md shadow-indigo-500/25 transition-all flex items-center justify-center gap-2"
            >
              <span>{currentIdx + 1 < quizzes.length ? 'ข้อถัดไป' : 'ดูสรุปผลคะแนน'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
