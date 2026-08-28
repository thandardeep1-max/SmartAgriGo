import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Droplets,
  Thermometer,
  Zap,
  Radio,
  RefreshCw,
  TrendingUp,
  BatteryCharging,
  Wifi,
  Activity,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line
} from 'recharts';
import { useLanguage } from '../context/LanguageContext';
import { useFarmData } from '../context/FarmDataContext';
import { sensorApi } from '../services/sensorApi';
import { SensorHistoricalPoint } from '../types';

interface IotSensorsPageProps {
  onNavigate: (path: string) => void;
}

export const IotSensorsPage: React.FC<IotSensorsPageProps> = () => {
  const { t } = useLanguage();
  const { sensorTelemetry, isSensorConnected, toggleSensorConnection } = useFarmData();

  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [historyData, setHistoryData] = useState<SensorHistoricalPoint[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [activeChartMetric, setActiveChartMetric] = useState<'moisture' | 'temperature' | 'ph' | 'nitrogen'>('moisture');

  useEffect(() => {
    fetchHistory(timeframe);
  }, [timeframe]);

  const fetchHistory = async (tf: 'daily' | 'weekly' | 'monthly') => {
    setIsLoadingHistory(true);
    try {
      const data = await sensorApi.getHistoricalData(tf);
      setHistoryData(data);
    } catch (err) {
      console.error('Error fetching sensor history:', err);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/70 py-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full mb-2">
              <Radio className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
              <span>LoRaWAN Soil Probe #GG-0826</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              {t('iot_title')}
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-2xl">
              {t('iot_subtitle')}
            </p>
          </div>

          {/* Connection Toggle & Sync Status */}
          <div className="flex items-center space-x-3">
            <button
              onClick={toggleSensorConnection}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition flex items-center space-x-2 border shadow-xs ${
                isSensorConnected
                  ? 'bg-emerald-800 text-white border-emerald-700 hover:bg-emerald-900'
                  : 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isSensorConnected ? 'bg-emerald-400 animate-ping' : 'bg-red-500'}`} />
              <span>{isSensorConnected ? 'Probe Connected (Simulating)' : 'Probe Offline (Click to Connect)'}</span>
            </button>
          </div>
        </div>

        {/* Live Gauges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Gauge 1: Soil Moisture */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs relative overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-gray-700">
                <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
                  <Droplets className="w-4 h-4" />
                </div>
                <span>{t('sensor_moisture')}</span>
              </div>
              <span className="text-[10px] font-bold uppercase bg-blue-50 text-blue-800 px-2 py-0.5 rounded-full border border-blue-200">
                Optimal (35-45%)
              </span>
            </div>

            <div className="flex items-baseline space-x-2 my-2">
              <span className="text-4xl font-black text-gray-900">
                {sensorTelemetry.moisture}%
              </span>
              <span className="text-xs font-bold text-gray-400">Volumetric Water</span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden mt-3">
              <div
                className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, sensorTelemetry.moisture * 1.8)}%` }}
              />
            </div>
            <span className="text-[10px] text-gray-500 mt-2 block">
              Field capacity adequate for root water absorption.
            </span>
          </div>

          {/* Gauge 2: Soil Temperature */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs relative overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-gray-700">
                <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-800 flex items-center justify-center">
                  <Thermometer className="w-4 h-4" />
                </div>
                <span>{t('sensor_temperature')}</span>
              </div>
              <span className="text-[10px] font-bold uppercase bg-orange-50 text-orange-800 px-2 py-0.5 rounded-full border border-orange-200">
                15cm Depth
              </span>
            </div>

            <div className="flex items-baseline space-x-2 my-2">
              <span className="text-4xl font-black text-gray-900">
                {sensorTelemetry.temperature}°C
              </span>
              <span className="text-xs font-bold text-gray-400">Subsurface Temp</span>
            </div>

            <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden mt-3">
              <div
                className="bg-gradient-to-r from-orange-400 to-amber-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (sensorTelemetry.temperature / 40) * 100)}%` }}
              />
            </div>
            <span className="text-[10px] text-gray-500 mt-2 block">
              Ideal temperature for microbial activity and seed germination.
            </span>
          </div>

          {/* Gauge 3: Soil pH */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs relative overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-gray-700">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                  pH
                </div>
                <span>{t('sensor_ph')}</span>
              </div>
              <span className="text-[10px] font-bold uppercase bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200">
                Neutral
              </span>
            </div>

            <div className="flex items-baseline space-x-2 my-2">
              <span className="text-4xl font-black text-gray-900">
                {sensorTelemetry.ph}
              </span>
              <span className="text-xs font-bold text-gray-400">6.5 - 7.5 Range</span>
            </div>

            <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden mt-3">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${(sensorTelemetry.ph / 14) * 100}%` }}
              />
            </div>
            <span className="text-[10px] text-gray-500 mt-2 block">
              Nutrient absorption efficiency is currently near 100%.
            </span>
          </div>

          {/* Gauge 4: Nitrogen (N) */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                Nitrogen (N)
              </span>
              <span className="text-xs font-black text-emerald-700">
                {sensorTelemetry.nitrogen} mg/kg
              </span>
            </div>
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-600 h-full" style={{ width: '65%' }} />
            </div>
          </div>

          {/* Gauge 5: Phosphorus (P) */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                Phosphorus (P)
              </span>
              <span className="text-xs font-black text-emerald-700">
                {sensorTelemetry.phosphorus} mg/kg
              </span>
            </div>
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-600 h-full" style={{ width: '55%' }} />
            </div>
          </div>

          {/* Gauge 6: Potassium (K) */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                Potassium (K)
              </span>
              <span className="text-xs font-black text-emerald-700">
                {sensorTelemetry.potassium} mg/kg
              </span>
            </div>
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-600 h-full" style={{ width: '80%' }} />
            </div>
          </div>
        </div>

        {/* Historical Charts Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-bold text-gray-900 text-lg flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-emerald-700" />
                <span>{t('telemetry_trends')}</span>
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Continuous telemetry analysis from sensor probe node
              </p>
            </div>

            {/* Timeframe selector */}
            <div className="flex items-center space-x-1.5 bg-gray-100 p-1.5 rounded-2xl">
              {(['daily', 'weekly', 'monthly'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    timeframe === tf
                      ? 'bg-white text-gray-900 shadow-2xs'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {tf === 'daily' ? t('timeframe_daily') : tf === 'weekly' ? t('timeframe_weekly') : t('timeframe_monthly')}
                </button>
              ))}
            </div>
          </div>

          {/* Metric Tab Selector */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
            {(['moisture', 'temperature', 'ph', 'nitrogen'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setActiveChartMetric(m)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition uppercase tracking-wider ${
                  activeChartMetric === m
                    ? 'bg-emerald-800 text-white shadow-2xs'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {m === 'moisture' ? 'Moisture (%)' : m === 'temperature' ? 'Temperature (°C)' : m === 'ph' ? 'pH' : 'Nitrogen (mg/kg)'}
              </button>
            ))}
          </div>

          {/* Recharts Historical Chart */}
          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="metricGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2d6a4f" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#2d6a4f" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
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
                <Area
                  type="monotone"
                  dataKey={activeChartMetric}
                  stroke="#2d6a4f"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#metricGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hardware & Battery Health Strip */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center space-x-3">
            <BatteryCharging className="w-5 h-5 text-emerald-600" />
            <div>
              <span className="font-bold text-gray-900 block">Solar Lithium Battery: {sensorTelemetry.batteryLevel}%</span>
              <span className="text-gray-500">Autonomous solar charging operational</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Wifi className="w-5 h-5 text-blue-600" />
            <div>
              <span className="font-bold text-gray-900 block">Signal: {sensorTelemetry.signalStrength} (-78 dBm)</span>
              <span className="text-gray-500">LoRa Gateway connected (2.4 km range)</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Activity className="w-5 h-5 text-purple-600" />
            <div>
              <span className="font-bold text-gray-900 block">Calibration: Factory Calibrated</span>
              <span className="text-gray-500">Next scheduled check: Dec 2026</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
