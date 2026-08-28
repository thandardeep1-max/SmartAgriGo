import React from 'react';
import { LayoutDashboard, Layers, Sparkles, Bug, CloudSun, Bot } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface BottomNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentPath, onNavigate }) => {
  const { t } = useLanguage();

  const items = [
    { label: t('nav_dashboard'), path: '/dashboard', icon: LayoutDashboard },
    { label: t('nav_soil_analysis'), path: '/soil', icon: Layers },
    { label: t('nav_crop_recommendation'), path: '/crop-recommendation', icon: Sparkles },
    { label: t('nav_disease_detection'), path: '/disease-detection', icon: Bug },
    { label: t('nav_weather'), path: '/weather', icon: CloudSun },
    { label: t('nav_ai_advisor'), path: '/advisor', icon: Bot },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-2xl py-1 px-2">
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = currentPath === item.path;
          return (
            <button
              key={item.path}
              onClick={() => onNavigate(item.path)}
              className={`flex flex-col items-center justify-center py-1 px-2 min-w-[52px] rounded-xl transition ${
                isActive
                  ? 'text-emerald-800 font-bold scale-105'
                  : 'text-gray-500 hover:text-emerald-700'
              }`}
            >
              <div
                className={`p-1 rounded-lg ${
                  isActive ? 'bg-emerald-100 text-emerald-900' : 'text-gray-500'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight truncate max-w-[58px]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
