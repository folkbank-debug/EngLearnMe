import { UserStats, VocabWord } from '@/types';
import { INITIAL_VOCABULARY } from '@/data/vocabData';

const STATS_KEY = 'fluencylab_user_stats_v1';
const VOCAB_KEY = 'fluencylab_vocab_list_v1';
const SETTINGS_KEY = 'fluencylab_settings_v1';

const DEFAULT_STATS: UserStats = {
  xp: 120,
  level: 1,
  streak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  wordsLearned: 5,
  quizzesCompleted: 0,
  conversationsDone: 0,
  storiesRead: 0,
  dailyGoalTarget: 50,
  dailyGoalProgress: 25,
  savedWordIds: ['v-1', 'v-2'],
  masteredWordIds: [],
  unlockedAchievements: ['ach-first-word']
};

export interface AppSettings {
  geminiApiKey: string;
  speechRate: number;
  autoPlayAudio: boolean;
  theme: 'light' | 'dark' | 'system';
}

const DEFAULT_SETTINGS: AppSettings = {
  geminiApiKey: '',
  speechRate: 0.9,
  autoPlayAudio: true,
  theme: 'light'
};

export const StorageService = {
  getStats(): UserStats {
    if (typeof window === 'undefined') return DEFAULT_STATS;
    try {
      const data = localStorage.getItem(STATS_KEY);
      if (!data) {
        this.saveStats(DEFAULT_STATS);
        return DEFAULT_STATS;
      }
      const parsed: UserStats = JSON.parse(data);
      
      // Update streak based on date
      const today = new Date().toISOString().split('T')[0];
      if (parsed.lastActiveDate !== today) {
        const lastDate = new Date(parsed.lastActiveDate);
        const currentDate = new Date(today);
        const diffDays = Math.round((currentDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));
        
        if (diffDays === 1) {
          // Consecutive day!
          parsed.streak += 1;
        } else if (diffDays > 1) {
          // Streak broken
          parsed.streak = 1;
        }
        parsed.lastActiveDate = today;
        parsed.dailyGoalProgress = 0; // reset daily goal for new day
        this.saveStats(parsed);
      }
      return parsed;
    } catch {
      return DEFAULT_STATS;
    }
  },

  saveStats(stats: UserStats): void {
    if (typeof window === 'undefined') return;
    try {
      // Recalculate level based on XP (every 150 XP is 1 level)
      stats.level = Math.max(1, Math.floor(stats.xp / 150) + 1);
      localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch (e) {
      console.error('Failed to save stats:', e);
    }
  },

  addXP(amount: number): UserStats {
    const stats = this.getStats();
    stats.xp += amount;
    stats.dailyGoalProgress = Math.min(stats.dailyGoalTarget, stats.dailyGoalProgress + amount);
    this.saveStats(stats);
    return stats;
  },

  getVocabulary(): VocabWord[] {
    if (typeof window === 'undefined') return INITIAL_VOCABULARY;
    try {
      const data = localStorage.getItem(VOCAB_KEY);
      if (!data) {
        this.saveVocabulary(INITIAL_VOCABULARY);
        return INITIAL_VOCABULARY;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_VOCABULARY;
    }
  },

  saveVocabulary(words: VocabWord[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(VOCAB_KEY, JSON.stringify(words));
    } catch (e) {
      console.error('Failed to save vocabulary:', e);
    }
  },

  updateWordStatus(wordId: string, isMastered: boolean): void {
    const words = this.getVocabulary();
    const index = words.findIndex((w) => w.id === wordId);
    if (index !== -1) {
      words[index].mastered = isMastered;
      words[index].reviewCount = (words[index].reviewCount || 0) + 1;
      words[index].lastReviewed = new Date().toISOString();
      this.saveVocabulary(words);
    }

    const stats = this.getStats();
    if (isMastered && !stats.masteredWordIds.includes(wordId)) {
      stats.masteredWordIds.push(wordId);
      stats.wordsLearned = stats.masteredWordIds.length;
      this.saveStats(stats);
    }
  },

  addCustomWord(word: Omit<VocabWord, 'id'>): VocabWord {
    const words = this.getVocabulary();
    const newWord: VocabWord = {
      ...word,
      id: `custom-${Date.now()}`
    };
    words.unshift(newWord);
    this.saveVocabulary(words);
    return newWord;
  },

  getSettings(): AppSettings {
    if (typeof window === 'undefined') return DEFAULT_SETTINGS;
    try {
      const data = localStorage.getItem(SETTINGS_KEY);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  },

  saveSettings(settings: AppSettings): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings:', e);
    }
  }
};
