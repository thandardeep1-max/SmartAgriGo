import React, { useState } from 'react';
import {
  Sparkles,
  Zap,
  Sprout,
  TrendingUp,
  Clock,
  Droplets,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Filter,
  RefreshCw,
  Award
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useFarmData } from '../context/FarmDataContext';
import { cropApi } from '../services/cropApi';
import { CropFilterParams, CropRecommendation, SoilType } from '../types';

interface CropRecommendationPageProps {
  onNavigate: (path: string) => void;
}

export const CropRecommendationPage: React.FC<CropRecommendationPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const {
    soilAnalysis,
    sensorTelemetry,
    weather,
    cropRecommendations,
    setCropRecommendations,
  } = useFarmData();

  const [isLoading, setIsLoading] = useState(false);
  const [params, setParams] = useState<CropFilterParams>({
    soilType: soilAnalysis.detectedSoilType,
    nitrogen: sensorTelemetry.nitrogen,
    phosphorus: sensorTelemetry.phosphorus,
    potassium: sensorTelemetry.potassium,
    ph: sensorTelemetry.ph,
    temperature: weather.temperature,
    humidity: weather.humidity,
    rainfall: 850,
    season: 'Rabi',
    location: 'Sehore, Madhya Pradesh',
  });

  const handleAutoFill = () => {
    setParams({
      soilType: soilAnalysis.detectedSoilType,
      nitrogen: sensorTelemetry.nitrogen,
      phosphorus: sensorTelemetry.phosphorus,
      potassium: sensorTelemetry.potassium,
      ph: sensorTelemetry.ph,
      temperature: weather.temperature,
      humidity: weather.humidity,
      rainfall: 850,
      season: 'Rabi',
      location: 'Sehore, Madhya Pradesh',
    });
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const results = await cropApi.getRecommendations(params);
      setCropRecommendations(results);
    } catch (err) {
      console.error('Error generating crop recommendations:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/70 py-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
              <Award className="w-3.5 h-3.5" />
              <span>Multi-Parameter Agronomic AI</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              {t('crop_rec_title')}
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-2xl">
              {t('crop_rec_subtitle')}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAutoFill}
            className="px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-2xl text-xs font-bold transition flex items-center space-x-2 border border-emerald-200 shadow-2xs"
          >
            <Zap className="w-4 h-4 text-emerald-600 fill-emerald-600" />
            <span>{t('auto_fill_data')}</span>
          </button>
        </div>

        {/* Filter / Input Form Card */}
        <form
          onSubmit={handleGenerate}
          className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200 shadow-xs space-y-6"
        >
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-900 text-base flex items-center space-x-2">
              <Filter className="w-4 h-4 text-emerald-700" />
              <span>Agronomic Model Input Parameters</span>
            </h3>
            <span className="text-xs text-gray-400">10 parameters active</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Soil Type */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Soil Type</label>
              <select
                value={params.soilType}
                onChange={(e) => setParams({ ...params, soilType: e.target.value as SoilType })}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600 bg-white"
              >
                <option value="Black Soil">Black Soil</option>
                <option value="Alluvial Soil">Alluvial Soil</option>
                <option value="Red Soil">Red Soil</option>
                <option value="Cinder Soil">Cinder Soil</option>
                <option value="Clayey Soil">Clayey Soil</option>
                <option value="Loamy Soil">Loamy Soil</option>
              </select>
            </div>

            {/* Season */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Crop Season</label>
              <select
                value={params.season}
                onChange={(e) => setParams({ ...params, season: e.target.value as any })}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600 bg-white"
              >
                <option value="Rabi">Rabi (Winter - Oct to Mar)</option>
                <option value="Kharif">Kharif (Monsoon - Jun to Oct)</option>
                <option value="Zaid">Zaid (Summer - Mar to Jun)</option>
                <option value="All Year">All Year / Perennial</option>
              </select>
            </div>

            {/* Nitrogen */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Nitrogen (N) mg/kg</label>
              <input
                type="number"
                value={params.nitrogen}
                onChange={(e) => setParams({ ...params, nitrogen: +e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
              />
            </div>

            {/* Phosphorus */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Phosphorus (P) mg/kg</label>
              <input
                type="number"
                value={params.phosphorus}
                onChange={(e) => setParams({ ...params, phosphorus: +e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
              />
            </div>

            {/* Potassium */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Potassium (K) mg/kg</label>
              <input
                type="number"
                value={params.potassium}
                onChange={(e) => setParams({ ...params, potassium: +e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
              />
            </div>

            {/* pH */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Soil pH</label>
              <input
                type="number"
                step="0.1"
                value={params.ph}
                onChange={(e) => setParams({ ...params, ph: +e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
              />
            </div>

            {/* Temperature */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Temperature (°C)</label>
              <input
                type="number"
                value={params.temperature}
                onChange={(e) => setParams({ ...params, temperature: +e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
              />
            </div>

            {/* Humidity */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Humidity (%)</label>
              <input
                type="number"
                value={params.humidity}
                onChange={(e) => setParams({ ...params, humidity: +e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
              />
            </div>

            {/* Rainfall */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Annual Rain (mm)</label>
              <input
                type="number"
                value={params.rainfall}
                onChange={(e) => setParams({ ...params, rainfall: +e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
              />
            </div>

            {/* Location */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Farm Location</label>
              <input
                type="text"
                value={params.location}
                onChange={(e) => setParams({ ...params, location: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto px-8 py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4 text-emerald-300" />
              )}
              <span>{t('btn_get_recommendations')}</span>
            </button>
          </div>
        </form>

        {/* Ranked Recommended Crops Cards */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900 text-lg">
              Ranked Recommended Crops for Your Land
            </h3>
            <span className="text-xs text-gray-500">
              Sorted by Suitability & Profit Potential
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cropRecommendations.map((crop, idx) => (
              <div
                key={crop.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200/90 shadow-xs hover:shadow-lg transition space-y-5 relative overflow-hidden"
              >
                {/* Rank Badge */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{crop.iconEmoji}</span>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-black text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          #{idx + 1} Best Choice
                        </span>
                      </div>
                      <h4 className="text-xl font-black text-gray-900 mt-1">
                        {crop.cropName}
                      </h4>
                      {crop.scientificName && (
                        <span className="text-xs text-gray-400 italic">
                          {crop.scientificName}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase text-gray-400 block">
                      {t('suitability_score')}
                    </span>
                    <span className="text-2xl font-black text-emerald-800">
                      {crop.suitabilityScore}%
                    </span>
                  </div>
                </div>

                {/* Key Agricultural Metrics Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3.5 bg-gray-50 rounded-2xl border border-gray-200/80 text-xs">
                  <div>
                    <span className="text-[10px] text-gray-400 font-semibold block">{t('growing_period')}</span>
                    <span className="font-bold text-gray-800">{crop.growingPeriodDays}</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-gray-400 font-semibold block">{t('water_need')}</span>
                    <span className="font-bold text-gray-800">{crop.waterRequirement}</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-gray-400 font-semibold block">{t('expected_yield')}</span>
                    <span className="font-bold text-gray-800">{crop.expectedYield}</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-gray-400 font-semibold block">{t('est_profit_acre')}</span>
                    <span className="font-black text-emerald-700">₹{crop.estimatedProfitPerAcre.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Farmer Explanation */}
                <div className="text-xs text-gray-700 bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-100/80 leading-relaxed">
                  <span className="font-bold text-emerald-900 block mb-1">
                    {t('why_recommended')}:
                  </span>
                  {crop.explanation}
                </div>

                {/* Sowing Window & Action */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="text-gray-500">Sowing Window: </span>
                    <span className="font-bold text-gray-900">{crop.recommendedSowingPeriod}</span>
                  </div>

                  <button
                    onClick={() => onNavigate('/calendar')}
                    className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold text-xs transition flex items-center space-x-1.5 shadow-2xs"
                  >
                    <span>Adopt for Crop Calendar</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
