import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { FarmDataProvider } from './context/FarmDataContext';
import { NotificationProvider } from './context/NotificationContext';
import { VoiceAssistantProvider } from './context/VoiceAssistantContext';

import { DemoBanner } from './components/layout/DemoBanner';
import { Navbar } from './components/layout/Navbar';
import { BottomNav } from './components/layout/BottomNav';
import { Footer } from './components/layout/Footer';
import { VoiceCommandModal } from './components/common/VoiceCommandModal';

import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { SoilAnalysisPage } from './pages/SoilAnalysisPage';
import { IotSensorsPage } from './pages/IotSensorsPage';
import { CropRecommendationPage } from './pages/CropRecommendationPage';
import { DiseaseDetectionPage } from './pages/DiseaseDetectionPage';
import { WeatherPage } from './pages/WeatherPage';
import { CropCalendarPage } from './pages/CropCalendarPage';
import { MarketProfitPage } from './pages/MarketProfitPage';
import { AiAdvisorPage } from './pages/AiAdvisorPage';
import { FarmerProfilePage } from './pages/FarmerProfilePage';
import { AuthPage } from './pages/AuthPage';

export function AppContent() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.hash.replace('#', '') || '/';
  });

  useEffect(() => {
    const handleHashChange = () => {
      const path = window.location.hash.replace('#', '') || '/';
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path: string) => {
    window.location.hash = path;
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <LandingPage onNavigate={navigate} />;
      case '/dashboard':
        return <DashboardPage onNavigate={navigate} />;
      case '/soil':
        return <SoilAnalysisPage onNavigate={navigate} />;
      case '/sensors':
        return <IotSensorsPage onNavigate={navigate} />;
      case '/crop-recommendation':
        return <CropRecommendationPage onNavigate={navigate} />;
      case '/disease-detection':
        return <DiseaseDetectionPage onNavigate={navigate} />;
      case '/weather':
        return <WeatherPage onNavigate={navigate} />;
      case '/calendar':
        return <CropCalendarPage onNavigate={navigate} />;
      case '/market':
        return <MarketProfitPage onNavigate={navigate} />;
      case '/advisor':
        return <AiAdvisorPage onNavigate={navigate} />;
      case '/profile':
        return <FarmerProfilePage onNavigate={navigate} />;
      case '/auth':
        return <AuthPage onNavigate={navigate} />;
      default:
        return <DashboardPage onNavigate={navigate} />;
    }
  };

  return (
    <VoiceAssistantProvider onNavigate={navigate}>
      <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 selection:bg-emerald-200 selection:text-emerald-900 font-sans">
        <DemoBanner />
        <Navbar currentPath={currentPath} onNavigate={navigate} />

        <main className="flex-1">
          {renderPage()}
        </main>

        <Footer onNavigate={navigate} />
        <BottomNav currentPath={currentPath} onNavigate={navigate} />
        <VoiceCommandModal />
      </div>
    </VoiceAssistantProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <NotificationProvider>
          <FarmDataProvider>
            <AppContent />
          </FarmDataProvider>
        </NotificationProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}
