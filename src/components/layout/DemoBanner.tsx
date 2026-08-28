import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export const DemoBanner: React.FC = () => {
  const { isDemoMode, toggleDemoMode } = useAuth();
  const { t } = useLanguage();

  if (!isDemoMode) return null;

  return (
    <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-emerald-950 text-white text-xs py-2 px-4 border-b border-emerald-700/50 shadow-inner">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-bold tracking-wide uppercase text-emerald-300">
            {t('demo_mode_badge')}
          </span>
          <span className="hidden sm:inline text-gray-300">|</span>
          <span className="text-gray-200">{t('demo_mode_desc')}</span>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1 text-emerald-300 text-[11px]">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>SIH 2026 Ready</span>
          </div>

          <button
            onClick={() => toggleDemoMode()}
            className="text-[11px] bg-emerald-800/80 hover:bg-emerald-700 text-white font-medium px-2.5 py-0.5 rounded border border-emerald-600/60 transition flex items-center space-x-1"
          >
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>{isDemoMode ? t('switch_to_real_api') : t('switch_to_demo')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
