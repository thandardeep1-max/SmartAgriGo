import React, { useState, useRef, useEffect } from 'react';
import {
  Sprout,
  LayoutDashboard,
  Layers,
  Cpu,
  Sparkles,
  Bug,
  Calendar,
  CloudSun,
  TrendingUp,
  Bot,
  User,
  Mic,
  Bell,
  Globe,
  Menu,
  X,
  LogOut,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useNotifications } from '../../context/NotificationContext';
import { useVoiceAssistant } from '../../context/VoiceAssistantContext';
import { NotificationDropdown } from './NotificationDropdown';
import { LanguageCode } from '../../types';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { unreadCount } = useNotifications();
  const { openVoiceModal } = useVoiceAssistant();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setIsNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsProfileOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    { label: t('nav_dashboard'), path: '/dashboard', icon: LayoutDashboard },
    { label: t('nav_soil_analysis'), path: '/soil', icon: Layers },
    { label: t('nav_crop_recommendation'), path: '/crop-recommendation', icon: Sparkles },
    { label: t('nav_disease_detection'), path: '/disease-detection', icon: Bug },
    { label: t('nav_iot_sensors'), path: '/sensors', icon: Cpu },
    { label: t('nav_crop_calendar'), path: '/calendar', icon: Calendar },
    { label: t('nav_weather'), path: '/weather', icon: CloudSun },
    { label: t('nav_market_profit'), path: '/market', icon: TrendingUp },
    { label: t('nav_ai_advisor'), path: '/advisor', icon: Bot },
  ];

  const languages: { code: LanguageCode; name: string; native: string }[] = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'hi', name: 'Hindi', native: 'हिंदी' },
    { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
    { code: 'mr', name: 'Marathi', native: 'मराठी' },
    { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-900/10 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Brand Logo */}
          <div
            onClick={() => onNavigate('/')}
            className="flex items-center space-x-2.5 cursor-pointer select-none group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 flex items-center justify-center text-white shadow-md shadow-emerald-700/20 group-hover:scale-105 transition">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-gray-900 flex items-center">
                Green<span className="text-emerald-700">Grid</span>
              </span>
              <span className="hidden sm:block text-[10px] font-semibold text-emerald-800 tracking-wider uppercase">
                Smart AgriTech Platform
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => onNavigate(item.path)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition ${
                    isActive
                      ? 'bg-emerald-800 text-white shadow-sm'
                      : 'text-gray-700 hover:text-emerald-800 hover:bg-emerald-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-700'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons (Language, Voice, Notification, Profile) */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Voice Assistant Mic Button */}
            <button
              onClick={openVoiceModal}
              title="Voice Assistant (English / Hindi)"
              className="p-2 sm:px-3 sm:py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl font-semibold text-xs flex items-center space-x-1.5 border border-emerald-200 transition shadow-2xs group"
            >
              <Mic className="w-4 h-4 text-emerald-700 group-hover:scale-110 transition animate-pulse" />
              <span className="hidden md:inline">Voice</span>
            </button>

            {/* Language Selector Dropdown */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="p-2 text-gray-700 hover:text-emerald-800 hover:bg-emerald-50 rounded-xl border border-gray-200 flex items-center space-x-1 transition text-xs font-semibold"
                title="Change Language"
              >
                <Globe className="w-4 h-4 text-emerald-700" />
                <span className="uppercase text-[11px] font-bold">{language}</span>
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </button>

              {isLangMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 z-50 animate-fade-in max-h-72 overflow-y-auto">
                  <div className="px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    Select Language / भाषा
                  </div>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs flex items-center justify-between hover:bg-emerald-50 transition ${
                        language === lang.code
                          ? 'bg-emerald-50 font-bold text-emerald-800'
                          : 'text-gray-700'
                      }`}
                    >
                      <span>{lang.name}</span>
                      <span className="text-[11px] text-gray-400">{lang.native}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notifications Center */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="relative p-2 text-gray-700 hover:text-emerald-800 hover:bg-emerald-50 rounded-xl border border-gray-200 transition"
                title="Farm Alerts"
              >
                <Bell className="w-4 h-4 text-emerald-700" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white shadow-xs">
                    {unreadCount}
                  </span>
                )}
              </button>

              <NotificationDropdown
                isOpen={isNotifOpen}
                onClose={() => setIsNotifOpen(false)}
                onNavigate={onNavigate}
              />
            </div>

            {/* User Profile Dropdown */}
            {user ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2 p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100/70 transition"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-700 text-white flex items-center justify-center text-xs font-bold shadow-xs">
                    {user.name.charAt(0)}
                  </div>
                  <span className="hidden md:inline text-xs font-bold text-gray-800 max-w-[100px] truncate">
                    {user.name}
                  </span>
                  <ChevronDown className="w-3 h-3 text-gray-500" />
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 z-50 animate-fade-in">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-xs font-bold text-gray-900">{user.name}</p>
                      <p className="text-[11px] text-gray-500">{user.location.district}, {user.location.state}</p>
                      <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">
                        {user.farmArea} {user.farmAreaUnit} • {user.primaryCrop}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        onNavigate('/profile');
                        setIsProfileOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs text-gray-700 hover:bg-emerald-50 flex items-center space-x-2 transition"
                    >
                      <User className="w-4 h-4 text-emerald-700" />
                      <span>{t('nav_profile')}</span>
                    </button>

                    <button
                      onClick={() => {
                        logout();
                        setIsProfileOpen(false);
                        onNavigate('/auth');
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs text-red-600 hover:bg-red-50 flex items-center space-x-2 transition"
                    >
                      <LogOut className="w-4 h-4 text-red-500" />
                      <span>{t('nav_logout')}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => onNavigate('/auth')}
                className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-xs transition"
              >
                {t('nav_login')}
              </button>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-xl"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-6 space-y-1 shadow-lg animate-fade-in">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => {
                  onNavigate(item.path);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center space-x-3 transition ${
                  isActive
                    ? 'bg-emerald-800 text-white'
                    : 'text-gray-700 hover:bg-emerald-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-700'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
