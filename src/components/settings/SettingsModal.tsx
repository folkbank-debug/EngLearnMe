'use client';

import React, { useState, useEffect } from 'react';
import { 
  X, 
  Key, 
  Volume2, 
  Trash2, 
  Check, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { StorageService, AppSettings } from '@/lib/storage';
import { SpeechService } from '@/lib/speech';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [settings, setSettings] = useState<AppSettings>(StorageService.getSettings());
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSettings(StorageService.getSettings());
      setIsSaved(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.saveSettings(settings);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 800);
  };

  const handleTestVoice = () => {
    SpeechService.speak("Hello! Welcome to FluencyLab AI. Enjoy learning English today!", 'en-US', settings.speechRate);
  };

  const handleClearData = () => {
    if (confirm('คุณแน่ใจหรือไม่ว่าต้องการรีเซ็ตข้อมูลสถิติการเรียนทั้งหมด?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            ⚙️ ตั้งค่าระบบ (App Settings)
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Gemini API Key */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Key className="w-4 h-4 text-violet-500" />
                Google Gemini API Key (อุปกรณ์เสริม)
              </label>
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] font-semibold text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-0.5"
              >
                รับ API Key ฟรี <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <input
              type="password"
              placeholder="AIzaSy..."
              value={settings.geminiApiKey}
              onChange={(e) => setSettings({ ...settings, geminiApiKey: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-violet-500 font-mono text-slate-900 dark:text-white"
            />
            <p className="text-[11px] text-slate-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              API Key จะถูกจัดเก็บในบราวเซอร์เครื่องคุณเท่านั้น (ปลอดภัย ไม่ส่งออกภายนอก)
            </p>
          </div>

          {/* Voice Speech Rate */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Volume2 className="w-4 h-4 text-indigo-500" />
              ความเร็วเสียงอ่าน AI (Speech Rate: {settings.speechRate}x)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="0.6"
                max="1.2"
                step="0.1"
                value={settings.speechRate}
                onChange={(e) => setSettings({ ...settings, speechRate: parseFloat(e.target.value) })}
                className="flex-1 accent-indigo-600"
              />
              <button
                type="button"
                onClick={handleTestVoice}
                className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 dark:bg-slate-800 dark:text-indigo-300 hover:bg-indigo-100 font-bold text-xs shrink-0"
              >
                ทดสอบเสียง 🔊
              </button>
            </div>
          </div>

          {/* Auto play sound switch */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700">
            <div>
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                เล่นเสียงอ่านอัตโนมัติ (Auto-play Audio)
              </div>
              <div className="text-[11px] text-slate-400">
                ออกเสียงประโยคภาษาอังกฤษทันทีเมื่อ AI ตอบกลับ
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.autoPlayAudio}
              onChange={(e) => setSettings({ ...settings, autoPlayAudio: e.target.checked })}
              className="w-4 h-4 accent-indigo-600 rounded"
            />
          </div>

          {/* Reset progress */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={handleClearData}
              className="text-xs font-bold text-rose-500 hover:text-rose-600 flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              ล้างข้อมูลสถิติและความคืบหน้าทั้งหมด (Reset All Data)
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/20 hover:opacity-95 flex items-center gap-1.5"
            >
              {isSaved ? <Check className="w-4 h-4" /> : null}
              {isSaved ? 'บันทึกสำเร็จ!' : 'บันทึกการตั้งค่า'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
