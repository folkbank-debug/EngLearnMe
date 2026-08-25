'use client';

import React, { useState } from 'react';
import { 
  PenTool, 
  Sparkles, 
  Send, 
  RotateCcw, 
  Volume2, 
  Copy, 
  Check, 
  BookOpen, 
  Award, 
  AlertCircle, 
  CheckCircle2, 
  TrendingUp, 
  Layers, 
  ArrowRight,
  Lightbulb,
  FileText,
  Clock,
  Settings2,
  Trash2,
  ChevronRight
} from 'lucide-react';
import { WritingPrompt, WritingTone, CEFRLevel, WritingEvaluationResult, WritingSubmission } from '@/types';
import { INITIAL_WRITING_PROMPTS } from '@/data/writingPromptsData';
import { SpeechService } from '@/lib/speech';
import { StorageService } from '@/lib/storage';
import confetti from 'canvas-confetti';

interface WritingLabProps {
  onAddXP: (amount: number) => void;
  onOpenSettings: () => void;
}

export const WritingLab: React.FC<WritingLabProps> = ({ onAddXP, onOpenSettings }) => {
  const [selectedPrompt, setSelectedPrompt] = useState<WritingPrompt | null>(INITIAL_WRITING_PROMPTS[0]);
  const [tone, setTone] = useState<WritingTone>('business');
  const [targetLevel, setTargetLevel] = useState<CEFRLevel>('B2');
  const [customPrompt, setCustomPrompt] = useState('');
  const [isFreeWriting, setIsFreeWriting] = useState(false);
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [evaluation, setEvaluation] = useState<WritingEvaluationResult | null>(null);
  const [activeDiffTab, setActiveDiffTab] = useState<'improved' | 'original'>('improved');
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<WritingSubmission[]>([]);

  // Text statistics
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const charCount = text.length;
  const readTimeSeconds = Math.max(1, Math.round((wordCount / 180) * 60));

  const handleSelectPrompt = (prompt: WritingPrompt) => {
    setSelectedPrompt(prompt);
    setIsFreeWriting(false);
    setTone(prompt.tone);
    setTargetLevel(prompt.level);
    setText('');
    setEvaluation(null);
  };

  const handleToggleFreeWriting = () => {
    setIsFreeWriting(true);
    setSelectedPrompt(null);
    setText('');
    setEvaluation(null);
  };

  const handleLoadSample = () => {
    if (selectedPrompt?.sampleAnswer) {
      setText(selectedPrompt.sampleAnswer);
    } else {
      setText("Dear Mr. Smith, I am writing to ask about the meeting schedule for next week. I want to know if Monday at 10 AM is very good for you. We have a big problem with the delivery date and need to talk about it.");
    }
  };

  const handleEvaluate = async () => {
    if (!text.trim() || isLoading) return;

    setIsLoading(true);
    setEvaluation(null);

    const topic = isFreeWriting 
      ? (customPrompt.trim() || 'General Free Writing')
      : (selectedPrompt?.title || 'English Writing');

    try {
      const settings = StorageService.getSettings();
      const res = await fetch('/api/ai/writing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          topic,
          tone,
          targetLevel,
          customApiKey: settings.geminiApiKey
        })
      });

      const data: WritingEvaluationResult = await res.json();
      setEvaluation(data);

      // Add XP & Celebration
      onAddXP(30);
      confetti({
        particleCount: 50,
        spread: 80,
        origin: { y: 0.7 }
      });

      // Save to local history
      const newSubmission: WritingSubmission = {
        id: `sub-${Date.now()}`,
        promptTitle: topic,
        tone,
        originalText: text,
        evaluation: data,
        timestamp: Date.now()
      };
      setHistory((prev) => [newSubmission, ...prev.slice(0, 9)]);

    } catch (err) {
      console.error('Failed to evaluate text:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyImproved = () => {
    if (!evaluation?.improvedText) return;
    navigator.clipboard.writeText(evaluation.improvedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 pb-16 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <PenTool className="w-6 h-6 text-indigo-600" />
            <span>ห้องตรวจการเขียนอัจฉริยะ (AI Writing Lab)</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
              Gemini 2.5
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            ฝึกเขียนเรียงความ อีเมล และบทความ พร้อมระบบวิเคราะห์ CEFR, ชี้จุดผิดไวยากรณ์ และแนะนำสำนวนสละสลวย
          </p>
        </div>

        <button
          onClick={onOpenSettings}
          className="self-start sm:self-auto px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 font-semibold text-xs flex items-center gap-2 shadow-xs"
        >
          <Settings2 className="w-4 h-4" />
          <span>ตั้งค่า Gemini API</span>
        </button>
      </div>

      {/* Writing Mode & Prompt Ribbon */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
            เลือกหัวข้อฝึกเขียน (Writing Topics)
          </span>
          <button
            onClick={handleToggleFreeWriting}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
              isFreeWriting 
                ? 'bg-indigo-600 text-white shadow-xs' 
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400'
            }`}
          >
            ✏️ เขียนหัวข้ออิสระ (Free Writing)
          </button>
        </div>

        {!isFreeWriting && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {INITIAL_WRITING_PROMPTS.map((p) => {
              const isSelected = selectedPrompt?.id === p.id;

              return (
                <div
                  key={p.id}
                  onClick={() => handleSelectPrompt(p)}
                  className={`p-4 rounded-2xl cursor-pointer border text-left transition-all ${
                    isSelected
                      ? 'bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-500 shadow-md ring-2 ring-indigo-500/20'
                      : 'bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-slate-600">
                      {p.level}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium capitalize">
                      {p.category}
                    </span>
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white line-clamp-1 mb-1">
                    {p.titleTh}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                    {p.prompt}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Selected Prompt Instruction Box */}
        {selectedPrompt && !isFreeWriting && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50 to-violet-50 dark:from-slate-800 dark:to-slate-800/60 border border-indigo-100 dark:border-slate-700 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                โจทย์: {selectedPrompt.title}
              </span>
              <span className="text-slate-500 dark:text-slate-400 font-medium">
                เป้าหมาย: {selectedPrompt.suggestedWordCount}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
              🇹🇭 {selectedPrompt.promptTh}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="text-[10px] font-bold text-slate-400 self-center">คำสำคัญแนะนำ:</span>
              {selectedPrompt.keywords.map((kw, i) => (
                <span
                  key={i}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600"
                >
                  #{kw}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Free Writing Prompt Input */}
        {isFreeWriting && (
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              ระบุหัวข้อหรือเป้าหมายของการเขียน (Topic / Goal)
            </label>
            <input
              type="text"
              placeholder="e.g. An essay about my favorite childhood memory or a resignation letter"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white"
            />
          </div>
        )}
      </div>

      {/* Editor & Tone Configuration */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-indigo-100 dark:border-slate-700/60 shadow-lg p-6 space-y-4">
        {/* Tone and Level Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">ระดับภาษา (Tone):</span>
            <div className="flex gap-1.5">
              {(['casual', 'business', 'academic', 'creative'] as WritingTone[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold capitalize transition-all ${
                    tone === t
                      ? 'bg-indigo-600 text-white shadow-2xs'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {t === 'casual' && '☕ สบายๆ (Casual)'}
                  {t === 'business' && '💼 ธุรกิจ (Business)'}
                  {t === 'academic' && '🎓 วิชาการ (Academic)'}
                  {t === 'creative' && '🎨 สร้างสรรค์ (Creative)'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">เป้าหมาย CEFR:</span>
            <select
              value={targetLevel}
              onChange={(e) => setTargetLevel(e.target.value as CEFRLevel)}
              className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-700 text-xs font-bold text-indigo-600 dark:text-indigo-400 border-none"
            >
              <option value="A2">A2 Elementary</option>
              <option value="B1">B1 Intermediate</option>
              <option value="B2">B2 Upper Intermediate</option>
              <option value="C1">C1 Advanced</option>
            </select>
          </div>
        </div>

        {/* Textarea */}
        <div className="relative">
          <textarea
            rows={7}
            placeholder="พิมพ์หรือวางบทความภาษาอังกฤษของคุณที่นี่ เพื่อให้ AI ตรวจสอบไวยากรณ์และขัดเกลาสำนวน..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base leading-relaxed text-slate-900 dark:text-white resize-y"
          />
        </div>

        {/* Editor Bottom Bar (Stats & Buttons) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          {/* Live Stats */}
          <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span className="flex items-center gap-1">
              <FileText className="w-3.5 h-3.5" />
              <strong>{wordCount}</strong> คำ
            </span>
            <span>{charCount} ตัวอักษร</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              อ่าน ~{readTimeSeconds} วิ
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={handleLoadSample}
              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors"
            >
              ใส่ตัวอย่าง (Sample)
            </button>
            <button
              type="button"
              onClick={() => {
                setText('');
                setEvaluation(null);
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
              title="ล้างข้อความ"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!text.trim() || isLoading}
              onClick={handleEvaluate}
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-500/25 hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 transition-all"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>กำลังวิเคราะห์...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>ตรวจการเขียน (Check Writing)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Loading Skeleton */}
      {isLoading && (
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center space-y-4">
          <div className="w-12 h-12 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin mx-auto" />
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              AI กำลังประเมินระดับภาษาและโครงสร้างไวยากรณ์...
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              คำนวณคะแนน CEFR, ชี้จุดผิด และรวบรวมคำศัพท์สละสลวยสำหรับคุณ
            </p>
          </div>
        </div>
      )}

      {/* Evaluation Results View */}
      {evaluation && !isLoading && (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* Top Score Banner */}
          <div className="rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white p-6 sm:p-8 border border-indigo-800 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-indigo-300">
                  <Award className="w-4 h-4 text-amber-400" />
                  ผลการประเมินทักษะการเขียน (Evaluation Report)
                </div>
                <h2 className="text-2xl sm:text-3xl font-black">
                  ระดับภาษาที่ได้: <span className="text-amber-400">{evaluation.cefrLevel}</span> ({evaluation.overallScore}/100)
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                  {evaluation.summaryTh}
                </p>
              </div>

              {/* Rubric Breakdown Bars */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/15 min-w-[260px] space-y-3">
                <div className="text-xs font-bold text-indigo-200 uppercase tracking-wider">
                  คะแนนแยกตามทักษะ (Rubric)
                </div>
                
                <div className="space-y-2 text-xs">
                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>ไวยากรณ์ (Grammar)</span>
                      <span className="font-bold text-emerald-400">{evaluation.rubric.grammar}%</span>
                    </div>
                    <div className="w-full bg-black/30 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${evaluation.rubric.grammar}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>คลังคำศัพท์ (Vocabulary)</span>
                      <span className="font-bold text-indigo-400">{evaluation.rubric.vocabulary}%</span>
                    </div>
                    <div className="w-full bg-black/30 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-400 h-full rounded-full" style={{ width: `${evaluation.rubric.vocabulary}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>ความชัดเจน (Clarity)</span>
                      <span className="font-bold text-amber-400">{evaluation.rubric.clarity}%</span>
                    </div>
                    <div className="w-full bg-black/30 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-400 h-full rounded-full" style={{ width: `${evaluation.rubric.clarity}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>ระดับภาษาตรงบริบท (Tone Match)</span>
                      <span className="font-bold text-violet-400">{evaluation.rubric.toneMatch}%</span>
                    </div>
                    <div className="w-full bg-black/30 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-violet-400 h-full rounded-full" style={{ width: `${evaluation.rubric.toneMatch}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Polished & Improved Version Card */}
          <div className="rounded-3xl bg-white dark:bg-slate-800 p-6 sm:p-8 border border-indigo-100 dark:border-slate-700 shadow-lg space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  ข้อความเวอร์ชันขัดเกลาสำนวน (Polished Version)
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => SpeechService.speak(evaluation.improvedText)}
                  className="p-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 font-bold text-xs flex items-center gap-1.5 transition-colors"
                  title="ฟังเสียงอ่านเจ้าของภาษา"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>ฟังเสียงอ่าน</span>
                </button>

                <button
                  onClick={handleCopyImproved}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center gap-1.5 transition-colors"
                  title="คัดลอกข้อความ"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'คัดลอกแล้ว' : 'คัดลอก'}</span>
                </button>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-indigo-50/50 dark:bg-slate-900/60 border border-indigo-100 dark:border-slate-700/60">
              <p className="text-base sm:text-lg font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                {evaluation.improvedText}
              </p>
            </div>
          </div>

          {/* Grammar Corrections & Explanations */}
          {evaluation.corrections.length > 0 && (
            <div className="rounded-3xl bg-white dark:bg-slate-800 p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                จุดที่ได้รับการตรวจแก้และคำอธิบายไวยากรณ์ ({evaluation.corrections.length} จุด)
              </h3>

              <div className="space-y-3">
                {evaluation.corrections.map((corr, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                        {corr.type}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="line-through text-rose-500 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded-md font-mono text-xs">
                        {corr.original}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                      <span className="font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md font-mono text-xs">
                        {corr.corrected}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      💡 {corr.explanationTh}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Vocabulary Enrichment Upgrades */}
          {evaluation.vocabSuggestions.length > 0 && (
            <div className="rounded-3xl bg-white dark:bg-slate-800 p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-600" />
                คำศัพท์ระดับสูงเพื่อยกระดับงานเขียน (Vocabulary Upgrades)
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {evaluation.vocabSuggestions.map((vs, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">คำดั้งเดิม:</span>
                      <span className="font-bold text-slate-700 dark:text-slate-300 text-xs">
                        &ldquo;{vs.originalWord}&rdquo;
                      </span>
                    </div>

                    <div>
                      <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 block mb-1">
                        คำทางเลือกที่สละสลวยกว่า:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {vs.betterAlternatives.map((alt, aIdx) => (
                          <span
                            key={aIdx}
                            className="px-2.5 py-1 rounded-xl bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200 text-xs font-bold"
                          >
                            {alt}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                      {vs.reasonTh}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Strengths & Improvement Advice */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-3xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 space-y-3">
              <h4 className="font-bold text-emerald-800 dark:text-emerald-300 text-sm flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                จุดเด่นในงานเขียนของคุณ (Strengths)
              </h4>
              <ul className="space-y-1.5 text-xs text-emerald-900 dark:text-emerald-200">
                {evaluation.strengthsTh.map((str, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-3xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 space-y-3">
              <h4 className="font-bold text-amber-800 dark:text-amber-300 text-sm flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                แนวทางการพัฒนาต่อ (Areas to Improve)
              </h4>
              <ul className="space-y-1.5 text-xs text-amber-900 dark:text-amber-200">
                {evaluation.improvementsTh.map((imp, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};
