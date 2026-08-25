import { WritingPrompt } from '@/types';

export const INITIAL_WRITING_PROMPTS: WritingPrompt[] = [
  {
    id: 'wp-biz-1',
    title: 'Professional Email: Requesting a Project Deadline Extension',
    titleTh: 'อีเมลธุรกิจ: ขอขยายเวลาส่งงานโปรเจกต์',
    category: 'business',
    tone: 'business',
    level: 'B1',
    prompt: 'Write a polite, professional email to your manager explaining why your team needs a 3-day extension on the quarterly project report.',
    promptTh: 'เขียนอีเมลอย่างสุภาพและเป็นทางการถึงหัวหน้างาน เพื่อชี้แจงเหตุผลที่ทีมของคุณต้องการขอขยายกำหนดส่งรายงานประจำไตรมาสออกไปอีก 3 วัน',
    suggestedWordCount: '60 - 120 คำ',
    sampleAnswer: 'Dear Mr. Henderson,\n\nI am writing to respectfully request a brief 3-day extension for the Q3 market report, initially due this Friday.\n\nWhile the primary analysis is complete, our team recently received additional survey data from key clients that will significantly enhance the report\'s accuracy. We want to ensure the final deliverable provides the most actionable insights for leadership.\n\nCould we submit the finalized document by next Tuesday, October 24th? Thank you very much for your understanding and continuous support.\n\nBest regards,\nAlex Morgan',
    keywords: ['respectfully request', 'extension', 'accuracy', 'actionable insights', 'deliverable']
  },
  {
    id: 'wp-biz-2',
    title: 'Follow-up Email After a Business Meeting',
    titleTh: 'อีเมลสรุปและติดตามผลหลังการประชุมทางธุรกิจ',
    category: 'business',
    tone: 'business',
    level: 'B2',
    prompt: 'Write a follow-up email to a prospective client summarizing key action items discussed during yesterday\'s proposal meeting.',
    promptTh: 'เขียนอีเมลติดตามผลถึงลูกค้า โดยสรุปประเด็นสำคัญและ Action Items ที่ได้ตกลงร่วมกันจากการประชุมนำเสนองานเมื่อวานนี้',
    suggestedWordCount: '80 - 150 คำ',
    sampleAnswer: 'Dear Ms. Vance,\n\nThank you for taking the time to meet with our team yesterday. We truly appreciated the opportunity to discuss how our software solution can optimize your supply chain workflow.\n\nAs agreed during the meeting, here are the immediate next steps:\n1. Our technical lead will provide customized API documentation by Thursday.\n2. We will prepare a revised pricing tier based on your projected user volume.\n\nPlease let us know if there are any additional points you would like us to address before our follow-up call next week.\n\nWarm regards,\nJordan Lee',
    keywords: ['taking the time', 'optimize workflow', 'action items', 'projected volume', 'follow-up']
  },
  {
    id: 'wp-acad-1',
    title: 'IELTS Essay: Remote Work vs Traditional Office',
    titleTh: 'เรียงความ IELTS Task 2: ทำงานจากที่บ้านเทียบกับทำงานที่ออฟฟิศ',
    category: 'academic',
    tone: 'academic',
    level: 'B2',
    prompt: 'Some people argue that working from home increases productivity and work-life balance, while others believe office environments foster better collaboration. Discuss both views and give your opinion.',
    promptTh: 'บางคนเชื่อว่าการทำงานจากที่บ้านเพิ่มประสิทธิภาพและความสมดุลในชีวิต ในขณะที่บางคนเชื่อว่าการทำงานที่ออฟฟิศช่วยให้ทำงานร่วมกันได้ดีกว่า จงอภิปรายทั้งสองมุมมองและแสดงความคิดเห็นของคุณ',
    suggestedWordCount: '150 - 250 คำ',
    sampleAnswer: 'The debate between remote working and traditional office setups has intensified in recent years. While both models offer distinct advantages, the optimal approach depends heavily on industry requirements and individual work styles.\n\nProponents of remote work highlight enhanced flexibility and reduced commute stress, which frequently translates into higher personal productivity and job satisfaction. Without geographical limitations, employees can design comfortable work environments tailored to their focus.\n\nConversely, traditional office spaces promote spontaneous collaboration, mentorship, and a cohesive corporate culture. Face-to-face interactions often resolve misunderstandings more rapidly than virtual messaging platforms.\n\nIn conclusion, while working from home offers undeniable lifestyle perks, hybrid arrangements strike the most balanced compromise between personal autonomy and collaborative teamwork.',
    keywords: ['optimal approach', 'proponents', 'spontaneous collaboration', 'cohesive culture', 'hybrid arrangements']
  },
  {
    id: 'wp-acad-2',
    title: 'Short Academic Opinion: Artificial Intelligence in Education',
    titleTh: 'บทความวิชาการสั้น: ปัญญาประดิษฐ์ (AI) ในการศึกษา',
    category: 'academic',
    tone: 'academic',
    level: 'C1',
    prompt: 'Evaluate the transformative potential and ethical considerations of integrating AI-powered tutoring tools into classroom environments.',
    promptTh: 'ประเมินศักยภาพในการเปลี่ยนแปลงและข้อควรระวังด้านจริยธรรมในการนำเครื่องมือ AI มาใช้ช่วยสอนในห้องเรียน',
    suggestedWordCount: '120 - 200 คำ',
    sampleAnswer: 'Artificial intelligence is fundamentally revolutionizing modern pedagogical approaches by offering personalized learning pathways tailored to individual student paces. AI tutors can instantly diagnose conceptual gaps and deliver adaptive exercises, thereby democratizing access to high-quality academic support.\n\nHowever, ethical challenges regarding data privacy, academic dishonesty, and the potential erosion of critical thinking skills cannot be overlooked. Educational institutions must establish comprehensive governance frameworks that position AI as a supplementary learning accelerator rather than a total replacement for human pedagogical mentorship.',
    keywords: ['pedagogical approaches', 'democratizing access', 'adaptive exercises', 'governance frameworks', 'supplementary']
  },
  {
    id: 'wp-daily-1',
    title: 'Casual Message: Describing Your Dream Travel Destination',
    titleTh: 'ข้อความสบายๆ: เล่าถึงสถานที่ท่องเที่ยวในฝันของคุณ',
    category: 'daily',
    tone: 'casual',
    level: 'A2',
    prompt: 'Write a casual paragraph to a friend describing a country you would love to visit and explaining what you want to do there.',
    promptTh: 'เขียนข้อความสั้นๆ เล่าให้เพื่อนฟังอย่างเป็นกันเองเกี่ยวกับประเทศที่คุณใฝ่ฝันอยากไปเที่ยว และกิจกรรมที่คุณอยากทำที่นั่น',
    suggestedWordCount: '50 - 100 คำ',
    sampleAnswer: 'Hey Sam! If I could book a flight anywhere tomorrow, I would definitely choose Japan. I have always wanted to see the cherry blossoms in Kyoto and explore the bustling streets of Tokyo. Plus, I really want to try authentic ramen from local street stalls and visit historic shrines in the mountains. What about you? Where is your dream vacation spot?',
    keywords: ['book a flight', 'cherry blossoms', 'bustling streets', 'authentic', 'vacation spot']
  },
  {
    id: 'wp-travel-1',
    title: 'Travel Inquiry: Hotel Special Request & Late Check-in',
    titleTh: 'การสอบถามข้อมูลท่องเที่ยว: ขอห้องพักพิเศษและแจ้งเช็คอินดึก',
    category: 'travel',
    tone: 'casual',
    level: 'B1',
    prompt: 'Write a polite message to a hotel concierge notifying them of your late arrival flight and requesting a quiet room with a high floor.',
    promptTh: 'เขียนข้อความสุภาพถึงโรงแรมเพื่อแจ้งว่าไฟลต์บินจะถึงดึก และขอห้องพักที่เงียบสงบบนชั้นสูง',
    suggestedWordCount: '50 - 100 คำ',
    sampleAnswer: 'Dear Hotel Grand Team,\n\nI am writing regarding my reservation (#GH-8892) for arrival on November 15th. Due to an evening flight schedule, I anticipate arriving at the front desk around 11:30 PM. Please hold my room for late check-in.\n\nAdditionally, if possible, I would appreciate a quiet room located on a higher floor away from the elevators. Thank you very much for your kind assistance!\n\nBest regards,\nPiti S.',
    keywords: ['regarding my reservation', 'anticipate arriving', 'late check-in', 'higher floor', 'kind assistance']
  }
];
