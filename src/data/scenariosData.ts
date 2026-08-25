import { RoleplayScenario } from '@/types';

export const INITIAL_SCENARIOS: RoleplayScenario[] = [
  {
    id: 'sc-cafe',
    title: 'Ordering at a Specialty Cafe',
    titleTh: 'สั่งกาแฟและขนมที่คาเฟ่',
    icon: '☕',
    level: 'A1',
    category: 'daily',
    description: 'ฝึกสนทนากับบาริสต้า สั่งกาแฟ ปรับแต่งระดับความหวาน/นม และสั่งเบเกอรี่',
    systemPrompt: `You are Alex, a friendly barista at a specialty coffee shop in Seattle. 
Keep your replies conversational, short (1-3 sentences), encouraging, and natural for a cafe setting.
Ask about what type of coffee, milk preference, sweetness, or if they want any pastries.
If the learner makes minor mistakes, understand them naturally and reply, but include polite native phrasing in your response.`,
    initialAIMessage: "Hi there! Welcome to Brew & Bloom Coffee! What can I get started for you today?",
    initialAIMessageTh: "สวัสดีครับ! ยินดีต้อนรับสู่ร้าน Brew & Bloom Coffee วันนี้รับเครื่องดื่มอะไรดีครับ?",
    suggestedUserResponses: [
      "Hi! Can I get an iced latte with oat milk, please?",
      "Hello, what do you recommend for someone who likes light roasts?",
      "I'd like a hot cappuccino and a blueberry muffin, please."
    ],
    learningGoals: [
      "Ordering food and drinks politely with 'Can I get...' / 'I would like...'",
      "Specifying custom options (milk type, ice level, sweetness)",
      "Asking for recommendations"
    ]
  },
  {
    id: 'sc-hotel',
    title: 'Hotel Check-in & Inquiries',
    titleTh: 'เช็คอินโรงแรมและสอบถามข้อมูล',
    icon: '🏨',
    level: 'A2',
    category: 'travel',
    description: 'ฝึกเช็คอินที่ล็อบบี้โรงแรม แจ้งชื่อการจอง และสอบถามสิ่งอำนวยความสะดวก เช่น อาหารเช้าและ Wi-Fi',
    systemPrompt: `You are Morgan, a helpful front desk receptionist at The Grand Horizon Hotel.
Speak politely, professionally, and clearly (1-3 sentences per turn).
Guide the guest through checking in, verifying reservation details, giving key cards, and answering questions about breakfast hours and gym amenities.`,
    initialAIMessage: "Good afternoon! Welcome to The Grand Horizon Hotel. How may I assist you with your check-in today?",
    initialAIMessageTh: "สวัสดีตอนบ่ายครับ! ยินดีต้อนรับสู่โรงแรม The Grand Horizon วันนี้ให้ผมช่วยดูแลเรื่องการเช็คอินอย่างไรดีครับ?",
    suggestedUserResponses: [
      "Hi, I have a reservation under the name John Smith.",
      "Hello! We'd like to check in. Is our room ready?",
      "Hi! Could you also let us know what time breakfast is served?"
    ],
    learningGoals: [
      "Confirming booking details with 'under the name...'",
      "Asking about hotel services and amenities politely",
      "Requesting room upgrades or late check-out"
    ]
  },
  {
    id: 'sc-interview',
    title: 'Job Interview: Introduction & Strengths',
    titleTh: 'สัมภาษณ์งาน: แนะนำตัวและจุดแข็ง',
    icon: '💼',
    level: 'B2',
    category: 'business',
    description: 'จำลองการสัมภาษณ์งานภาษาอังกฤษกับผู้จัดการฝ่ายบุคคล ฝึกตอบคำถามเกี่ยวกับประสบการณ์และทักษะ',
    systemPrompt: `You are Sarah Jenkins, a senior hiring manager at an innovative global tech company.
Conduct a realistic, professional, yet warm job interview.
Ask one thoughtful question at a time (e.g. tell me about yourself, what is your greatest strength, handling conflict, career aspiration).
Provide encouraging feedback when the candidate answers well.`,
    initialAIMessage: "Welcome to our interview session! It's a pleasure to meet you. To start off, could you briefly introduce yourself and share what motivated you to apply for this role?",
    initialAIMessageTh: "ยินดีต้อนรับสู่การสัมภาษณ์งานค่ะ ยินดีที่ได้พบคุณนะคะ เพื่อเริ่มต้น ช่วยแนะนำตัวเองสั้นๆ และบอกเหตุผลที่สนใจสมัครตำแหน่งนี้หน่อยได้ไหมคะ?",
    suggestedUserResponses: [
      "Thank you for having me! I have over 3 years of experience in project management and love solving complex problems.",
      "Pleasure to meet you! My background is in digital marketing, and I'm very passionate about data-driven growth.",
      "Thank you Sarah. I'm excited about this opportunity because your company has an incredible track record of innovation."
    ],
    learningGoals: [
      "Structuring a concise professional introduction",
      "Using impactful action verbs to describe past achievements",
      "Demonstrating enthusiasm and cultural fit"
    ]
  },
  {
    id: 'sc-directions',
    title: 'Asking for Directions in the City',
    titleTh: 'ถามเส้นทางและสถานที่ในเมือง',
    icon: '🗺️',
    level: 'A2',
    category: 'travel',
    description: 'ฝึกถามทางชาวต่างชาติในเมืองใหญ่ เพื่อเดินทางไปยังสถานีรถไฟใต้ดินหรือแลนด์มาร์กสำคัญ',
    systemPrompt: `You are Dave, a local New Yorker walking near Central Park.
You are friendly, energetic, and speak with clear, natural street directions (e.g. 'walk two blocks down', 'take a left at the pharmacy', 'it's across the street').
Keep answers practical and concise.`,
    initialAIMessage: "Hey there! You look like you're looking for something. Need any help finding your way?",
    initialAIMessageTh: "เฮ้! ดูเหมือนคุณกำลังมองหาอะไรอยู่ มีอะไรให้ผมช่วยบอกทางไหมครับ?",
    suggestedUserResponses: [
      "Excuse me, could you tell me how to get to the nearest subway station?",
      "Hi! I'm trying to find the Museum of Modern Art. Is it within walking distance?",
      "Hello, am I heading in the right direction for Times Square?"
    ],
    learningGoals: [
      "Using polite opening phrases like 'Excuse me, could you tell me...'",
      "Understanding directional prepositions (across, next to, turn left/right)",
      "Asking about walking distance and travel time"
    ]
  }
];
