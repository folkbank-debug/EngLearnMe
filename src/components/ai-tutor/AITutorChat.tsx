'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  BotMessageSquare, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  Sparkles, 
  RotateCcw, 
  Settings2
} from 'lucide-react';
import { RoleplayScenario, ChatMessage } from '@/types';
import { INITIAL_SCENARIOS } from '@/data/scenariosData';
import { SpeechService, ISpeechRecognition } from '@/lib/speech';
import { StorageService } from '@/lib/storage';

interface AITutorChatProps {
  onAddXP: (amount: number) => void;
  onOpenSettings: () => void;
}

let messageSeq = 0;
function createMessageId(prefix: string): string {
  messageSeq += 1;
  return `${prefix}-${messageSeq}`;
}

function createInitialMessage(scenario: RoleplayScenario): ChatMessage {
  return {
    id: createMessageId(`ai-${scenario.id}`),
    sender: 'ai',
    text: scenario.initialAIMessage,
    thaiTranslation: scenario.initialAIMessageTh,
    audioAvailable: true,
    timestamp: 0
  };
}

export const AITutorChat: React.FC<AITutorChatProps> = ({
  onAddXP,
  onOpenSettings
}) => {
  const [selectedScenario, setSelectedScenario] = useState<RoleplayScenario>(INITIAL_SCENARIOS[0]);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createInitialMessage(INITIAL_SCENARIOS[0])]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [showThaiTranslations, setShowThaiTranslations] = useState(true);
  const [showSuggestedResponses] = useState(true);

  const recognizerRef = useRef<ISpeechRecognition | null>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSelectScenario = (scenario: RoleplayScenario) => {
    setSelectedScenario(scenario);
    setMessages([createInitialMessage(scenario)]);
    setInputText('');
  };

  const handleResetConversation = () => {
    setMessages([createInitialMessage(selectedScenario)]);
    setInputText('');
  };

  const handleSendMessage = async (customText?: string) => {
    const textToSend = (customText || inputText).trim();
    if (!textToSend || isLoading) return;

    const userMsg: ChatMessage = {
      id: createMessageId('user'),
      sender: 'user',
      text: textToSend,
      timestamp: 0
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const settings = StorageService.getSettings();
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioTitle: selectedScenario.title,
          systemPrompt: selectedScenario.systemPrompt,
          userMessage: textToSend,
          customApiKey: settings.geminiApiKey
        })
      });

      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: createMessageId('ai'),
        sender: 'ai',
        text: data.replyEn || "I understand! Let's keep practicing.",
        thaiTranslation: data.replyTh || "",
        audioAvailable: true,
        grammarFeedback: data.feedback?.betterAlternative || data.feedback?.explanation ? data.feedback : undefined,
        timestamp: 0
      };

      setMessages((prev) => [...prev, aiMsg]);
      onAddXP(20);

      // Auto play speech if enabled
      if (settings.autoPlayAudio) {
        SpeechService.speak(aiMsg.text);
      }

    } catch (e: unknown) {
      console.error('Chat error:', e);
      setMessages((prev) => [
        ...prev,
        {
          id: createMessageId('ai-err'),
          sender: 'ai',
          text: "That was great! Tell me more about what you'd like to do next.",
          thaiTranslation: "เยี่ยมมากครับ! เล่าให้ฟังหน่อยว่าอยากทำอะไรต่อไปดีครับ?",
          timestamp: 0
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Microphone STT toggle
  const toggleRecording = () => {
    if (isRecording) {
      if (recognizerRef.current) {
        recognizerRef.current.stop();
      }
      setIsRecording(false);
      return;
    }

    const recognizer = SpeechService.createRecognizer(
      (transcript, isFinal) => {
        setInputText(transcript);
        if (isFinal) {
          setIsRecording(false);
        }
      },
      (err) => {
        console.warn('Recognition error:', err);
        setIsRecording(false);
      },
      () => {
        setIsRecording(false);
      }
    );

    if (recognizer) {
      recognizerRef.current = recognizer;
      try {
        recognizer.start();
        setIsRecording(true);
      } catch (err) {
        console.error('Failed to start speech recognition:', err);
        setIsRecording(false);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <BotMessageSquare className="w-6 h-6 text-violet-600" />
            ผู้ช่วยสนทนา AI (AI Speaking & Roleplay Partner)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            ฝึกพูดคุยจำลองสถานการณ์จริง รับคำแนะนำแกรมม่าและสำนวนที่เป็นธรรมชาติ
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowThaiTranslations(!showThaiTranslations)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors ${
              showThaiTranslations 
                ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-950 dark:border-indigo-800 dark:text-indigo-300'
                : 'bg-white dark:bg-slate-800 border-slate-200 text-slate-500'
            }`}
          >
            {showThaiTranslations ? '🇹🇭 คำแปล: เปิด' : '🇹🇭 คำแปล: ปิด'}
          </button>
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50"
            title="ตั้งค่า Gemini API"
          >
            <Settings2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scenario Selector Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {INITIAL_SCENARIOS.map((sc) => {
          const isSelected = sc.id === selectedScenario.id;
          return (
            <button
              key={sc.id}
              onClick={() => handleSelectScenario(sc)}
              className={`p-3.5 rounded-2xl border text-left transition-all ${
                isSelected
                  ? 'bg-gradient-to-br from-violet-600 to-indigo-600 text-white border-violet-600 shadow-md shadow-violet-500/25 scale-102'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-violet-300 text-slate-800 dark:text-slate-200'
              }`}
            >
              <div className="text-2xl mb-1">{sc.icon}</div>
              <div className="font-bold text-xs sm:text-sm line-clamp-1">{sc.titleTh}</div>
              <div className={`text-[11px] line-clamp-1 ${isSelected ? 'text-violet-100' : 'text-slate-400'}`}>
                {sc.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Chat Box */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-indigo-100 dark:border-slate-700/60 shadow-lg flex flex-col h-[520px] overflow-hidden">
        
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-700/60 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{selectedScenario.icon}</span>
            <div>
              <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">
                {selectedScenario.titleTh} ({selectedScenario.title})
              </h3>
              <p className="text-xs text-slate-500 line-clamp-1">{selectedScenario.description}</p>
            </div>
          </div>
          <button
            onClick={handleResetConversation}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="เริ่มบทสนทนานี้ใหม่"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => {
            const isAI = msg.sender === 'ai';

            return (
              <div key={msg.id} className={`flex flex-col ${isAI ? 'items-start' : 'items-end'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl p-4 space-y-2 shadow-xs ${
                    isAI
                      ? 'bg-slate-100 dark:bg-slate-700/60 text-slate-900 dark:text-white rounded-tl-xs'
                      : 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-tr-xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm sm:text-base font-medium leading-relaxed">
                      {msg.text}
                    </p>
                    {isAI && (
                      <button
                        onClick={() => SpeechService.speak(msg.text)}
                        className="shrink-0 p-1 rounded-full text-slate-500 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                        title="ฟังเสียงอ่าน"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Thai Translation */}
                  {showThaiTranslations && msg.thaiTranslation && (
                    <p className="text-xs text-slate-500 dark:text-slate-300 pt-1.5 border-t border-slate-200 dark:border-slate-600">
                      🇹🇭 {msg.thaiTranslation}
                    </p>
                  )}
                </div>

                {/* Grammar Feedback / Native phrasing box */}
                {msg.grammarFeedback && msg.grammarFeedback.betterAlternative && (
                  <div className="mt-2 max-w-[85%] p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>คำแนะนำเพื่อการพูดที่เป๊ะและเป็นธรรมชาติยิ่งขึ้น:</span>
                    </div>
                    <p className="text-amber-900 dark:text-amber-200 font-semibold">
                      💡 ลองใช้: &ldquo;{msg.grammarFeedback.betterAlternative}&rdquo;
                    </p>
                    {msg.grammarFeedback.explanation && (
                      <p className="text-amber-700 dark:text-amber-400 opacity-90">
                        {msg.grammarFeedback.explanation}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-700 text-xs text-slate-500 w-fit">
              <div className="w-2 h-2 rounded-full bg-violet-600 animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-violet-600 animate-bounce [animation-delay:0.2s]" />
              <div className="w-2 h-2 rounded-full bg-violet-600 animate-bounce [animation-delay:0.4s]" />
              <span>AI กำลังคิดคำตอบและวิเคราะห์ไวยากรณ์...</span>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Suggested Response Chips */}
        {showSuggestedResponses && selectedScenario.suggestedUserResponses.length > 0 && (
          <div className="px-4 py-2 bg-slate-50/80 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-700 flex items-center gap-2 overflow-x-auto">
            <span className="text-[11px] font-bold text-slate-400 shrink-0">ไอเดียประโยค:</span>
            {selectedScenario.suggestedUserResponses.map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(suggestion)}
                className="shrink-0 px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs hover:border-violet-400 hover:text-violet-600 transition-colors shadow-2xs"
              >
                &ldquo;{suggestion}&rdquo;
              </button>
            ))}
          </div>
        )}

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
          {/* Mic Button */}
          <button
            type="button"
            onClick={toggleRecording}
            className={`p-3 rounded-2xl transition-all ${
              isRecording
                ? 'bg-rose-500 text-white animate-pulse shadow-md shadow-rose-500/30'
                : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
            }`}
            title={isRecording ? 'กำลังฟัง... (กดเพื่อหยุด)' : 'กดเพื่อพูดภาษาอังกฤษ'}
          >
            {isRecording ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>

          {/* Text Input */}
          <input
            type="text"
            placeholder={isRecording ? "กำลังฟังเสียงพูดภาษาอังกฤษของคุณ..." : "พิมพ์ข้อความภาษาอังกฤษ หรือกดปุ่มไมโครโฟนเพื่อพูด..."}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-violet-500"
          />

          {/* Send Button */}
          <button
            type="button"
            disabled={!inputText.trim() || isLoading}
            onClick={() => handleSendMessage()}
            className="p-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white disabled:opacity-40 disabled:cursor-not-allowed shadow-md shadow-violet-500/25 hover:opacity-95 transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
};
