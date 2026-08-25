export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export type Category = 
  | 'daily' 
  | 'business' 
  | 'travel' 
  | 'academic' 
  | 'tech' 
  | 'idioms';

export interface VocabWord {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  meaningTh: string;
  meaningEn: string;
  exampleEn: string;
  exampleTh: string;
  category: Category;
  level: CEFRLevel;
  synonyms?: string[];
  tips?: string;
  reviewCount?: number;
  lastReviewed?: string;
  intervalDays?: number;
  mastered?: boolean;
}

export type QuizType = 'multiple-choice' | 'fill-blank' | 'reorder' | 'listen-spell';

export interface QuizQuestion {
  id: string;
  type: QuizType;
  level: CEFRLevel;
  category: Category;
  prompt: string;
  audioPrompt?: string;
  options?: string[];
  correctAnswer: string | string[];
  wordsForReorder?: string[];
  explanationTh: string;
  hint?: string;
}

export interface StorySentence {
  id: string;
  en: string;
  th: string;
  audioStart?: number;
}

export interface StoryQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface StoryItem {
  id: string;
  title: string;
  titleTh: string;
  level: CEFRLevel;
  category: Category;
  readTimeMinutes: number;
  coverEmoji: string;
  summary: string;
  paragraphs: {
    sentences: StorySentence[];
  }[];
  vocabulary: {
    word: string;
    meaningTh: string;
    phonetic: string;
  }[];
  comprehensionQuiz: StoryQuestion[];
}

export interface RoleplayScenario {
  id: string;
  title: string;
  titleTh: string;
  icon: string;
  level: CEFRLevel;
  category: Category;
  description: string;
  systemPrompt: string;
  initialAIMessage: string;
  initialAIMessageTh: string;
  suggestedUserResponses: string[];
  learningGoals: string[];
}

export interface UserStats {
  xp: number;
  level: number;
  streak: number;
  lastActiveDate: string;
  wordsLearned: number;
  quizzesCompleted: number;
  conversationsDone: number;
  storiesRead: number;
  dailyGoalTarget: number;
  dailyGoalProgress: number;
  savedWordIds: string[];
  masteredWordIds: string[];
  unlockedAchievements: string[];
}

export interface Achievement {
  id: string;
  title: string;
  titleTh: string;
  description: string;
  icon: string;
  category: 'streak' | 'vocab' | 'quiz' | 'ai' | 'general';
  targetCount: number;
  rewardXP: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  thaiTranslation?: string;
  audioAvailable?: boolean;
  grammarFeedback?: {
    isCorrect: boolean;
    betterAlternative?: string;
    explanation?: string;
  };
  timestamp: number;
}

export type WritingTone = 'casual' | 'business' | 'academic' | 'creative';

export interface WritingCorrection {
  original: string;
  corrected: string;
  explanationTh: string;
  type: 'grammar' | 'spelling' | 'punctuation' | 'word-choice' | 'tone';
}

export interface VocabUpgrade {
  originalWord: string;
  betterAlternatives: string[];
  reasonTh: string;
}

export interface WritingEvaluationResult {
  overallScore: number; // 0 - 100
  cefrLevel: CEFRLevel | 'C2';
  rubric: {
    grammar: number; // 0 - 100
    vocabulary: number; // 0 - 100
    clarity: number; // 0 - 100
    toneMatch: number; // 0 - 100
  };
  summaryTh: string;
  improvedText: string;
  corrections: WritingCorrection[];
  vocabSuggestions: VocabUpgrade[];
  strengthsTh: string[];
  improvementsTh: string[];
}

export interface WritingPrompt {
  id: string;
  title: string;
  titleTh: string;
  category: Category;
  tone: WritingTone;
  level: CEFRLevel;
  prompt: string;
  promptTh: string;
  suggestedWordCount: string;
  sampleAnswer?: string;
  keywords: string[];
}

export interface WritingSubmission {
  id: string;
  promptTitle?: string;
  tone: WritingTone;
  originalText: string;
  evaluation: WritingEvaluationResult;
  timestamp: number;
}

