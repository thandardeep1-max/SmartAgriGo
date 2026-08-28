import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

interface VoiceAssistantContextType {
  isListening: boolean;
  transcript: string;
  isModalOpen: boolean;
  openVoiceModal: () => void;
  closeVoiceModal: () => void;
  startListening: () => void;
  stopListening: () => void;
  speakText: (text: string, lang?: string) => void;
  stopSpeaking: () => void;
  isSpeaking: boolean;
  executedCommand: string | null;
}

const VoiceAssistantContext = createContext<VoiceAssistantContextType | undefined>(undefined);

// Web Speech API interface definitions
interface IWindow extends Window {
  webkitSpeechRecognition?: any;
  SpeechRecognition?: any;
}

export const VoiceAssistantProvider: React.FC<{
  children: React.ReactNode;
  onNavigate?: (path: string) => void;
}> = ({ children, onNavigate }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [executedCommand, setExecutedCommand] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const win = window as unknown as IWindow;
    const SpeechRecognitionAPI = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (SpeechRecognitionAPI) {
      try {
        const recognition = new SpeechRecognitionAPI();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-IN'; // Supports Indian English and Hindi commands

        recognition.onstart = () => {
          setIsListening(true);
        };

        recognition.onresult = (event: any) => {
          const current = event.resultIndex;
          const text = event.results[current][0].transcript;
          setTranscript(text);

          if (event.results[current].isFinal) {
            handleVoiceCommand(text);
          }
        };

        recognition.onerror = (event: any) => {
          console.warn('Speech recognition error:', event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      } catch (err) {
        console.warn('Speech recognition not initialized:', err);
      }
    }
  }, [onNavigate]);

  const handleVoiceCommand = (commandText: string) => {
    const text = commandText.toLowerCase();

    let targetPath = '';
    let commandLabel = '';

    if (text.includes('weather') || text.includes('rain') || text.includes('मौसम') || text.includes('बारिश')) {
      targetPath = '/weather';
      commandLabel = "Navigating to Weather Intelligence";
    } else if (text.includes('soil') || text.includes('मिट्टी') || text.includes('analyze')) {
      targetPath = '/soil';
      commandLabel = "Opening AI Soil Analysis";
    } else if (text.includes('recommend') || text.includes('crop') || text.includes('फसल')) {
      targetPath = '/crop-recommendation';
      commandLabel = "Opening Crop Recommendations";
    } else if (text.includes('disease') || text.includes('leaf') || text.includes('रोग') || text.includes('बीमारी')) {
      targetPath = '/disease-detection';
      commandLabel = "Opening Plant Disease Scanner";
    } else if (text.includes('profit') || text.includes('market') || text.includes('mandi') || text.includes('भाव') || text.includes('मुनाफा')) {
      targetPath = '/market';
      commandLabel = "Opening Market & Profit Calculator";
    } else if (text.includes('calendar') || text.includes('stage') || text.includes('कैलेंडर')) {
      targetPath = '/calendar';
      commandLabel = "Opening Crop Lifecycle Calendar";
    } else if (text.includes('sensor') || text.includes('iot') || text.includes('सेंसर')) {
      targetPath = '/sensors';
      commandLabel = "Opening IoT Sensors Page";
    } else if (text.includes('advisor') || text.includes('chat') || text.includes('सलाहकार')) {
      targetPath = '/advisor';
      commandLabel = "Opening AI Agricultural Advisor";
    } else if (text.includes('dashboard') || text.includes('home') || text.includes('डैशबोर्ड')) {
      targetPath = '/dashboard';
      commandLabel = "Returning to Farmer Dashboard";
    }

    if (targetPath) {
      setExecutedCommand(commandLabel);
      speakText(commandLabel);
      if (onNavigate) {
        setTimeout(() => {
          onNavigate(targetPath);
          closeVoiceModal();
        }, 1200);
      }
    }
  };

  const startListening = () => {
    setTranscript('');
    setExecutedCommand(null);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch {
        // already started
      }
    } else {
      setIsListening(true);
      // Demo simulated recognition fallback if browser Speech API is restricted
      setTimeout(() => {
        setTranscript("Check today's weather");
        handleVoiceCommand("Check today's weather");
      }, 1500);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
    setIsListening(false);
  };

  const openVoiceModal = () => {
    setIsModalOpen(true);
    startListening();
  };

  const closeVoiceModal = () => {
    stopListening();
    stopSpeaking();
    setIsModalOpen(false);
  };

  const speakText = (text: string, lang = 'en-IN') => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text.replace(/[#*`_]/g, ''));
      utterance.lang = lang;
      utterance.rate = 0.95;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  return (
    <VoiceAssistantContext.Provider
      value={{
        isListening,
        transcript,
        isModalOpen,
        openVoiceModal,
        closeVoiceModal,
        startListening,
        stopListening,
        speakText,
        stopSpeaking,
        isSpeaking,
        executedCommand,
      }}
    >
      {children}
    </VoiceAssistantContext.Provider>
  );
};

export const useVoiceAssistant = (): VoiceAssistantContextType => {
  const context = useContext(VoiceAssistantContext);
  if (!context) {
    throw new Error('useVoiceAssistant must be used within a VoiceAssistantProvider');
  }
  return context;
};
