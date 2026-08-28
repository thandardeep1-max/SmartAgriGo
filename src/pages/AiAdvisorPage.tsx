import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Mic,
  Volume2,
  VolumeX,
  Sparkles,
  User,
  CheckCircle2,
  RefreshCw,
  Layers,
  CloudSun,
  Sprout,
  Cpu
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useFarmData } from '../context/FarmDataContext';
import { useVoiceAssistant } from '../context/VoiceAssistantContext';
import { advisorApi } from '../services/advisorApi';
import { ChatMessage } from '../types';

interface AiAdvisorPageProps {
  onNavigate: (path: string) => void;
}

export const AiAdvisorPage: React.FC<AiAdvisorPageProps> = () => {
  const { language, t } = useLanguage();
  const { user } = useAuth();
  const { soilAnalysis, sensorTelemetry, weather } = useFarmData();
  const { openVoiceModal, speakText, stopSpeaking, isSpeaking } = useVoiceAssistant();

  const [inputQuery, setInputQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'assistant',
      text:
        language === 'hi'
          ? `नमस्ते राजेश जी! मैं आपका **ग्रीनग्रिड एआई कृषि सलाहकार** हूँ।\n\nमैंने आपके खेत का लाइव डेटा लोड कर लिया है:\n• **मिट्टी:** ${soilAnalysis.detectedSoilType} (नमी: ${sensorTelemetry.moisture}%, pH: ${sensorTelemetry.ph})\n• **फसल:** गेहूं (शरबती) - 22वां दिन (CRI अवस्था)\n• **मौसम:** कल सीहोर में 78% बारिश की संभावना है।\n\nआप मुझसे सिंचाई, खाद प्रबंधन, रोग नियंत्रण या मंडी भाव से जुड़ा कोई भी सवाल पूछ सकते हैं।`
          : `Hello Rajesh! I am your **GreenGrid AI Agricultural Advisor**.\n\nI have loaded your real-time farm telemetry:\n• **Soil Health:** ${soilAnalysis.detectedSoilType} (Moisture: ${sensorTelemetry.moisture}%, pH: ${sensorTelemetry.ph})\n• **Active Crop:** Wheat (Sharbati) - Day 22 (CRI Tillering Stage)\n• **Weather:** 78% Rain forecasted tomorrow in Sehore, MP.\n\nHow can I assist you with your crops, fertilization, disease mitigation, or mandi sales today?`,
      timestamp: 'Just now',
      contextSourcesUsed: ['MobileNetV2 Soil AI', 'IoT Sensor Probe', 'IMD Doppler Radar'],
    },
  ]);

  const [currentSpeakingId, setCurrentSpeakingId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputQuery.trim();
    if (!query || isGenerating) return;

    setInputQuery('');

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsGenerating(true);

    try {
      const replyText = await advisorApi.askAdvisor(query, {
        user: user || undefined,
        sensor: sensorTelemetry,
        weather,
        language: language as 'en' | 'hi',
      });

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        contextSourcesUsed: ['Live Farm Context', 'Agronomic Knowledge Base'],
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Advisor error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSpeechToggle = (msg: ChatMessage) => {
    if (isSpeaking && currentSpeakingId === msg.id) {
      stopSpeaking();
      setCurrentSpeakingId(null);
    } else {
      stopSpeaking();
      setCurrentSpeakingId(msg.id);
      speakText(msg.text, language === 'hi' ? 'hi-IN' : 'en-IN');
    }
  };

  const suggestedQuestions = [
    t('q1'),
    t('q2'),
    t('q3'),
    t('q4'),
  ];

  return (
    <div className="min-h-screen bg-gray-50/70 py-6 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
              <Bot className="w-3.5 h-3.5" />
              <span>RAG-Powered Agronomic Assistant</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              {t('advisor_title')}
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
              {t('advisor_subtitle')}
            </p>
          </div>

          {/* Active Context Indicators */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-3.5 py-2 rounded-2xl border border-emerald-200 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Context Active: 5 Acres Wheat • Black Soil • Sensors Online</span>
          </div>
        </div>

        {/* Chat Container Card */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm flex flex-col h-[600px] overflow-hidden">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${
                  msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-2xs ${
                    msg.sender === 'user'
                      ? 'bg-gray-800 text-white'
                      : 'bg-emerald-700 text-white'
                  }`}
                >
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-5 h-5" />}
                </div>

                {/* Message Bubble */}
                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-3xl px-5 py-4 text-xs sm:text-sm leading-relaxed space-y-2 ${
                    msg.sender === 'user'
                      ? 'bg-emerald-800 text-white rounded-tr-xs'
                      : 'bg-gray-50 text-gray-900 border border-gray-200/80 rounded-tl-xs'
                  }`}
                >
                  <div className="whitespace-pre-line font-medium">{msg.text}</div>

                  {/* Message Footer: Audio Read Button & Timestamp */}
                  <div
                    className={`flex items-center justify-between pt-2 text-[10px] border-t ${
                      msg.sender === 'user'
                        ? 'border-emerald-700/60 text-emerald-200'
                        : 'border-gray-200 text-gray-400'
                    }`}
                  >
                    <span>{msg.timestamp}</span>

                    {msg.sender === 'assistant' && (
                      <button
                        onClick={() => handleSpeechToggle(msg)}
                        className="flex items-center space-x-1 font-bold text-emerald-700 hover:text-emerald-900 transition"
                        title="Read out loud"
                      >
                        {isSpeaking && currentSpeakingId === msg.id ? (
                          <>
                            <VolumeX className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                            <span className="text-red-500">Stop Audio</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Listen (आवाज सुनें)</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isGenerating && (
              <div className="flex items-start space-x-3">
                <div className="w-9 h-9 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-3xl px-5 py-3.5 text-xs text-gray-500 flex items-center space-x-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />
                  <span>GreenGrid AI is evaluating agronomic records...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Quick Prompt Pills */}
          <div className="px-4 sm:px-6 py-2 bg-gray-50/80 border-t border-gray-100 flex items-center space-x-2 overflow-x-auto">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider shrink-0">
              Suggestions:
            </span>
            {suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                className="px-3 py-1 bg-white hover:bg-emerald-50 text-emerald-900 border border-gray-200 rounded-xl text-xs font-semibold shrink-0 transition"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 sm:p-4 bg-white border-t border-gray-200 flex items-center space-x-2"
          >
            <button
              type="button"
              onClick={openVoiceModal}
              title="Speak Question"
              className="p-3 text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-2xl border border-emerald-200 transition shrink-0"
            >
              <Mic className="w-5 h-5 animate-pulse" />
            </button>

            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder={t('advisor_input_placeholder')}
              className="flex-1 px-4 py-3 bg-gray-50 rounded-2xl border border-gray-200 text-xs sm:text-sm font-semibold focus:border-emerald-600 focus:bg-white"
            />

            <button
              type="submit"
              disabled={!inputQuery.trim() || isGenerating}
              className="p-3 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white rounded-2xl font-bold transition shrink-0 shadow-md"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
