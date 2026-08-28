import React from 'react';
import {
  Sprout,
  Sparkles,
  Layers,
  Bug,
  Cpu,
  CloudSun,
  TrendingUp,
  Bot,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  Award,
  Zap,
  Globe,
  Mic,
  ChevronRight,
  Activity,
  ArrowUpRight
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

interface LandingPageProps {
  onNavigate: (path: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { isDemoMode } = useAuth();

  const coreFeatures = [
    {
      icon: Layers,
      title: 'MobileNetV2 Soil AI',
      desc: 'Instant grain texture recognition classifying Alluvial, Black, Cinder & Red soils with exact NPK & pH balance.',
      path: '/soil',
      badge: '94% Accuracy',
      color: 'from-amber-600 to-emerald-700',
    },
    {
      icon: Bug,
      title: 'Plant Disease Vision',
      desc: 'Diagnose crop leaf pathogens in seconds. Receive immediate organic remedies and approved chemical dosages.',
      path: '/disease-detection',
      badge: 'Neural Scanner',
      color: 'from-red-500 to-rose-700',
    },
    {
      icon: Sparkles,
      title: 'AI Crop Suggestion',
      desc: 'Ranked crop suitability considering real-time soil fertility, regional climate, water availability and profit.',
      path: '/crop-recommendation',
      badge: 'Agronomic Engine',
      color: 'from-emerald-600 to-teal-800',
    },
    {
      icon: Cpu,
      title: 'IoT Sensor Telemetry',
      desc: 'Direct physical probe integration streaming soil moisture, temperature, and electro-chemical NPK trends.',
      path: '/sensors',
      badge: 'Live Telemetry',
      color: 'from-blue-600 to-cyan-800',
    },
    {
      icon: CloudSun,
      title: 'Hyperlocal Weather',
      desc: 'Precision agricultural advisories for spray windows, irrigation postponements, and frost warnings.',
      path: '/weather',
      badge: 'Agro-Advisories',
      color: 'from-sky-500 to-blue-700',
    },
    {
      icon: TrendingUp,
      title: 'Mandi Rates & Profit ROI',
      desc: 'Live APMC market prices across districts with transparent per-acre cost, revenue, and net profit calculators.',
      path: '/market',
      badge: 'APMC Aggregator',
      color: 'from-emerald-700 to-green-900',
    },
  ];

  const workflowSteps = [
    { step: '01', title: 'Soil & Sensor Scan', desc: 'Capture soil photo or connect IoT probe to map moisture, pH and NPK.' },
    { step: '02', title: 'AI Recommendation', desc: 'Discover high-yield crops suited to your micro-climate and soil health.' },
    { step: '03', title: 'Lifecycle Calendar', desc: 'Follow a 9-stage guided calendar with milestone alerts from sowing to harvest.' },
    { step: '04', title: 'Protect & Profit', desc: 'Detect diseases early, monitor weather advisories and sell at peak Mandi rates.' },
  ];

  const stats = [
    { value: '50,000+', label: 'Soil Scans Analyzed' },
    { value: '94.2%', label: 'AI Disease Accuracy' },
    { value: '₹28,500/ac', label: 'Average Profit Increase' },
    { value: '10+', label: 'Indian Languages Supported' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/40 via-white to-emerald-50/20 text-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        {/* Soft Agricultural Background Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-emerald-200/40 via-emerald-100/20 to-transparent blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Pill Badge */}
            <div className="inline-flex items-center space-x-2 bg-emerald-100/90 text-emerald-900 text-xs font-bold px-4 py-1.5 rounded-full border border-emerald-300/80 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <span>Smart India Hackathon 2026 Innovation</span>
              <span className="text-emerald-400">•</span>
              <span className="text-emerald-800 font-semibold">AI + IoT Smart Agriculture</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-[1.15]">
              Smarter Farming Starts With{' '}
              <span className="bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-800 bg-clip-text text-transparent">
                Better Decisions.
              </span>
            </h1>

            {/* Supporting Subtext */}
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-normal max-w-2xl mx-auto">
              GreenGrid brings AI-powered soil analysis, crop recommendations, plant disease detection, weather intelligence and farm profitability tools into one simple, trustworthy platform.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                onClick={() => onNavigate('/dashboard')}
                className="w-full sm:w-auto px-8 py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-2xl font-bold text-sm shadow-lg shadow-emerald-800/25 flex items-center justify-center space-x-2 transition transform hover:-translate-y-0.5"
              >
                <span>{t('nav_get_started')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('/advisor')}
                className="w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-emerald-50 text-emerald-900 rounded-2xl font-bold text-sm border border-emerald-300/80 shadow-xs flex items-center justify-center space-x-2 transition"
              >
                <Bot className="w-4 h-4 text-emerald-700" />
                <span>Ask AI Advisor</span>
              </button>
            </div>

            {/* Micro Feature Indicators */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-500">
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>MobileNetV2 Soil AI</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <Mic className="w-4 h-4 text-emerald-600" />
                <span>Voice Commands (Hindi & English)</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <Globe className="w-4 h-4 text-emerald-600" />
                <span>Multilingual & Mobile-First</span>
              </span>
            </div>
          </div>

          {/* Interactive Ecosystem Preview Card */}
          <div className="mt-14 relative max-w-5xl mx-auto rounded-3xl bg-gradient-to-b from-emerald-900 via-gray-900 to-black p-4 sm:p-6 shadow-2xl border border-emerald-700/40 text-white overflow-hidden">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-800 text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono text-gray-400">greengrid.agritech.in/dashboard</span>
              </div>
              <div className="flex items-center space-x-2 text-emerald-400 font-semibold">
                <Activity className="w-4 h-4 animate-pulse text-emerald-400" />
                <span>Simulating: Rajesh Patel (5 Acres, Black Soil, Wheat)</span>
              </div>
            </div>

            {/* Dashboard Snapshot Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
              {/* Snapshot Card 1: Soil AI & Sensors */}
              <div className="bg-gray-800/80 backdrop-blur rounded-2xl p-4 border border-gray-700/60">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs">
                    <Layers className="w-4 h-4" />
                    <span>Soil Health & Probe</span>
                  </div>
                  <span className="bg-emerald-950 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-800">
                    93% Match
                  </span>
                </div>
                <h4 className="text-lg font-bold text-white">Black Soil (Clay Loam)</h4>
                <p className="text-xs text-gray-400 mt-1">
                  High moisture retention (38.4%). Optimal for Sharbati Wheat and Bt Cotton.
                </p>
                <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-gray-700 text-center">
                  <div>
                    <span className="text-[10px] text-gray-400 block">N</span>
                    <span className="text-xs font-bold text-emerald-400">142 mg</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block">P</span>
                    <span className="text-xs font-bold text-emerald-400">48 mg</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block">pH</span>
                    <span className="text-xs font-bold text-emerald-400">7.3</span>
                  </div>
                </div>
              </div>

              {/* Snapshot Card 2: Weather & Alerts */}
              <div className="bg-gray-800/80 backdrop-blur rounded-2xl p-4 border border-gray-700/60">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2 text-sky-400 font-bold text-xs">
                    <CloudSun className="w-4 h-4" />
                    <span>Weather Alert</span>
                  </div>
                  <span className="bg-amber-950 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-800">
                    78% Rain
                  </span>
                </div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-2xl font-black text-white">28°C</span>
                  <span className="text-xs text-gray-400">Sehore, MP</span>
                </div>
                <div className="mt-3 p-2.5 bg-amber-950/40 rounded-xl border border-amber-800/40 text-amber-200 text-xs">
                  <strong>Irrigation Advisory:</strong> Rain expected tomorrow (25-35 mm). Delay tubewell pumping for 48 hrs.
                </div>
              </div>

              {/* Snapshot Card 3: Market & Profit */}
              <div className="bg-gray-800/80 backdrop-blur rounded-2xl p-4 border border-gray-700/60">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs">
                    <TrendingUp className="w-4 h-4" />
                    <span>Mandi & Profit</span>
                  </div>
                  <span className="text-emerald-400 font-bold text-xs">+3.8%</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-gray-400">Sharbati Wheat</span>
                  <span className="text-lg font-black text-white">₹3,220 / qtl</span>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-700 flex items-center justify-between">
                  <span className="text-xs text-gray-400">Est. 5-Acre Profit</span>
                  <span className="text-sm font-black text-emerald-400">₹2,85,800</span>
                </div>
                <button
                  onClick={() => onNavigate('/dashboard')}
                  className="w-full mt-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg text-xs font-bold transition flex items-center justify-center space-x-1"
                >
                  <span>Launch Live Platform</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats Banner */}
      <section className="border-y border-emerald-900/10 bg-emerald-900 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-3xl sm:text-4xl font-black text-emerald-300 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs font-medium text-emerald-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Modules Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-700 uppercase tracking-wider">
            <Zap className="w-4 h-4" />
            <span>Comprehensive AgriTech Suite</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Every Farm Intelligence Tool in One Grid
          </h2>
          <p className="text-sm text-gray-600">
            From pre-sowing soil diagnostics to post-harvest market profitability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                onClick={() => onNavigate(feat.path)}
                className="group relative bg-white rounded-3xl p-6 sm:p-7 border border-gray-200/80 hover:border-emerald-500/80 shadow-xs hover:shadow-xl transition duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feat.color} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-800 transition mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-emerald-800 group-hover:translate-x-1 transition">
                  <span>Explore Module</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4-Step Farmer Workflow */}
      <section className="py-18 bg-emerald-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              The Farmer's Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              How GreenGrid Guides Your Entire Season
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((w, idx) => (
              <div
                key={idx}
                className="bg-emerald-900/60 rounded-3xl p-6 border border-emerald-700/50 relative hover:border-emerald-400 transition"
              >
                <span className="text-3xl font-black text-emerald-400/40 mb-3 block">
                  {w.step}
                </span>
                <h4 className="text-base font-bold text-white mb-2">{w.title}</h4>
                <p className="text-xs text-emerald-100/80 leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Bar */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-800 via-emerald-900 to-teal-900 rounded-3xl p-8 sm:p-12 text-center text-white shadow-2xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight max-w-lg mx-auto">
            Ready to experience the future of smart Indian agriculture?
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-md mx-auto">
            Join thousands of progressive farmers using AI and IoT to boost yield, prevent disease, and maximize Mandi profits.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onNavigate('/dashboard')}
              className="px-8 py-3.5 bg-white hover:bg-emerald-50 text-emerald-950 font-black text-sm rounded-2xl shadow-lg transition transform hover:scale-105"
            >
              Launch Dashboard Now
            </button>
            <button
              onClick={() => onNavigate('/soil')}
              className="px-7 py-3.5 bg-emerald-700/80 hover:bg-emerald-700 text-white font-bold text-sm rounded-2xl border border-emerald-500/50 transition"
            >
              Analyze Your Soil
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
