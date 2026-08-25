import { StoryItem } from '@/types';

export const INITIAL_STORIES: StoryItem[] = [
  {
    id: 'st-coffee-encounter',
    title: 'An Unexpected Encounter at the Cafe',
    titleTh: 'การพบกันที่ไม่คาดฝัน ณ ร้านกาแฟ',
    level: 'A2',
    category: 'daily',
    readTimeMinutes: 3,
    coverEmoji: '☕',
    summary: 'A short story about Emma finding unexpected inspiration while waiting out a rainy afternoon in a cozy corner cafe.',
    paragraphs: [
      {
        sentences: [
          {
            id: 's-1-1',
            en: 'Rain began pouring heavily across the bustling city streets of London.',
            th: 'สายฝนเริ่มเทกระหน่ำลงมาอย่างหนักทั่วท้องถนนที่แสนพลุกพล่านของกรุงลอนดอน'
          },
          {
            id: 's-1-2',
            en: 'Emma quickly ran under the yellow awning of a small, cozy coffee shop.',
            th: 'เอ็มม่ารีบวิ่งเข้าไปหลบใต้กันสาดสีเหลืองของร้านกาแฟเล็กๆ ที่แสนอบอุ่น'
          },
          {
            id: 's-1-3',
            en: 'The rich aroma of freshly roasted beans and warm cinnamon immediately greeted her.',
            th: 'กลิ่นหอมอบอวลของเมล็ดกาแฟคั่วใหม่และอบเชยอุ่นๆ ลอยมาต้อนรับเธอทันที'
          }
        ]
      },
      {
        sentences: [
          {
            id: 's-1-4',
            en: 'She ordered a hot vanilla latte and sat near the foggy window.',
            th: 'เธอสั่งวานิลลาลาเต้ร้อนหนึ่งแก้วและนั่งลงข้างหน้าต่างที่ปกคลุมด้วยฝ้า'
          },
          {
            id: 's-1-5',
            en: 'An elderly gentleman sitting at the next table smiled kindly and said, "A good book and warm coffee can make any stormy day delightful."',
            th: 'สุภาพบุรุษสูงวัยที่นั่งโต๊ะข้างๆ ยิ้มอย่างใจดีและกล่าวว่า "หนังสือดีๆ สักเล่มกับกาแฟอุ่นๆ สักแก้ว สามารถเปลี่ยนวันฝนตกให้กลายเป็นวันที่รื่นรมย์ได้เสมอ"'
          },
          {
            id: 's-1-6',
            en: 'Emma smiled back and realized that quiet moments often bring the greatest joy.',
            th: 'เอ็มม่ายิ้มตอบและตระหนักได้ว่า ช่วงเวลาที่เงียบสงบมักจะนำพาความสุขที่ยิ่งใหญ่ที่สุดมาให้เราเสมอ'
          }
        ]
      }
    ],
    vocabulary: [
      { word: 'Bustling', meaningTh: 'พลุกพล่าน, วุ่นวายไปด้วยผู้คน', phonetic: '/ˈbʌs.lɪŋ/' },
      { word: 'Awning', meaningTh: 'กันสาด, ผ้าใบกันแดดฝน', phonetic: '/ˈɔː.nɪŋ/' },
      { word: 'Aroma', meaningTh: 'กลิ่นหอม (ของอาหาร/เครื่องดื่ม)', phonetic: '/əˈroʊ.mə/' },
      { word: 'Delightful', meaningTh: 'น่ารื่นรมย์, น่ายินดีอย่างยิ่ง', phonetic: '/dɪˈlaɪt.fəl/' }
    ],
    comprehensionQuiz: [
      {
        question: 'Why did Emma enter the coffee shop?',
        options: [
          'To meet her business partner',
          'To take shelter from the heavy rain',
          'To buy breakfast for her family',
          'To apply for a job'
        ],
        answer: 1,
        explanation: 'Emma ran into the coffee shop to escape the pouring rain in London.'
      },
      {
        question: 'What beverage did Emma order?',
        options: [
          'Iced Americano',
          'Hot Vanilla Latte',
          'Green Tea',
          'Hot Chocolate'
        ],
        answer: 1,
        explanation: 'The story mentions: "She ordered a hot vanilla latte and sat near the foggy window."'
      }
    ]
  },
  {
    id: 'st-tech-future',
    title: 'The Spark of Innovation',
    titleTh: 'ประกายไฟแห่งนวัตกรรม',
    level: 'B2',
    category: 'tech',
    readTimeMinutes: 4,
    coverEmoji: '💡',
    summary: 'How a passionate young engineer turned a simple daily frustration into an award-winning sustainable technology solution.',
    paragraphs: [
      {
        sentences: [
          {
            id: 's-2-1',
            en: 'Liam spent countless sleepless nights in his modest garage workshop, surrounded by circuit boards and messy wire harnesses.',
            th: 'เลียมใช้เวลาค่ำคืนที่อดหลับอดนอนนับไม่ถ้วนในโรงซ่อมรถเล็กๆ ของเขา ท่ามกลางแผงวงจรและสายไฟที่ระโยงระยาง'
          },
          {
            id: 's-2-2',
            en: 'His goal was ambitious: to build an energy-efficient sensor powered entirely by ambient indoor light.',
            th: 'เป้าหมายของเขานั้นทะเยอทะยานมาก นั่นคือการสร้างเซ็นเซอร์ประหยัดพลังงานที่ทำงานได้ด้วยแสงไฟธรรมชาติภายในอาคารโดยสิ้นเชิง'
          }
        ]
      },
      {
        sentences: [
          {
            id: 's-2-3',
            en: 'After thirty-two failed prototypes, his perseverance finally yielded a historic breakthrough.',
            th: 'หลังจากต้นแบบล้มเหลวไปถึงสามสิบสองครั้ง ความเพียรพยายามของเขาก็ส่งผลให้เกิดการค้นพบครั้งสำคัญในประวัติศาสตร์'
          },
          {
            id: 's-2-4',
            en: 'The miniature sensor blinked with steady blue light, transmitting data continuously without a battery.',
            th: 'เซ็นเซอร์ขนาดจิ๋วกะพริบแสงสีฟ้าอย่างมั่นคง พร้อมส่งข้อมูลอย่างต่อเนื่องโดยไม่ต้องพึ่งพาแบตเตอรี่เลย'
          },
          {
            id: 's-2-5',
            en: '"True innovation does not come from luck; it is forged by persistent curiosity," Liam noted in his journal.',
            th: '"นวัตกรรมที่แท้จริงไม่ได้เกิดจากโชคช่วย แต่มันถูกหล่อหลอมขึ้นจากความใฝ่รู้อย่างไม่ย่อท้อ" เลียมบันทึกไว้ในสมุดไดอารี่ของเขา'
          }
        ]
      }
    ],
    vocabulary: [
      { word: 'Ambitious', meaningTh: 'ทะเยอทะยาน, มีความตั้งใจสูง', phonetic: '/æmˈbɪʃ.əs/' },
      { word: 'Ambient', meaningTh: 'ที่มีอยู่โดยรอบ (เช่น แสง, อุณหภูมิ)', phonetic: '/ˈæm.bi.ənt/' },
      { word: 'Perseverance', meaningTh: 'ความพากเพียร, ความอดทนไม่ย่อท้อ', phonetic: '/ˌpɜː.səˈvɪə.rəns/' },
      { word: 'Breakthrough', meaningTh: 'การค้นพบครั้งสำคัญ, การก้าวกระโดด', phonetic: '/ˈbreɪk.θruː/' }
    ],
    comprehensionQuiz: [
      {
        question: 'What made Liam\'s sensor prototype unique?',
        options: [
          'It was made of 24-karat gold',
          'It operated using ambient light without requiring a battery',
          'It was the largest sensor ever built',
          'It could only be used underwater'
        ],
        answer: 1,
        explanation: 'The sensor operated continuously powered entirely by ambient indoor light without a battery.'
      },
      {
        question: 'How many prototypes failed before he achieved success?',
        options: ['12', '20', '32', '50'],
        answer: 2,
        explanation: 'The story explicitly mentions: "After thirty-two failed prototypes, his perseverance finally yielded a historic breakthrough."'
      }
    ]
  }
];
