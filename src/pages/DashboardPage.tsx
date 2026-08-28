import React from 'react';
import {
  Layers,
  CloudSun,
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Cpu,
  ArrowRight,
  Sparkles,
  Droplets,
  Thermometer,
  Wind,
  Clock,
  ChevronRight,
  Bot
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useFarmData } from '../context/FarmDataContext';
import { useVoiceAssistant } from '../context/VoiceAssistantContext';

interface DashboardPageProps {
  onNavigate: (path: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const {
    soilAnalysis,
    sensorTelemetry,
    isSensorConnected,
    weather,
    agriAdvisories,
    cropLifecycle,
    toggleTaskCompletion,
    profitBreakdown,
  } = useFarmData();
  const { openVoiceModal } = useVoiceAssistant();

  const farmerName = user ? user.name : 'Rajesh Patel';

  // Find active stage in crop calendar (CRI Tillering)
  const activeStage = cropLifecycle.find((s) => s.status === 'In Progress') || cropLifecycle[3];

  return (
    <div className="min-h-screen bg-gray-50/70 pb-20 pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Top Header / Greeting Banner */}
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
          {/* Subtle Background Pattern */}
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-emerald-500/20 to-transparent pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center space-x-2 bg-emerald-700/60 text-emerald-200 text-xs font-semibold px-3 py-1 rounded-full mb-2 border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Farm ID: GG-MP-466116 • Sehore, Madhya Pradesh</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
                {t('greeting_morning', { name: farmerName })}
              </h1>
              <p className="text-xs sm:text-sm text-emerald-100/90 mt-1 max-w-xl">
                {t('dashboard_subtitle')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={openVoiceModal}
                className="px-4 py-2.5 bg-emerald-700/80 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition flex items-center space-x-1.5 border border-emerald-500/40 shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-emerald-300" />
                <span>Voice Command</span>
              </button>

              <button
                onClick={() => onNavigate('/advisor')}
                className="px-4 py-2.5 bg-white text-emerald-950 hover:bg-emerald-50 rounded-xl text-xs font-black transition flex items-center space-x-1.5 shadow-md"
              >
                <Bot className="w-4 h-4 text-emerald-700" />
                <span>Ask AI Advisor</span>
              </button>
            </div>
          </div>
        </div>

        {/* 5-Second Comprehension Top Metric Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {/* Metric 1: Farm Area */}
          <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-2xs">
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
              {t('metric_farm_area')}
            </span>
            <div className="text-xl font-black text-gray-900 mt-1">
              {user ? user.farmArea : 5} <span className="text-xs font-bold text-gray-500">Acres</span>
            </div>
            <span className="text-[11px] text-emerald-700 font-medium mt-1 block">
              100% Cultivated
            </span>
          </div>

          {/* Metric 2: Primary Crop */}
          <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-2xs">
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
              {t('metric_current_crop')}
            </span>
            <div className="text-xl font-black text-emerald-800 mt-1 truncate">
              Wheat
            </div>
            <span className="text-[11px] text-gray-500 font-medium mt-1 block">
              Sharbati (Day 22)
            </span>
          </div>

          {/* Metric 3: Soil Health */}
          <div
            onClick={() => onNavigate('/soil')}
            className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-2xs cursor-pointer hover:border-emerald-500 transition"
          >
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
              {t('metric_soil_status')}
            </span>
            <div className="text-xl font-black text-gray-900 mt-1 truncate">
              Black Soil
            </div>
            <span className="text-[11px] text-emerald-600 font-bold mt-1 flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{t('status_healthy')}</span>
            </span>
          </div>

          {/* Metric 4: Live Weather */}
          <div
            onClick={() => onNavigate('/weather')}
            className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-2xs cursor-pointer hover:border-emerald-500 transition"
          >
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
              Weather
            </span>
            <div className="text-xl font-black text-gray-900 mt-1">
              {weather.temperature}°C
            </div>
            <span className="text-[11px] text-blue-600 font-semibold mt-1 block">
              Rain Expected Tomorrow
            </span>
          </div>

          {/* Metric 5: Crop Health */}
          <div
            onClick={() => onNavigate('/disease-detection')}
            className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-2xs cursor-pointer hover:border-emerald-500 transition"
          >
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
              {t('metric_crop_health')}
            </span>
            <div className="text-xl font-black text-emerald-800 mt-1">
              Healthy
            </div>
            <span className="text-[11px] text-emerald-600 font-medium mt-1 block">
              Scan: 0 Disease detected
            </span>
          </div>

          {/* Metric 6: Net Farm Profit */}
          <div
            onClick={() => onNavigate('/market')}
            className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-2xs cursor-pointer hover:border-emerald-500 transition"
          >
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
              {t('metric_est_profit')}
            </span>
            <div className="text-xl font-black text-emerald-700 mt-1">
              ₹{profitBreakdown.netProfit.toLocaleString('en-IN')}
            </div>
            <span className="text-[11px] text-gray-500 font-medium mt-1 block">
              ₹{Math.round(profitBreakdown.profitPerAcre).toLocaleString('en-IN')}/acre
            </span>
          </div>
        </div>

        {/* High-Priority Weather Alert Banner */}
        <div className="bg-amber-50 border border-amber-300/80 rounded-2xl p-4 sm:p-5 flex items-start space-x-3.5 shadow-xs">
          <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-amber-950">
                Weather Advisory: Heavy Rain Expected Tomorrow (78% Probability)
              </h3>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full">
                Action Required
              </span>
            </div>
            <p className="text-xs text-amber-800 mt-1 leading-relaxed">
              Postpone scheduled wheat tube-well irrigation for the next 48 hours to save electricity and prevent root waterlogging.
            </p>
          </div>
          <button
            onClick={() => onNavigate('/weather')}
            className="hidden sm:inline-flex px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition shrink-0"
          >
            View Forecast
          </button>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Col 1 & 2: Soil Health, Recommendations & Lifecycle */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            {/* Soil Health Intelligent Card */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-100">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">
                      {soilAnalysis.detectedSoilType}
                    </h3>
                    <span className="text-xs text-gray-500">
                      MobileNetV2 Analysis • {soilAnalysis.confidence}% AI Confidence
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('/soil')}
                  className="text-xs font-bold text-emerald-800 hover:text-emerald-900 flex items-center space-x-1"
                >
                  <span>Full Analysis</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Soil Properties Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-emerald-50/50 rounded-2xl p-3.5 border border-emerald-100">
                  <span className="text-[11px] font-semibold text-gray-500 block">Soil Moisture</span>
                  <span className="text-lg font-black text-emerald-800">
                    {sensorTelemetry.moisture}%
                  </span>
                  <span className="text-[10px] text-emerald-600 font-medium block mt-0.5">
                    Optimal Range (35-45%)
                  </span>
                </div>

                <div className="bg-emerald-50/50 rounded-2xl p-3.5 border border-emerald-100">
                  <span className="text-[11px] font-semibold text-gray-500 block">pH Level</span>
                  <span className="text-lg font-black text-emerald-800">
                    {sensorTelemetry.ph}
                  </span>
                  <span className="text-[10px] text-emerald-600 font-medium block mt-0.5">
                    Neutral & Fertile
                  </span>
                </div>

                <div className="bg-emerald-50/50 rounded-2xl p-3.5 border border-emerald-100">
                  <span className="text-[11px] font-semibold text-gray-500 block">Nitrogen (N)</span>
                  <span className="text-lg font-black text-emerald-800">
                    {sensorTelemetry.nitrogen} <span className="text-xs font-bold text-gray-500">mg/kg</span>
                  </span>
                  <span className="text-[10px] text-emerald-600 font-medium block mt-0.5">
                    Adequate
                  </span>
                </div>

                <div className="bg-emerald-50/50 rounded-2xl p-3.5 border border-emerald-100">
                  <span className="text-[11px] font-semibold text-gray-500 block">Potassium (K)</span>
                  <span className="text-lg font-black text-emerald-800">
                    {sensorTelemetry.potassium} <span className="text-xs font-bold text-gray-500">mg/kg</span>
                  </span>
                  <span className="text-[10px] text-emerald-600 font-medium block mt-0.5">
                    Rich Reservoir
                  </span>
                </div>
              </div>

              {/* Actionable Soil Advice */}
              <div className="mt-4 p-3.5 bg-gray-50 rounded-2xl border border-gray-200/80 text-xs text-gray-700 leading-relaxed">
                <span className="font-bold text-emerald-900 block mb-1">
                  🌱 Soil Management Advisory:
                </span>
                {soilAnalysis.recommendations[0]}
              </div>
            </div>

            {/* Today's Recommendations */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 text-base flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-emerald-700" />
                  <span>{t('section_today_recommendations')}</span>
                </h3>
                <span className="text-xs text-gray-400 font-medium">3 Actionables</span>
              </div>

              <div className="space-y-3">
                {agriAdvisories.map((adv) => (
                  <div
                    key={adv.id}
                    className="p-4 rounded-2xl border border-gray-200/90 hover:border-emerald-500 transition flex items-start space-x-3.5 bg-white"
                  >
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                        adv.severity === 'alert'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {adv.category === 'Irrigation' ? (
                        <Droplets className="w-4 h-4" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-gray-900">{adv.title}</h4>
                        <span className="text-[10px] font-semibold text-gray-400 uppercase">
                          {adv.category}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">{adv.advice}</p>
                      <button
                        onClick={() => onNavigate('/calendar')}
                        className="mt-2 text-[11px] font-bold text-emerald-800 hover:text-emerald-900 flex items-center space-x-1"
                      >
                        <span>{adv.actionPrompt}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Activities (Interactive Crop Calendar Stage) */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-emerald-700" />
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">
                      {activeStage.name}
                    </h3>
                    <span className="text-xs text-gray-500 font-medium">
                      Current Milestone • {activeStage.dayRange}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('/calendar')}
                  className="text-xs font-bold text-emerald-800 hover:text-emerald-900 flex items-center space-x-1"
                >
                  <span>{t('view_full_calendar')}</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {activeStage.tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => toggleTaskCompletion(activeStage.id, task.id)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                      task.completed
                        ? 'bg-gray-50 border-gray-200 text-gray-400'
                        : 'bg-white border-gray-200/90 hover:border-emerald-500 text-gray-800 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                          task.completed
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'border-gray-300 bg-white'
                        }`}
                      >
                        {task.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <span
                        className={`text-xs font-bold ${
                          task.completed ? 'line-through text-gray-400' : 'text-gray-900'
                        }`}
                      >
                        {task.title}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      {task.dueInDays && !task.completed && (
                        <span className="text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full">
                          Due in {task.dueInDays} days
                        </span>
                      )}
                      <span className="text-[11px] font-semibold text-emerald-700">
                        {task.completed ? t('action_completed') : t('action_mark_done')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Col 3: Live Sensor Probe Snapshot & Weather Widget */}
          <div className="space-y-6 sm:space-y-8">
            {/* Live IoT Sensor Snapshot */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
                  <Cpu className="w-5 h-5 text-emerald-700" />
                  <span>{t('section_live_sensor_quick')}</span>
                </div>
                <span className="flex items-center space-x-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>{isSensorConnected ? 'Online' : 'Offline'}</span>
                </span>
              </div>

              {/* Sensor Visual Gauge Cards */}
              <div className="space-y-3">
                <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200/80 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <Droplets className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-semibold text-gray-700">Soil Moisture</span>
                  </div>
                  <span className="text-sm font-black text-gray-900">
                    {sensorTelemetry.moisture}%
                  </span>
                </div>

                <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200/80 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <Thermometer className="w-4 h-4 text-orange-500" />
                    <span className="text-xs font-semibold text-gray-700">Soil Temperature</span>
                  </div>
                  <span className="text-sm font-black text-gray-900">
                    {sensorTelemetry.temperature}°C
                  </span>
                </div>

                <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200/80 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <span className="w-4 h-4 rounded-full bg-emerald-600 text-white text-[9px] font-bold flex items-center justify-center">
                      pH
                    </span>
                    <span className="text-xs font-semibold text-gray-700">Soil pH</span>
                  </div>
                  <span className="text-sm font-black text-gray-900">
                    {sensorTelemetry.ph}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                <span>Signal: {sensorTelemetry.signalStrength}</span>
                <span>Battery: {sensorTelemetry.batteryLevel}%</span>
              </div>

              <button
                onClick={() => onNavigate('/sensors')}
                className="w-full mt-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1"
              >
                <span>{t('view_all_sensors')}</span>
              </button>
            </div>

            {/* Hyperlocal Weather Card */}
            <div className="bg-gradient-to-br from-sky-600 to-blue-800 rounded-3xl p-6 text-white shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <CloudSun className="w-5 h-5 text-sky-200" />
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-100">
                    Live Weather Outlook
                  </span>
                </div>
                <span className="text-xs text-sky-200">Sehore, MP</span>
              </div>

              <div className="flex items-baseline space-x-3 mb-4">
                <span className="text-4xl font-black">{weather.temperature}°C</span>
                <span className="text-sm text-sky-100 font-medium">
                  {weather.condition}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-sky-100 border-t border-sky-500/40 pt-3">
                <div className="flex items-center space-x-1.5">
                  <Droplets className="w-3.5 h-3.5 text-sky-300" />
                  <span>Humidity: {weather.humidity}%</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Wind className="w-3.5 h-3.5 text-sky-300" />
                  <span>Wind: {weather.windSpeed} km/h</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('/weather')}
                className="w-full mt-4 py-2 bg-white/15 hover:bg-white/25 text-white rounded-xl text-xs font-bold transition backdrop-blur-xs flex items-center justify-center space-x-1"
              >
                <span>7-Day Agricultural Forecast</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Action Buttons */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs space-y-2.5">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Quick Farmer Actions
              </h4>

              <button
                onClick={() => onNavigate('/disease-detection')}
                className="w-full py-2.5 px-4 bg-red-50 hover:bg-red-100 text-red-800 rounded-xl text-xs font-bold transition flex items-center justify-between border border-red-100"
              >
                <span>Scan Leaf for Disease</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('/soil')}
                className="w-full py-2.5 px-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold transition flex items-center justify-between border border-emerald-100"
              >
                <span>Take Soil Sample Photo</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('/market')}
                className="w-full py-2.5 px-4 bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-xl text-xs font-bold transition flex items-center justify-between border border-teal-100"
              >
                <span>Check Mandi Selling Rates</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
