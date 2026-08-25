import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      scenarioTitle, 
      systemPrompt, 
      userMessage, 
      conversationHistory = [], 
      customApiKey 
    } = body;

    const apiKey = customApiKey || process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Fallback intelligent simulation if no API key is configured
      const simulatedResponse = generateSimulatedResponse(scenarioTitle, userMessage);
      return NextResponse.json(simulatedResponse);
    }

    const ai = new GoogleGenAI({ apiKey });

    const promptInstructions = `
You are an expert English language tutor and roleplay partner in the following scenario:
Scenario: "${scenarioTitle}"
Persona & Rules: ${systemPrompt}

The user said: "${userMessage}"

You must respond with a JSON object in this exact format:
{
  "replyEn": "Your natural in-character English reply (1-3 sentences)",
  "replyTh": "Thai translation of your reply for learner understanding",
  "feedback": {
    "isCorrect": true or false,
    "betterAlternative": "A more natural native phrase if user made a mistake or used unnatural English, otherwise empty string",
    "explanation": "Brief explanation in Thai of grammar or why the alternative is better (if applicable)"
  }
}
Only output the JSON object without markdown fences or extra text.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: promptInstructions
    });

    const text = response.text || '';
    // Clean potential json code fences
    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    try {
      const parsed = JSON.parse(cleanJson);
      return NextResponse.json(parsed);
    } catch {
      return NextResponse.json({
        replyEn: text || "That's great! Let's continue.",
        replyTh: "ยอดเยี่ยมมากครับ! มาคุยกันต่อเลย",
        feedback: {
          isCorrect: true,
          betterAlternative: '',
          explanation: ''
        }
      });
    }

  } catch (error: any) {
    console.error('Gemini API Route Error:', error);
    // Graceful fallback response on error
    return NextResponse.json({
      replyEn: "I understood your point! Could you tell me more about that?",
      replyTh: "ผมเข้าใจที่คุณพูดแล้วครับ ช่วยเล่าเพิ่มเติมเกี่ยวกับเรื่องนั้นได้ไหมครับ?",
      feedback: {
        isCorrect: true,
        betterAlternative: '',
        explanation: 'เชื่อมต่อ AI จำลอง (สามารถใส่ Gemini API Key ในตั้งค่าเพื่อเปิดระบบเต็มรูปแบบ)'
      }
    });
  }
}

function generateSimulatedResponse(scenarioTitle: string, userMessage: string) {
  const lower = userMessage.toLowerCase();
  
  if (scenarioTitle.toLowerCase().includes('cafe')) {
    if (lower.includes('latte') || lower.includes('coffee') || lower.includes('cappuccino')) {
      return {
        replyEn: "Great choice! Would you like that hot or iced, and what size can I get for you?",
        replyTh: "เลือกได้เยี่ยมเลยครับ! รับเป็นแบบร้อนหรือเย็นดีครับ แล้วรับขนาดไหนดี?",
        feedback: {
          isCorrect: true,
          betterAlternative: lower.startsWith('i want') ? "I'd like a..." : "",
          explanation: lower.startsWith('i want') ? "การใช้ 'I would like' หรือ 'Can I get' จะสุภาพกว่า 'I want'" : ""
        }
      };
    }
    return {
      replyEn: "Sure thing! Would you like any pastry or muffin to go with your drink today?",
      replyTh: "ได้เลยครับ วันนี้รับขนมอบหรือมัฟฟินทานคู่กับเครื่องดื่มด้วยไหมครับ?",
      feedback: {
        isCorrect: true,
        betterAlternative: "",
        explanation: ""
      }
    };
  }

  if (scenarioTitle.toLowerCase().includes('hotel')) {
    return {
      replyEn: "Thank you! I have located your booking. Here is your key card for room 402 on the 4th floor.",
      replyTh: "ขอบคุณครับ ผมพบข้อมูลการจองของคุณแล้ว นี่คือคีย์การ์ดห้อง 402 บนชั้น 4 ครับ",
      feedback: {
        isCorrect: true,
        betterAlternative: "",
        explanation: ""
      }
    };
  }

  if (scenarioTitle.toLowerCase().includes('interview')) {
    return {
      replyEn: "That is very insightful! Could you describe a challenging project you handled and how you overcame the obstacles?",
      replyTh: "น่าสนใจมากครับ คุณช่วยเล่าถึงโปรเจกต์ที่ท้าทายที่คุณเคยดูแล และวิธีที่คุณก้าวข้ามอุปสรรคเหล่านั้นให้ฟังหน่อยได้ไหมครับ?",
      feedback: {
        isCorrect: true,
        betterAlternative: "",
        explanation: ""
      }
    };
  }

  return {
    replyEn: "That sounds very interesting! How do you usually prepare for this kind of situation?",
    replyTh: "ฟังดูน่าสนใจมากเลยครับ ปกติแล้วคุณเตรียมตัวสำหรับสถานการณ์แบบนี้อย่างไรบ้างครับ?",
    feedback: {
      isCorrect: true,
      betterAlternative: "",
      explanation: ""
    }
  };
}
