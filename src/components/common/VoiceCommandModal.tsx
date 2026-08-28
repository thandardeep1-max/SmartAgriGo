import React from 'react';
import { Mic, MicOff, X, Sparkles, Navigation } from 'lucide-react';
import { useVoiceAssistant } from '../../context/VoiceAssistantContext';
import { useLanguage } from '../../context/LanguageContext';

export const VoiceCommandModal: React.FC = () => {
  const {
    isModalOpen,
    closeVoiceModal,
    isListening,
    transcript,
    startListening,
    stopListening,
    executedCommand,
  } = useVoiceAssistant();
  const { t } = useLanguage();

  if (!isModalOpen) return null;

  const exampleCommands = [
    "Check today's weather",
    "Analyze my soil",
    "Recommend a crop",
    "Open disease detection",
    "How much profit can I make?",
    "Show IoT sensors",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-emerald-100 text-center">
        <button
          onClick={closeVoiceModal}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>{t('voice_assistant_title')}</span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {isListening ? t('voice_listening') : 'Tap mic to speak'}
        </h3>
        <p className="text-sm text-gray-500 mb-6">
          {t('voice_hint')}
        </p>

        {/* Pulsing Mic Visualization */}
        <div className="relative flex items-center justify-center my-6">
          {isListening && (
            <>
              <div className="absolute w-32 h-32 rounded-full bg-emerald-400/20 animate-ping" />
              <div className="absolute w-24 h-24 rounded-full bg-emerald-500/30 animate-pulse" />
            </>
          )}

          <button
            onClick={isListening ? stopListening : startListening}
            className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl transition transform active:scale-95 ${
              isListening
                ? 'bg-red-500 shadow-red-500/40 hover:bg-red-600'
                : 'bg-emerald-600 shadow-emerald-600/40 hover:bg-emerald-700'
            }`}
          >
            {isListening ? (
              <Mic className="w-8 h-8 animate-bounce" />
            ) : (
              <MicOff className="w-8 h-8" />
            )}
          </button>
        </div>

        {/* Live Recognized Transcript */}
        <div className="min-h-[50px] bg-gray-50 rounded-2xl p-4 mb-6 border border-gray-200/80 flex items-center justify-center">
          {executedCommand ? (
            <div className="flex items-center space-x-2 text-emerald-700 font-semibold text-sm">
              <Navigation className="w-4 h-4 animate-spin" />
              <span>{executedCommand}</span>
            </div>
          ) : transcript ? (
            <p className="text-gray-800 font-medium text-base italic">"{transcript}"</p>
          ) : (
            <p className="text-gray-400 text-sm">Speak clearly into your microphone...</p>
          )}
        </div>

        {/* Suggested Quick Commands */}
        <div className="text-left">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Try saying:
          </p>
          <div className="flex flex-wrap gap-2">
            {exampleCommands.map((cmd, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  startListening();
                  // Simulate trigger
                }}
                className="text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-medium px-3 py-1.5 rounded-lg border border-emerald-200 transition"
              >
                "{cmd}"
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
