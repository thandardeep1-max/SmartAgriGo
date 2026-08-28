import React from 'react';
import {
  CloudSun,
  Droplets,
  Wind,
  Sun,
  Compass,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  CloudRain,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  Sunset,
  Sunrise,
  Activity
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { useLanguage } from '../context/LanguageContext';
import { useFarmData } from '../context/FarmDataContext';

interface WeatherPageProps {
  onNavigate: (path: string) => void;
}

export const WeatherPage: React.FC<WeatherPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { weather, hourlyForecast, dailyForecast, agriAdvisories } = useFarmData();

  return (
    <div className="min-h-screen bg-gray-50/70 py-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-sky-100 text-sky-900 text-xs font-bold px-3 py-1 rounded-full mb-2">
              <CloudSun className="w-3.5 h-3.5 text-sky-600" />
              <span>Hyperlocal Climatology • Sehore District, MP</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              {t('weather_title')}
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-2xl">
              {t('weather_subtitle')}
            </p>
          </div>

          <div className="flex items-center space-x-2 text-xs font-bold text-gray-500 bg-white px-4 py-2 rounded-2xl border border-gray-200 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>IMD Doppler Radar Connected</span>
          </div>
        </div>

        {/* Current Weather Hero Banner */}
        <div className="bg-gradient-to-br from-sky-700 via-blue-800 to-indigo-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Temp & Primary Condition */}
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-200">
                Current Farm Micro-Climate
              </span>
              <div className="flex items-baseline space-x-4">
                <span className="text-6xl sm:text-7xl font-black tracking-tight">
                  {weather.temperature}°C
                </span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold">{weather.condition}</h3>
                  <span className="text-xs text-sky-200">
                    Feels like {weather.feelsLike}°C
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="bg-white/10 backdrop-blur-xs px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5">
                  <Droplets className="w-4 h-4 text-sky-300" />
                  <span>Humidity: {weather.humidity}%</span>
                </div>

                <div className="bg-white/10 backdrop-blur-xs px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5">
                  <Wind className="w-4 h-4 text-sky-300" />
                  <span>Wind: {weather.windSpeed} km/h ({weather.windDirection})</span>
                </div>

                <div className="bg-white/10 backdrop-blur-xs px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5">
                  <CloudRain className="w-4 h-4 text-sky-300" />
                  <span>Rain Today: {weather.rainProbability}%</span>
                </div>
              </div>
            </div>

            {/* Right: Sun & Air Quality Metrics */}
            <div className="lg:col-span-5 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 space-y-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-sky-200 font-medium">UV Index</span>
                <span className="font-bold text-white">{weather.uvIndex} (Moderate)</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sky-200 font-medium">Air Quality (AQI)</span>
                <span className="font-bold text-emerald-300">{weather.airQualityIndex} (Good)</span>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-2">
                <div className="flex items-center space-x-1.5">
                  <Sunrise className="w-4 h-4 text-amber-300" />
                  <span>Sunrise: {weather.sunrise}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Sunset className="w-4 h-4 text-orange-300" />
                  <span>Sunset: {weather.sunset}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Agricultural Advisories Grid (Irrigation, Spraying, Fertilization) */}
        <div className="space-y-4">
          <h3 className="font-bold text-gray-900 text-lg flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-emerald-700" />
            <span>{t('agri_advisories_title')}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {agriAdvisories.map((adv) => (
              <div
                key={adv.id}
                className={`p-6 rounded-3xl border shadow-xs space-y-3 flex flex-col justify-between ${
                  adv.severity === 'alert'
                    ? 'bg-amber-50/70 border-amber-200'
                    : 'bg-white border-gray-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        adv.severity === 'alert'
                          ? 'bg-amber-200 text-amber-900'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {adv.category} Advisory
                    </span>
                    <span className="text-xs text-gray-400">High Priority</span>
                  </div>

                  <h4 className="text-base font-bold text-gray-900 mb-1">{adv.title}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{adv.advice}</p>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <button
                    onClick={() => onNavigate('/calendar')}
                    className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold text-xs transition flex items-center justify-center space-x-1.5 shadow-2xs"
                  >
                    <span>{adv.actionPrompt}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hourly Forecast Chart */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900 text-base flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-emerald-700" />
              <span>{t('hourly_forecast')}</span>
            </h3>
            <span className="text-xs text-gray-400">Temperature & Rain Probability</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyForecast} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f2d1e',
                    color: '#fff',
                    borderRadius: '12px',
                    border: 'none',
                    fontSize: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  name="Temperature (°C)"
                  stroke="#2d6a4f"
                  strokeWidth={3}
                  dot={{ fill: '#2d6a4f', r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="rainProbability"
                  name="Rain Chance (%)"
                  stroke="#0284c7"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={{ fill: '#0284c7', r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 7-Day Extended Agricultural Forecast */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs space-y-4">
          <h3 className="font-bold text-gray-900 text-base">{t('seven_day_forecast')}</h3>

          <div className="divide-y divide-gray-100">
            {dailyForecast.map((day, idx) => (
              <div
                key={idx}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 hover:bg-gray-50/80 px-2 rounded-xl transition"
              >
                <div className="w-36">
                  <span className="font-bold text-xs text-gray-900 block">{day.day}</span>
                  <span className="text-[10px] text-gray-400">{day.date}</span>
                </div>

                <div className="flex-1 text-xs text-gray-700 font-medium">
                  {day.condition}
                </div>

                <div className="flex items-center space-x-6 text-xs">
                  <div className="flex items-center space-x-1.5 text-blue-600 font-semibold">
                    <CloudRain className="w-4 h-4" />
                    <span>{day.rainProbability}%</span>
                  </div>

                  <div className="font-bold text-gray-900">
                    <span className="text-gray-900">{day.tempMax}°</span>
                    <span className="text-gray-400 ml-2">{day.tempMin}°</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
