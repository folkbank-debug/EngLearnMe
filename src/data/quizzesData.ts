import { QuizQuestion } from '@/types';

export const INITIAL_QUIZZES: QuizQuestion[] = [
  // 1. Multiple Choice - Daily
  {
    id: 'q-1',
    type: 'multiple-choice',
    level: 'A1',
    category: 'daily',
    prompt: 'เลือกคำศัพท์ที่แปลว่า "อร่อยมาก" ให้ถูกต้อง:',
    options: ['Convenient', 'Delicious', 'Schedule', 'Resilient'],
    correctAnswer: 'Delicious',
    explanationTh: 'Delicious (/dɪˈlɪʃ.əs/) แปลว่า รสชาติดีเลิศ หรือ อร่อยมาก',
    hint: 'ขึ้นต้นด้วยตัว D และมักใช้ชมอาหาร'
  },
  // 2. Fill in the blank - Business
  {
    id: 'q-2',
    type: 'fill-blank',
    level: 'B1',
    category: 'business',
    prompt: 'เติมคำในช่องว่าง: "Let\'s check our ______ before finalizing the project meeting date."',
    options: ['recipe', 'schedule', 'flavor', 'luggage'],
    correctAnswer: 'schedule',
    explanationTh: 'คำว่า schedule แปลว่า ตารางเวลาหรือกำหนดการ ซึ่งสอดคล้องกับบริบทการนัดหมายประชุมงาน',
    hint: 'แปลว่า ตารางเวลา / กำหนดการ'
  },
  // 3. Sentence Reorder - Travel
  {
    id: 'q-3',
    type: 'reorder',
    level: 'A2',
    category: 'travel',
    prompt: 'เรียงประโยคภาษาอังกฤษให้ถูกต้อง: "ฉันต้องการจองโต๊ะสำหรับ 2 ท่าน"',
    correctAnswer: ['I', 'would', 'like', 'to', 'reserve', 'a', 'table', 'for', 'two'],
    wordsForReorder: ['reserve', 'I', 'a', 'would', 'two', 'table', 'for', 'like', 'to'],
    explanationTh: 'โครงสร้างสุภาพ: "I would like to + Verb (reserve) + Object (a table) + for two"',
    hint: 'เริ่มต้นด้วย "I would like to..."'
  },
  // 4. Idiom Meaning
  {
    id: 'q-4',
    type: 'multiple-choice',
    level: 'A2',
    category: 'idioms',
    prompt: 'สำนวน "A piece of cake" มีความหมายตรงกับข้อใด?',
    options: [
      'ขนมเค้กหนึ่งชิ้น',
      'งานที่ง่ายดายมาก (ง่ายเหมือนปอกกล้วย)',
      'การจัดงานวันเกิด',
      'การแบ่งปันอาหาร'
    ],
    correctAnswer: 'งานที่ง่ายดายมาก (ง่ายเหมือนปอกกล้วย)',
    explanationTh: 'สำนวน "A piece of cake" เป็น idiom แปลว่า "เรื่องง่ายๆ หรือหมูๆ"',
    hint: 'เป็นสำนวนเปรียบเทียบความง่ายในการทำสิ่งใดสิ่งหนึ่ง'
  },
  // 5. Grammar & Vocab - Academic
  {
    id: 'q-5',
    type: 'multiple-choice',
    level: 'B2',
    category: 'academic',
    prompt: 'เลือกคำคุณศัพท์ที่เหมาะสม: "The professor provided a ________ review of all exam topics."',
    options: ['resilient', 'comprehensive', 'convenient', 'spicy'],
    correctAnswer: 'comprehensive',
    explanationTh: 'comprehensive แปลว่า ครอบคลุม ละเอียดถี่ถ้วน (a comprehensive review = การทบทวนเนื้อหาอย่างครอบคลุมครบถ้วน)',
    hint: 'แปลว่า ละเอียดและครอบคลุมทุกด้าน'
  },
  // 6. Sentence Reorder - Tech
  {
    id: 'q-6',
    type: 'reorder',
    level: 'B2',
    category: 'tech',
    prompt: 'เรียงประโยค: "อัลกอริทึมนี้ช่วยแก้ปัญหาที่ซับซ้อนได้อย่างรวดเร็ว"',
    correctAnswer: ['This', 'algorithm', 'solves', 'complex', 'problems', 'very', 'quickly'],
    wordsForReorder: ['solves', 'This', 'quickly', 'complex', 'algorithm', 'very', 'problems'],
    explanationTh: 'Subject (This algorithm) + Verb (solves) + Object (complex problems) + Adverb (very quickly)',
    hint: 'ประธานคือ This algorithm'
  },
  // 7. Listening / Audio Prompt
  {
    id: 'q-7',
    type: 'listen-spell',
    level: 'A2',
    category: 'daily',
    prompt: 'ฟังเสียงและพิมพ์คำศัพท์ภาษาอังกฤษที่ได้ยินให้ถูกต้อง:',
    audioPrompt: 'Recommend',
    correctAnswer: 'recommend',
    explanationTh: 'คำที่ถูกต้องคือ Recommend (/ˌrek.əˈmend/) สะกดด้วย r-e-c-o-m-m-e-n-d มี m สองตัวและ c ตัวเดียว',
    hint: 'ขึ้นต้นด้วย R แปลว่า แนะนำ'
  },
  // 8. Business Negotiation Fill-in
  {
    id: 'q-8',
    type: 'fill-blank',
    level: 'B2',
    category: 'business',
    prompt: 'เติมคำในช่องว่าง: "Both companies met to ________ the pricing terms."',
    options: ['negotiate', 'delicious', 'itinerary', 'resilient'],
    correctAnswer: 'negotiate',
    explanationTh: 'negotiate เป็นกริยาแปลว่า เจรจาต่อรอง เข้ากับบริบทการประชุมเพื่อตกลงเรื่องราคา',
    hint: 'แปลว่า เจรจาต่อรอง'
  }
];
