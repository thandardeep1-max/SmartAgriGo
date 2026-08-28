import React, { useState, useRef } from 'react';
import {
  Upload,
  Camera,
  Layers,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Droplets,
  Wind,
  Sprout,
  ArrowRight,
  RefreshCw,
  Cpu
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useFarmData } from '../context/FarmDataContext';
import { soilApi } from '../services/soilApi';
import { CameraCaptureModal } from '../components/common/CameraCaptureModal';
import { AiScanningOverlay } from '../components/common/AiScanningOverlay';
import { SoilType, SoilNutrients } from '../types';

interface SoilAnalysisPageProps {
  onNavigate: (path: string) => void;
}

export const SoilAnalysisPage: React.FC<SoilAnalysisPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { soilAnalysis, setSoilAnalysis, updateSoilType } = useFarmData();

  const [activeMethod, setActiveMethod] = useState<'image' | 'manual'>('image');
  const [isScanning, setIsScanning] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(soilAnalysis.imageUrl || null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Manual Form State
  const [manualInputs, setManualInputs] = useState<SoilNutrients>({
    nitrogen: soilAnalysis.nutrients.nitrogen,
    phosphorus: soilAnalysis.nutrients.phosphorus,
    potassium: soilAnalysis.nutrients.potassium,
    ph: soilAnalysis.nutrients.ph,
    moisture: soilAnalysis.nutrients.moisture,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please upload a valid JPG, JPEG, or PNG soil image.');
      return;
    }

    processSoilImage(file);
  };

  const processSoilImage = async (fileOrBlob: File | Blob) => {
    setErrorMessage(null);
    setIsScanning(true);
    const objectUrl = URL.createObjectURL(fileOrBlob);
    setPreviewImage(objectUrl);

    try {
      const result = await soilApi.analyzeSoilImage(fileOrBlob);
      setSoilAnalysis(result);
    } catch (err: any) {
      setErrorMessage('Unable to connect to AI vision model. Please check connectivity or try again.');
    } finally {
      setIsScanning(false);
    }
  };

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsScanning(true);
    setErrorMessage(null);

    try {
      const result = await soilApi.analyzeSoilManual(manualInputs);
      setSoilAnalysis(result);
    } catch (err) {
      setErrorMessage('Failed to evaluate soil parameters.');
    } finally {
      setIsScanning(false);
    }
  };

  const handleSoilClassPreset = (type: SoilType) => {
    updateSoilType(type);
  };

  return (
    <div className="min-h-screen bg-gray-50/70 py-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
              <Cpu className="w-3.5 h-3.5" />
              <span>MobileNetV2 Soil Classifier</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              {t('soil_title')}
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-2xl">
              {t('soil_subtitle')}
            </p>
          </div>

          {/* Quick Preset Selector for Hackathon Judges */}
          <div className="flex items-center space-x-1.5 bg-white p-1.5 rounded-2xl border border-gray-200 shadow-2xs overflow-x-auto">
            <span className="text-[11px] font-bold text-gray-400 px-2 shrink-0">
              Demo Soil Types:
            </span>
            {(['Black Soil', 'Alluvial Soil', 'Red Soil', 'Cinder Soil'] as SoilType[]).map((st) => (
              <button
                key={st}
                onClick={() => handleSoilClassPreset(st)}
                className={`px-2.5 py-1 rounded-xl text-xs font-semibold shrink-0 transition ${
                  soilAnalysis.detectedSoilType === st
                    ? 'bg-emerald-800 text-white shadow-2xs'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Method Toggle Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveMethod('image')}
            className={`pb-3 px-4 text-xs sm:text-sm font-bold flex items-center space-x-2 border-b-2 transition ${
              activeMethod === 'image'
                ? 'border-emerald-700 text-emerald-800'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>{t('soil_method_image')}</span>
          </button>

          <button
            onClick={() => setActiveMethod('manual')}
            className={`pb-3 px-4 text-xs sm:text-sm font-bold flex items-center space-x-2 border-b-2 transition ${
              activeMethod === 'manual'
                ? 'border-emerald-700 text-emerald-800'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{t('soil_method_manual')}</span>
          </button>
        </div>

        {errorMessage && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-700 flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Main Grid: Upload/Form (Left) & AI Result Card (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Col: Upload or Form Input */}
          <div className="lg:col-span-5 space-y-6">
            {activeMethod === 'image' ? (
              <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs space-y-5">
                <h3 className="font-bold text-gray-900 text-base">
                  Upload or Capture Soil Sample
                </h3>

                {/* Dropzone & Preview Box */}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="relative aspect-[4/3] rounded-2xl border-2 border-dashed border-gray-300 hover:border-emerald-500 bg-gray-50 flex flex-col items-center justify-center p-6 text-center cursor-pointer transition overflow-hidden group"
                >
                  {previewImage ? (
                    <img
                      src={previewImage}
                      alt="Soil Sample"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : (
                    <div className="space-y-3">
                      <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto group-hover:scale-110 transition">
                        <Upload className="w-7 h-7" />
                      </div>
                      <p className="text-xs font-semibold text-gray-700 max-w-xs">
                        {t('drag_drop_soil')}
                      </p>
                      <span className="text-[10px] text-gray-400 block">
                        Supported: Black, Alluvial, Red, Cinder soils
                      </span>
                    </div>
                  )}

                  {/* Laser Scanning Overlay during inference */}
                  {isScanning && (
                    <AiScanningOverlay
                      message={t('analyzing_soil')}
                      subMessage="Measuring particle granularity and organic chroma"
                    />
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/jpg"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="py-3 px-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs rounded-xl border border-emerald-200 transition flex items-center justify-center space-x-2"
                  >
                    <Upload className="w-4 h-4" />
                    <span>{t('upload_soil_photo')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsCameraOpen(true)}
                    className="py-3 px-4 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2"
                  >
                    <Camera className="w-4 h-4" />
                    <span>{t('take_soil_photo')}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Method 2: Manual Chemical Input Form */
              <form
                onSubmit={handleManualSubmit}
                className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs space-y-4"
              >
                <h3 className="font-bold text-gray-900 text-base">
                  Enter Soil Health Card Parameters
                </h3>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    Nitrogen (N) — mg/kg
                  </label>
                  <input
                    type="number"
                    value={manualInputs.nitrogen}
                    onChange={(e) => setManualInputs({ ...manualInputs, nitrogen: +e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                    placeholder="e.g. 142"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Phosphorus (P) — mg/kg
                    </label>
                    <input
                      type="number"
                      value={manualInputs.phosphorus}
                      onChange={(e) => setManualInputs({ ...manualInputs, phosphorus: +e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                      placeholder="e.g. 48"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Potassium (K) — mg/kg
                    </label>
                    <input
                      type="number"
                      value={manualInputs.potassium}
                      onChange={(e) => setManualInputs({ ...manualInputs, potassium: +e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                      placeholder="e.g. 195"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Soil pH (0 - 14)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={manualInputs.ph}
                      onChange={(e) => setManualInputs({ ...manualInputs, ph: +e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                      placeholder="e.g. 7.3"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Soil Moisture (%)
                    </label>
                    <input
                      type="number"
                      value={manualInputs.moisture}
                      onChange={(e) => setManualInputs({ ...manualInputs, moisture: +e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                      placeholder="e.g. 38"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isScanning}
                  className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2"
                >
                  {isScanning ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4 text-emerald-300" />
                  )}
                  <span>Evaluate Soil Health Card</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Col: Intelligent AI Result Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs space-y-6">
              {/* Result Header Banner */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-gray-100">
                <div>
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                    {t('detected_soil_type')}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-0.5">
                    {soilAnalysis.detectedSoilType}
                  </h2>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-2 text-right">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase block">
                    {t('ai_confidence')}
                  </span>
                  <span className="text-xl font-black text-emerald-800">
                    {soilAnalysis.confidence}%
                  </span>
                </div>
              </div>

              {/* Physical & Morphological Characteristics */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                  {t('soil_characteristics')}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200/80">
                    <div className="flex items-center space-x-2 text-xs font-bold text-gray-700 mb-1">
                      <Droplets className="w-4 h-4 text-blue-600" />
                      <span>{t('moisture_retention')}</span>
                    </div>
                    <span className="text-sm font-black text-gray-900">
                      {soilAnalysis.characteristics.waterRetention}
                    </span>
                  </div>

                  <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200/80">
                    <div className="flex items-center space-x-2 text-xs font-bold text-gray-700 mb-1">
                      <TrendingUp className="w-4 h-4 text-emerald-600" />
                      <span>{t('drainage_capacity')}</span>
                    </div>
                    <span className="text-sm font-black text-gray-900">
                      {soilAnalysis.characteristics.drainage}
                    </span>
                  </div>

                  <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200/80">
                    <div className="flex items-center space-x-2 text-xs font-bold text-gray-700 mb-1">
                      <Wind className="w-4 h-4 text-teal-600" />
                      <span>{t('soil_aeration')}</span>
                    </div>
                    <span className="text-sm font-black text-gray-900">
                      {soilAnalysis.characteristics.aeration}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2 italic">
                  Texture: {soilAnalysis.characteristics.texture}
                </p>
              </div>

              {/* Suitable Crops Recommendation Pills */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                  {t('suitable_crops_for_soil')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {soilAnalysis.suitableCrops.map((crop, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-800 font-bold text-xs rounded-xl border border-emerald-200 flex items-center space-x-1.5"
                    >
                      <Sprout className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{crop}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Actionable Fertilizer Guidance */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                  {t('fertilizer_recommendation')}
                </h4>
                <div className="space-y-2">
                  {soilAnalysis.fertilizerAdvice.map((advice, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex items-start space-x-2.5 text-xs text-gray-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{advice}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Step CTA: Crop Recommendations */}
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('/crop-recommendation')}
                  className="w-full py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-2xl font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
                >
                  <span>Pass Soil Profile to Crop Suggestion Engine</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WebRTC Camera Modal */}
      <CameraCaptureModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={(blob) => processSoilImage(blob)}
        title="Capture Soil Sample"
      />
    </div>
  );
};
