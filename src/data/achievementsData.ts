import { Achievement } from '@/types';

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-first-word',
    title: 'First Word',
    titleTh: 'ก้าวแรกสู่ความสำเร็จ',
    description: 'เรียนรู้และทบทวนคำศัพท์แรกสำเร็จ',
    icon: '🌱',
    category: 'vocab',
    targetCount: 1,
    rewardXP: 50
  },
  {
    id: 'ach-vocab-master-10',
    title: 'Word Collector',
    titleTh: 'นักสะสมคำศัพท์ (10 คำ)',
    description: 'จดจำคำศัพท์ครบ 10 คำ',
    icon: '📚',
    category: 'vocab',
    targetCount: 10,
    rewardXP: 100
  },
  {
    id: 'ach-quiz-champ',
    title: 'Quiz Champion',
    titleTh: 'เซียนควิซภาษาอังกฤษ',
    description: 'ทำแบบทดสอบผ่านอย่างน้อย 3 ชุด',
    icon: '🎯',
    category: 'quiz',
    targetCount: 3,
    rewardXP: 150
  },
  {
    id: 'ach-ai-talker',
    title: 'Fluent Talker',
    titleTh: 'นักสนทนากับ AI',
    description: 'ฝึกพูดคุยจำลองสถานการณ์กับ AI อย่างน้อย 2 บทสนทนา',
    icon: '🤖',
    category: 'ai',
    targetCount: 2,
    rewardXP: 150
  },
  {
    id: 'ach-story-worm',
    title: 'Story Explorer',
    titleTh: 'นักอ่านเรื่องสั้น',
    description: 'อ่านเรื่องสั้นและทำแบบทดสอบความเข้าใจครบ 1 เรื่อง',
    icon: '📖',
    category: 'general',
    targetCount: 1,
    rewardXP: 100
  },
  {
    id: 'ach-streak-3',
    title: 'Consistency Pro',
    titleTh: 'ความสม่ำเสมอคือพลัง (Streak 3 วัน)',
    description: 'เข้าเรียนติดต่อกัน 3 วัน',
    icon: '🔥',
    category: 'streak',
    targetCount: 3,
    rewardXP: 200
  }
];
