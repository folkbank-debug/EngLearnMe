'use client';

import React, { useState, useRef } from 'react';
import { 
  Volume2, 
  RotateCw, 
  Plus, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  ListFilter, 
  CheckCircle2, 
  Upload, 
  FileSpreadsheet, 
  FileCode, 
  AlertTriangle 
} from 'lucide-react';
import { VocabWord, Category, CEFRLevel } from '@/types';
import { SpeechService } from '@/lib/speech';
import confetti from 'canvas-confetti';

interface FlashcardDeckProps {
  words: VocabWord[];
  onUpdateWordStatus: (wordId: string, isMastered: boolean) => void;
  onAddXP: (amount: number) => void;
  onAddCustomWord: (word: Omit<VocabWord, 'id'>) => void;
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({
  words,
  onUpdateWordStatus,
  onAddXP,
  onAddCustomWord
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccessMessage, setImportSuccessMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // New Word Form State
  const [newWord, setNewWord] = useState({
    word: '',
    phonetic: '',
    partOfSpeech: 'noun',
    meaningTh: '',
    meaningEn: '',
    exampleEn: '',
    exampleTh: '',
    category: 'daily' as Category,
    level: 'A1' as CEFRLevel,
    tips: ''
  });

  // Export JSON
  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(words, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', `fluencylab_vocab_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = ['word', 'phonetic', 'partOfSpeech', 'meaningTh', 'meaningEn', 'exampleEn', 'exampleTh', 'category', 'level', 'tips'];
    const rows = words.map((w) => [
      `"${(w.word || '').replace(/"/g, '""')}"`,
      `"${(w.phonetic || '').replace(/"/g, '""')}"`,
      `"${(w.partOfSpeech || 'noun').replace(/"/g, '""')}"`,
      `"${(w.meaningTh || '').replace(/"/g, '""')}"`,
      `"${(w.meaningEn || '').replace(/"/g, '""')}"`,
      `"${(w.exampleEn || '').replace(/"/g, '""')}"`,
      `"${(w.exampleTh || '').replace(/"/g, '""')}"`,
      `"${(w.category || 'daily').replace(/"/g, '""')}"`,
      `"${(w.level || 'A1').replace(/"/g, '""')}"`,
      `"${(w.tips || '').replace(/"/g, '""')}"`
    ].join(','));
    
    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows].join('\n');
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', encodeURI(csvContent));
    dlAnchor.setAttribute('download', `fluencylab_vocab_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
  };

  // Process Imported File
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImportError(null);
    setImportSuccessMessage(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        let importedWords: Omit<VocabWord, 'id'>[] = [];

        if (file.name.endsWith('.json')) {
          const parsed = JSON.parse(content);
          if (!Array.isArray(parsed)) {
            throw new Error('ไฟล์ JSON ต้องเป็น Array ของรายการคำศัพท์');
          }
          interface RawImportItem {
            word?: string;
            phonetic?: string;
            partOfSpeech?: string;
            meaningTh?: string;
            meaningEn?: string;
            exampleEn?: string;
            exampleTh?: string;
            category?: string;
            level?: string;
            tips?: string;
          }
          importedWords = (parsed as RawImportItem[]).map((item) => ({
            word: String(item.word || '').trim(),
            phonetic: String(item.phonetic || ''),
            partOfSpeech: item.partOfSpeech || 'noun',
            meaningTh: String(item.meaningTh || '').trim(),
            meaningEn: String(item.meaningEn || ''),
            exampleEn: String(item.exampleEn || ''),
            exampleTh: String(item.exampleTh || ''),
            category: (item.category || 'daily') as Category,
            level: (item.level || 'A1') as CEFRLevel,
            tips: item.tips || ''
          })).filter((w) => w.word && w.meaningTh);
        } else if (file.name.endsWith('.csv')) {
          const lines = content.split(/\r?\n/).filter(Boolean);
          if (lines.length <= 1) throw new Error('ไฟล์ CSV ว่างเปล่าหรือไม่มีข้อมูล');
          
          for (let i = 1; i < lines.length; i++) {
            const cols = lines[i].split(',').map((c) => c.replace(/^"|"$/g, '').trim());
            if (cols[0] && cols[3]) {
              importedWords.push({
                word: cols[0],
                phonetic: cols[1] || '',
                partOfSpeech: cols[2] || 'noun',
                meaningTh: cols[3] || '',
                meaningEn: cols[4] || '',
                exampleEn: cols[5] || '',
                exampleTh: cols[6] || '',
                category: (cols[7] || 'daily') as Category,
                level: (cols[8] || 'A1') as CEFRLevel,
                tips: cols[9] || ''
              });
            }
          }
        } else {
          throw new Error('รองรับเฉพาะไฟล์ .json และ .csv เท่านั้น');
        }

        if (importedWords.length === 0) {
          throw new Error('ไม่พบคำศัพท์ที่ถูกต้องในไฟล์ (ต้องมีอย่างน้อยคำศัพท์และความหมายไทย)');
        }

        // Deduplicate against existing words
        const existingSet = new Set(words.map((w) => w.word.toLowerCase()));
        let addedCount = 0;

        importedWords.forEach((newW) => {
          if (!existingSet.has(newW.word.toLowerCase())) {
            onAddCustomWord(newW);
            existingSet.add(newW.word.toLowerCase());
            addedCount++;
          }
        });

        if (addedCount > 0) {
          onAddXP(addedCount * 10);
          confetti({
            particleCount: 60,
            spread: 80
          });
          setImportSuccessMessage(`นำเข้าคำศัพท์สำเร็จ ${addedCount} คำ (ข้ามคำที่ซ้ำ ${importedWords.length - addedCount} คำ) และรับโบนัส +${addedCount * 10} XP! 🎉`);
        } else {
          setImportSuccessMessage(`คำศัพท์ทั้งหมด ${importedWords.length} คำ มีอยู่ในคลังเรียบร้อยแล้ว (ไม่มีคำซ้ำเพิ่มเข้ามา)`);
        }

      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการอ่านไฟล์';
        setImportError(errorMsg);
      }
    };

    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };


  // Filter words
  const filteredWords = words.filter((w) => {
    const matchCat = selectedCategory === 'all' || w.category === selectedCategory;
    const matchLvl = selectedLevel === 'all' || w.level === selectedLevel;
    const matchSearch = 
      w.word.toLowerCase().includes(searchQuery.toLowerCase()) || 
      w.meaningTh.includes(searchQuery) ||
      w.meaningEn.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchLvl && matchSearch;
  });

  const currentWord = filteredWords[currentIndex] || filteredWords[0];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % (filteredWords.length || 1));
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + (filteredWords.length || 1)) % (filteredWords.length || 1));
  };

  const handleGrade = (difficulty: 'again' | 'hard' | 'good' | 'easy') => {
    if (!currentWord) return;

    if (difficulty === 'easy') {
      onUpdateWordStatus(currentWord.id, true);
      onAddXP(15);
      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.8 }
      });
    } else if (difficulty === 'good') {
      onAddXP(10);
    } else if (difficulty === 'hard') {
      onAddXP(5);
    }

    handleNext();
  };

  const handleSaveCustomWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.word || !newWord.meaningTh) return;

    onAddCustomWord(newWord);
    setIsAddModalOpen(false);
    setNewWord({
      word: '',
      phonetic: '',
      partOfSpeech: 'noun',
      meaningTh: '',
      meaningEn: '',
      exampleEn: '',
      exampleTh: '',
      category: 'daily',
      level: 'A1',
      tips: ''
    });
    onAddXP(20);
    confetti({
      particleCount: 40,
      spread: 70
    });
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <span>คลังคำศัพท์ Flashcards & SRS</span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
              {filteredWords.length} คำ
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            ระบบทบทวนคำศัพท์อัจฉริยะ พร้อมเสียงอ่านเจ้าของภาษา และตัวอย่างประโยค
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Export Dropdown / Buttons */}
          <div className="flex items-center gap-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-1 shadow-xs">
            <button
              onClick={handleExportJSON}
              className="px-2.5 py-1 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold flex items-center gap-1 transition-colors"
              title="ส่งออกเป็นไฟล์ JSON"
            >
              <FileCode className="w-3.5 h-3.5 text-indigo-500" />
              <span>JSON</span>
            </button>
            <button
              onClick={handleExportCSV}
              className="px-2.5 py-1 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold flex items-center gap-1 transition-colors"
              title="ส่งออกเป็นไฟล์ CSV (Excel)"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" />
              <span>CSV</span>
            </button>
          </div>

          {/* Import Button */}
          <button
            onClick={() => {
              setImportError(null);
              setImportSuccessMessage(null);
              setIsImportModalOpen(true);
            }}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Upload className="w-4 h-4 text-violet-500" />
            <span>นำเข้า (Import)</span>
          </button>

          <button
            onClick={() => setViewMode(viewMode === 'card' ? 'list' : 'card')}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 font-semibold text-xs flex items-center gap-2 transition-colors shadow-xs"
          >
            <ListFilter className="w-4 h-4" />
            {viewMode === 'card' ? 'ดูแบบตาราง' : 'โหมดการ์ด'}
          </button>
          
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-indigo-500/20 hover:opacity-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            เพิ่มคำศัพท์
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/80 border border-indigo-50 dark:border-slate-700/60 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="ค้นหาคำศัพท์ ความหมายภาษาไทย หรือตัวอย่าง..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentIndex(0);
              }}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white"
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value as Category | 'all');
              setCurrentIndex(0);
            }}
            className="px-3 py-2 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">ทุกหมวดหมู่ (All Categories)</option>
            <option value="daily">ชีวิตประจำวัน (Daily Life)</option>
            <option value="business">ธุรกิจและการทำงาน (Business)</option>
            <option value="travel">การท่องเที่ยว (Travel)</option>
            <option value="academic">วิชาการ / สอบ (Academic)</option>
            <option value="tech">เทคโนโลยี & IT</option>
            <option value="idioms">สำนวน (Idioms)</option>
          </select>

          {/* Level Filter */}
          <select
            value={selectedLevel}
            onChange={(e) => {
              setSelectedLevel(e.target.value as CEFRLevel | 'all');
              setCurrentIndex(0);
            }}
            className="px-3 py-2 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">ทุกระดับ (All Levels)</option>
            <option value="A1">A1 Beginner</option>
            <option value="A2">A2 Elementary</option>
            <option value="B1">B1 Intermediate</option>
            <option value="B2">B2 Upper Intermediate</option>
            <option value="C1">C1 Advanced</option>
          </select>
        </div>
      </div>

      {filteredWords.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700">
          <p className="text-base font-bold text-slate-700 dark:text-slate-300">ไม่พบคำศัพท์ตามเงื่อนไขที่ค้นหา</p>
          <p className="text-xs text-slate-400 mt-1">ลองเปลี่ยนคำค้นหา หรือกดเพิ่มคำศัพท์ใหม่ของคุณเอง</p>
        </div>
      ) : viewMode === 'card' ? (
        /* CARD MODE */
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Card Counter & Progress */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>คำที่ {currentIndex + 1} จาก {filteredWords.length}</span>
            <span>กดที่การ์ดเพื่อพลิกดูความหมาย (Click to Flip) 🔄</span>
          </div>

          {/* 3D Flip Flashcard */}
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className="relative h-96 w-full cursor-pointer perspective-1000 select-none group"
          >
            <div 
              className={`w-full h-full rounded-3xl p-8 transition-transform duration-500 transform-style-preserve-3d shadow-xl border ${
                isFlipped 
                  ? 'bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white border-indigo-700 rotate-y-180' 
                  : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-indigo-100 dark:border-slate-700'
              } flex flex-col justify-between`}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    isFlipped 
                      ? 'bg-white/20 text-indigo-200' 
                      : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                  }`}>
                    {currentWord.level}
                  </span>
                  <span className={`text-xs capitalize font-medium ${isFlipped ? 'text-indigo-300' : 'text-slate-400'}`}>
                    หมวด: {currentWord.category}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {currentWord.mastered && (
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-1 rounded-lg">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      จำได้แล้ว
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      SpeechService.speak(currentWord.word);
                    }}
                    className={`p-2.5 rounded-full transition-transform active:scale-95 ${
                      isFlipped
                        ? 'bg-white/20 hover:bg-white/30 text-white'
                        : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-600 dark:bg-slate-700 dark:text-indigo-400'
                    }`}
                    title="ออกเสียงคำศัพท์"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Card Center Content */}
              {!isFlipped ? (
                /* FRONT SIDE */
                <div className="text-center my-auto space-y-3">
                  <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
                    {currentWord.word}
                  </h2>
                  <p className="text-lg font-mono text-indigo-600 dark:text-indigo-400">
                    {currentWord.phonetic}
                  </p>
                  <p className="text-xs italic text-slate-400">
                    ({currentWord.partOfSpeech})
                  </p>
                </div>
              ) : (
                /* BACK SIDE (Translation & Examples) */
                <div className="my-auto space-y-4 text-left">
                  <div>
                    <span className="text-xs font-semibold text-indigo-300">ความหมายภาษาไทย:</span>
                    <h3 className="text-2xl font-black text-amber-300">
                      {currentWord.meaningTh}
                    </h3>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-indigo-300">English Definition:</span>
                    <p className="text-xs sm:text-sm text-slate-200">
                      {currentWord.meaningEn}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/10 border border-white/10 space-y-1">
                    <div className="flex items-center justify-between text-xs text-indigo-200 font-semibold">
                      <span>Example Sentence:</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          SpeechService.speak(currentWord.exampleEn);
                        }}
                        className="hover:text-white p-0.5"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm text-white italic">
                      &ldquo;{currentWord.exampleEn}&rdquo;
                    </p>
                    <p className="text-[11px] text-slate-300">
                      {currentWord.exampleTh}
                    </p>
                  </div>

                  {currentWord.tips && (
                    <p className="text-[11px] text-indigo-200/90">
                      💡 Tip: {currentWord.tips}
                    </p>
                  )}
                </div>
              )}

              {/* Card Footer Hint */}
              <div className="text-center text-xs text-slate-400 dark:text-slate-500">
                <RotateCw className="w-3.5 h-3.5 inline mr-1" />
                คลิกเพื่อพลิกด้าน
              </div>
            </div>
          </div>

          {/* Navigation and SRS Rating Buttons */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <button
                onClick={handlePrev}
                className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 font-bold transition-all shadow-xs"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-4 gap-2 flex-1">
                <button
                  onClick={() => handleGrade('again')}
                  className="py-2.5 px-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300 text-xs font-bold transition-colors border border-rose-200 dark:border-rose-900/60"
                >
                  <div className="leading-tight">🔁 ลืมแล้ว</div>
                  <span className="text-[10px] opacity-75 font-normal">+0 XP</span>
                </button>
                <button
                  onClick={() => handleGrade('hard')}
                  className="py-2.5 px-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 text-xs font-bold transition-colors border border-amber-200 dark:border-amber-900/60"
                >
                  <div className="leading-tight">😐 ยาก</div>
                  <span className="text-[10px] opacity-75 font-normal">+5 XP</span>
                </button>
                <button
                  onClick={() => handleGrade('good')}
                  className="py-2.5 px-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300 text-xs font-bold transition-colors border border-blue-200 dark:border-blue-900/60"
                >
                  <div className="leading-tight">😊 จำได้</div>
                  <span className="text-[10px] opacity-75 font-normal">+10 XP</span>
                </button>
                <button
                  onClick={() => handleGrade('easy')}
                  className="py-2.5 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 text-xs font-bold transition-colors border border-emerald-200 dark:border-emerald-900/60"
                >
                  <div className="leading-tight">🚀 แม่นมาก</div>
                  <span className="text-[10px] opacity-75 font-normal">+15 XP</span>
                </button>
              </div>

              <button
                onClick={handleNext}
                className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 font-bold transition-all shadow-xs"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* TABLE LIST MODE */
        <div className="overflow-hidden rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-900/60 text-xs uppercase font-bold text-slate-400 border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-4">คำศัพท์ (Word)</th>
                  <th className="p-4">ความหมายไทย</th>
                  <th className="p-4">ระดับ / หมวด</th>
                  <th className="p-4">ตัวอย่างประโยค</th>
                  <th className="p-4 text-center">เสียง</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
                {filteredWords.map((item) => (
                  <tr key={item.id} className="hover:bg-indigo-50/50 dark:hover:bg-slate-700/40 transition-colors">
                    <td className="p-4 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <span>{item.word}</span>
                      <span className="text-xs text-slate-400 font-mono font-normal">{item.phonetic}</span>
                    </td>
                    <td className="p-4 font-semibold text-slate-800 dark:text-slate-200">
                      {item.meaningTh}
                    </td>
                    <td className="p-4">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 mr-2">
                        {item.level}
                      </span>
                      <span className="text-xs text-slate-400 capitalize">{item.category}</span>
                    </td>
                    <td className="p-4 text-xs italic text-slate-600 dark:text-slate-400 max-w-xs truncate">
                      {item.exampleEn}
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => SpeechService.speak(item.word)}
                        className="p-1.5 rounded-lg text-indigo-600 hover:bg-indigo-100 dark:hover:bg-slate-700 transition-colors"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Custom Word Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              ✨ เพิ่มคำศัพท์ใหม่เข้าคลังของคุณ
            </h2>
            <form onSubmit={handleSaveCustomWord} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  คำศัพท์ภาษาอังกฤษ *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Magnificent"
                  value={newWord.word}
                  onChange={(e) => setNewWord({ ...newWord, word: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    คำอ่านโฟเนติก (IPA)
                  </label>
                  <input
                    type="text"
                    placeholder="/mæɡˈnɪf.ə.sənt/"
                    value={newWord.phonetic}
                    onChange={(e) => setNewWord({ ...newWord, phonetic: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    ชนิดของคำ (Part of Speech)
                  </label>
                  <select
                    value={newWord.partOfSpeech}
                    onChange={(e) => setNewWord({ ...newWord, partOfSpeech: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="noun">Noun (คำนาม)</option>
                    <option value="verb">Verb (คำกริยา)</option>
                    <option value="adjective">Adjective (คำคุณศัพท์)</option>
                    <option value="adverb">Adverb (คำกริยาวิเศษณ์)</option>
                    <option value="idiom">Idiom (สำนวน)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  ความหมายภาษาไทย *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. งดงามตระการตา, ยอดเยี่ยมมาก"
                  value={newWord.meaningTh}
                  onChange={(e) => setNewWord({ ...newWord, meaningTh: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  ตัวอย่างประโยคภาษาอังกฤษ
                </label>
                <input
                  type="text"
                  placeholder="The mountain view was magnificent."
                  value={newWord.exampleEn}
                  onChange={(e) => setNewWord({ ...newWord, exampleEn: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/20"
                >
                  บันทึกคำศัพท์ (+20 XP)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Import Words Modal */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto space-y-5">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Upload className="w-5 h-5 text-indigo-600" />
                <span>นำเข้าคลังคำศัพท์ (Import Vocabulary)</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                เลือกไฟล์ JSON หรือ CSV เพื่อเพิ่มคำศัพท์เข้าสู่คลังของคุณ ระบบจะคัดกรองคำซ้ำให้อัตโนมัติ
              </p>
            </div>

            {/* Error and Success Alerts */}
            {importError && (
              <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200 text-xs flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{importError}</span>
              </div>
            )}

            {importSuccessMessage && (
              <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-200 text-xs flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{importSuccessMessage}</span>
              </div>
            )}

            {/* Upload Box */}
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="p-8 rounded-2xl border-2 border-dashed border-indigo-200 dark:border-slate-700 hover:border-indigo-500 bg-indigo-50/40 dark:bg-slate-800/40 text-center cursor-pointer transition-colors space-y-2 group"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,.csv"
                onChange={handleFileUpload}
                className="hidden"
              />
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto shadow-sm group-hover:scale-105 transition-transform">
                <Upload className="w-6 h-6" />
              </div>
              <div className="font-bold text-sm text-slate-800 dark:text-slate-200">
                คลิกเพื่อเลือกไฟล์ .json หรือ .csv
              </div>
              <p className="text-[11px] text-slate-400">
                รองรับไฟล์ที่ส่งออกจาก FluencyLab หรือไฟล์คำศัพท์ทั่วไป
              </p>
            </div>

            {/* Format info card */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400 space-y-1.5">
              <div className="font-bold text-slate-800 dark:text-slate-200">💡 รูปแบบไฟล์ที่รองรับ:</div>
              <p>• <strong>JSON:</strong> Array ของ Object ที่มีคีย์ <code className="text-indigo-600 dark:text-indigo-400">word</code>, <code className="text-indigo-600 dark:text-indigo-400">meaningTh</code>, <code className="text-indigo-600 dark:text-indigo-400">category</code>, <code className="text-indigo-600 dark:text-indigo-400">level</code></p>
              <p>• <strong>CSV:</strong> หัวตาราง word, phonetic, partOfSpeech, meaningTh, meaningEn, exampleEn, exampleTh, category, level, tips</p>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsImportModalOpen(false)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

