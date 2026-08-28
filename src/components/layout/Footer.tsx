import React from 'react';
import { Sprout, Phone, ShieldCheck, Heart } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const Footer: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-20 lg:pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Col */}
          <div className="space-y-4">
            <div
              onClick={() => onNavigate('/')}
              className="flex items-center space-x-2.5 cursor-pointer select-none"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white">
                Green<span className="text-emerald-400">Grid</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              {t('brand_tagline')}
            </p>
            <div className="inline-flex items-center space-x-1.5 bg-emerald-950 text-emerald-400 text-xs px-3 py-1.5 rounded-lg border border-emerald-800/60 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Smart India Hackathon (SIH) 2026</span>
            </div>
          </div>

          {/* Core Modules */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Agricultural Modules
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('/soil')} className="hover:text-emerald-400 transition">
                  {t('nav_soil_analysis')} (MobileNetV2)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/crop-recommendation')} className="hover:text-emerald-400 transition">
                  {t('nav_crop_recommendation')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/disease-detection')} className="hover:text-emerald-400 transition">
                  {t('nav_disease_detection')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/sensors')} className="hover:text-emerald-400 transition">
                  {t('nav_iot_sensors')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/calendar')} className="hover:text-emerald-400 transition">
                  {t('nav_crop_calendar')}
                </button>
              </li>
            </ul>
          </div>

          {/* Intelligence & Finance */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Intelligence & Markets
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('/weather')} className="hover:text-emerald-400 transition">
                  Hyperlocal Weather & Radar
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/market')} className="hover:text-emerald-400 transition">
                  Live APMC Mandi Rates
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/market')} className="hover:text-emerald-400 transition">
                  Farm Profit & ROI Calculator
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/advisor')} className="hover:text-emerald-400 transition">
                  AI Krishi Advisor (Voice Enabled)
                </button>
              </li>
            </ul>
          </div>

          {/* Farmer Helplines */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Emergency Farmer Helplines
            </h4>
            <div className="space-y-2.5 text-xs text-gray-400">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Kisan Call Centre: <strong>1800-180-1551</strong> (Toll Free)</span>
              </div>
              <p className="text-[11px] text-gray-500">
                24x7 Government agricultural advisory in 22 regional languages.
              </p>
              <div className="pt-2 text-[11px] text-emerald-400/80">
                Weather data source: IMD & Global Agro Climatology
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-gray-800 text-center text-xs text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 GreenGrid AgriTech. All rights reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Built for Indian Agriculture with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>for SIH 2026</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
