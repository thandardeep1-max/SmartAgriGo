import React, { useState } from 'react';
import {
  User,
  MapPin,
  Layers,
  Sprout,
  Globe,
  CheckCircle2,
  Save,
  RotateCcw,
  Cpu,
  ShieldCheck,
  Phone
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useFarmData } from '../context/FarmDataContext';
import { mockFarmerUser } from '../data/mockData';
import { SoilType, LanguageCode } from '../types';

interface FarmerProfilePageProps {
  onNavigate: (path: string) => void;
}

export const FarmerProfilePage: React.FC<FarmerProfilePageProps> = () => {
  const { user, updateProfile, toggleDemoMode } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { updateSoilType } = useFarmData();

  const [formData, setFormData] = useState({
    name: user?.name || 'Rajesh Patel',
    phone: user?.phone || '+91 98260 12345',
    village: user?.location.village || 'Ashta',
    district: user?.location.district || 'Sehore',
    state: user?.location.state || 'Madhya Pradesh',
    farmArea: user?.farmArea || 5,
    primaryCrop: user?.primaryCrop || 'Wheat (Sharbati)',
    soilType: (user?.soilType as SoilType) || 'Black Soil',
    preferredLanguage: (user?.preferredLanguage as LanguageCode) || language,
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: formData.name,
      phone: formData.phone,
      location: {
        village: formData.village,
        district: formData.district,
        state: formData.state,
      },
      farmArea: formData.farmArea,
      primaryCrop: formData.primaryCrop,
      soilType: formData.soilType,
      preferredLanguage: formData.preferredLanguage,
    });

    setLanguage(formData.preferredLanguage);
    updateSoilType(formData.soilType);

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleResetDemo = () => {
    toggleDemoMode(true);
    setFormData({
      name: mockFarmerUser.name,
      phone: mockFarmerUser.phone || '',
      village: mockFarmerUser.location.village || '',
      district: mockFarmerUser.location.district,
      state: mockFarmerUser.location.state,
      farmArea: mockFarmerUser.farmArea,
      primaryCrop: mockFarmerUser.primaryCrop,
      soilType: mockFarmerUser.soilType,
      preferredLanguage: mockFarmerUser.preferredLanguage,
    });
    setLanguage('en');
    updateSoilType('Black Soil');
  };

  return (
    <div className="min-h-screen bg-gray-50/70 py-8 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Indian Farmer ID: IND-MP-8829</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              {t('profile_title')}
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              {t('profile_subtitle')}
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetDemo}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 border border-gray-300 shadow-2xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Demo Farmer (Rajesh Patel)</span>
          </button>
        </div>

        {isSaved && (
          <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl text-xs text-emerald-800 font-bold flex items-center space-x-2 animate-fade-in shadow-2xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Farmer profile & farm parameters updated successfully!</span>
          </div>
        )}

        {/* Profile Card & Edit Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Full Name */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">
                {t('profile_name')}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-9.5 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                  required
                />
              </div>
            </div>

            {/* Mobile Number */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">
                {t('profile_phone')}
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-9.5 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                  required
                />
              </div>
            </div>

            {/* Village / Tehsil */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">
                Village / Tehsil
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={formData.village}
                  onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                  className="w-full pl-9.5 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                  required
                />
              </div>
            </div>

            {/* District */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">
                {t('profile_location')}
              </label>
              <input
                type="text"
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                required
              />
            </div>

            {/* State */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">
                {t('profile_state')}
              </label>
              <input
                type="text"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                required
              />
            </div>

            {/* Farm Area */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">
                Farm Area (in Acres)
              </label>
              <input
                type="number"
                value={formData.farmArea}
                onChange={(e) => setFormData({ ...formData, farmArea: +e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                required
              />
            </div>

            {/* Primary Soil Type */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">
                {t('profile_soil')}
              </label>
              <select
                value={formData.soilType}
                onChange={(e) => setFormData({ ...formData, soilType: e.target.value as SoilType })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600 bg-white"
              >
                <option value="Black Soil">Black Soil (Regur)</option>
                <option value="Alluvial Soil">Alluvial Soil</option>
                <option value="Red Soil">Red Soil</option>
                <option value="Cinder Soil">Cinder Soil</option>
                <option value="Clayey Soil">Clayey Soil</option>
                <option value="Loamy Soil">Loamy Soil</option>
              </select>
            </div>

            {/* Primary Crop */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">
                {t('profile_crop')}
              </label>
              <input
                type="text"
                value={formData.primaryCrop}
                onChange={(e) => setFormData({ ...formData, primaryCrop: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
                required
              />
            </div>

            {/* Preferred Language */}
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-gray-700 block mb-1">
                {t('profile_language')}
              </label>
              <select
                value={formData.preferredLanguage}
                onChange={(e) => setFormData({ ...formData, preferredLanguage: e.target.value as LanguageCode })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600 bg-white"
              >
                <option value="en">English (India)</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="gu">ગુજરાતી (Gujarati)</option>
                <option value="mr">मराठी (Marathi)</option>
                <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
                <option value="bn">বাংলা (Bengali)</option>
                <option value="ta">தமிழ் (Tamil)</option>
                <option value="te">తెలుగు (Telugu)</option>
                <option value="kn">ಕನ್ನಡ (Kannada)</option>
                <option value="ml">മലയാളം (Malayalam)</option>
              </select>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>{t('btn_save_changes')}</span>
            </button>
          </div>
        </form>

        {/* Paired IoT Probes Hardware Info */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm font-bold text-gray-900">
              <Cpu className="w-5 h-5 text-emerald-700" />
              <span>Paired Physical IoT Telemetry Probes</span>
            </div>
            <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              1 Active Node
            </span>
          </div>

          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 text-xs space-y-2">
            <div className="flex justify-between font-bold text-gray-800">
              <span>Probe Node ID: GG-NODE-0826-SEHORE</span>
              <span className="text-emerald-700">Online & Syncing</span>
            </div>
            <p className="text-gray-500 text-[11px]">
              Location: Quad 2 (East Acre) • Sensor Depth: 15cm • Frequency: 865 MHz (India ISM Band)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
