import React, { useState, useRef } from 'react';
import {
  Bug,
  Upload,
  Camera,
  AlertCircle,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
  Info,
  RefreshCw,
  Droplets,
  Sprout,
  ShieldCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useFarmData } from '../context/FarmDataContext';
import { diseaseApi } from '../services/diseaseApi';
import { CameraCaptureModal } from '../components/common/CameraCaptureModal';
import { AiScanningOverlay } from '../components/common/AiScanningOverlay';
import { mockDiseaseLibrary } from '../data/mockData';

interface DiseaseDetectionPageProps {
  onNavigate: (path: string) => void;
}

export const DiseaseDetectionPage: React.FC<DiseaseDetectionPageProps> = () => {
  const { t } = useLanguage();
  const { latestDiseaseScan, setLatestDiseaseScan } = useFarmData();

  const [isScanning, setIsScanning] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(
    latestDiseaseScan?.imageUrl || null
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please upload a valid JPG, JPEG, or PNG leaf photo.');
      return;
    }

    processLeafImage(file);
  };

  const processLeafImage = async (fileOrBlob: File | Blob) => {
    setErrorMessage(null);
    setIsScanning(true);
    const objectUrl = URL.createObjectURL(fileOrBlob);
    setPreviewImage(objectUrl);

    try {
      const result = await diseaseApi.analyzeLeafImage(fileOrBlob);
      setLatestDiseaseScan(result);
    } catch (err) {
      setErrorMessage('Unable to connect to plant pathology AI service.');
    } finally {
      setIsScanning(false);
    }
  };

  const handlePresetSelect = (key: string) => {
    const preset = mockDiseaseLibrary[key];
    if (preset) {
      setLatestDiseaseScan(preset);
      setPreviewImage(null);
    }
  };

  const result = latestDiseaseScan || mockDiseaseLibrary['powdery-mildew'];

  return (
    <div className="min-h-screen bg-gray-50/70 py-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-red-100 text-red-900 text-xs font-bold px-3 py-1 rounded-full mb-2">
              <Bug className="w-3.5 h-3.5 text-red-600" />
              <span>Plant Pathology Neural Diagnostics</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              {t('disease_title')}
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-2xl">
              {t('disease_subtitle')}
            </p>
          </div>

          {/* Quick Disease Presets for Hackathon Judges */}
          <div className="flex items-center space-x-1.5 bg-white p-1.5 rounded-2xl border border-gray-200 shadow-2xs overflow-x-auto">
            <span className="text-[11px] font-bold text-gray-400 px-2 shrink-0">
              Demo Leaf Scans:
            </span>
            {[
              { key: 'powdery-mildew', label: 'Powdery Mildew' },
              { key: 'yellow-rust', label: 'Yellow Rust' },
              { key: 'healthy-leaf', label: 'Healthy Leaf' },
            ].map((d) => (
              <button
                key={d.key}
                onClick={() => handlePresetSelect(d.key)}
                className={`px-2.5 py-1 rounded-xl text-xs font-semibold shrink-0 transition ${
                  result.id === d.key
                    ? 'bg-red-800 text-white shadow-2xs'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {errorMessage && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-700 flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Main Grid: Upload Scanner & Diagnostic Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Col: Upload Scanner Box */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xs space-y-5">
              <h3 className="font-bold text-gray-900 text-base">
                Upload or Capture Affected Leaf
              </h3>

              {/* Dropzone / Preview Area */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="relative aspect-[4/3] rounded-2xl border-2 border-dashed border-gray-300 hover:border-red-500 bg-gray-50 flex flex-col items-center justify-center p-6 text-center cursor-pointer transition overflow-hidden group"
              >
                {previewImage ? (
                  <img
                    src={previewImage}
                    alt="Leaf Sample"
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <div className="space-y-3">
                    <div className="w-14 h-14 rounded-2xl bg-red-100 text-red-800 flex items-center justify-center mx-auto group-hover:scale-110 transition">
                      <Bug className="w-7 h-7" />
                    </div>
                    <p className="text-xs font-semibold text-gray-700 max-w-xs">
                      {t('drag_drop_leaf')}
                    </p>
                    <span className="text-[10px] text-gray-400 block">
                      Detects: Rust, Mildew, Blight, Leaf Curl, Spot & Healthy Leaves
                    </span>
                  </div>
                )}

                {/* Laser Scanning Overlay during inference */}
                {isScanning && (
                  <AiScanningOverlay
                    message={t('scanning_leaf')}
                    subMessage="Analyzing chlorosis patterns, pustule density, and necrotic spots"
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
                  className="py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs rounded-xl transition flex items-center justify-center space-x-2"
                >
                  <Upload className="w-4 h-4 text-gray-600" />
                  <span>{t('upload_leaf_image')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsCameraOpen(true)}
                  className="py-3 px-4 bg-red-800 hover:bg-red-900 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2"
                >
                  <Camera className="w-4 h-4" />
                  <span>{t('take_leaf_photo')}</span>
                </button>
              </div>

              {/* Advisory Disclaimer Banner */}
              <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200/80 text-xs space-y-1">
                <div className="flex items-center space-x-1.5 font-bold text-amber-900">
                  <Info className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>{t('disclaimer_title')}</span>
                </div>
                <p className="text-amber-800 text-[11px] leading-relaxed">
                  {t('disclaimer_text')}
                </p>
              </div>
            </div>
          </div>

          {/* Right Col: AI Pathology Diagnostic Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs space-y-6">
              {/* Diagnosis Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-gray-100">
                <div>
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                    {result.plant} Disease Diagnosis
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-0.5">
                    {result.disease}
                  </h2>
                </div>

                <div className="flex items-center space-x-2">
                  <div
                    className={`px-3 py-1.5 rounded-xl font-bold text-xs border ${
                      result.isHealthy
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : result.severity === 'Severe'
                        ? 'bg-red-50 text-red-800 border-red-200'
                        : 'bg-amber-50 text-amber-800 border-amber-200'
                    }`}
                  >
                    Severity: {result.severity}
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5 text-right">
                    <span className="text-xs font-black text-emerald-800">
                      {result.confidence}% Confidence
                    </span>
                  </div>
                </div>
              </div>

              {/* What is happening? Farmer Explanation */}
              <div className="p-4 bg-emerald-50/40 rounded-2xl border border-emerald-100 space-y-1.5">
                <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider flex items-center space-x-1.5">
                  <Sprout className="w-4 h-4 text-emerald-700" />
                  <span>{t('what_is_happening')}</span>
                </h4>
                <p className="text-xs text-gray-700 leading-relaxed">
                  {result.farmerExplanation}
                </p>
              </div>

              {/* Symptoms Observed */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                  Observed Pathological Symptoms
                </h4>
                <div className="space-y-1.5">
                  {result.symptoms.map((sym, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                      <span>{sym}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Immediate Farmer Actions */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5">
                  {t('immediate_actions')}
                </h4>
                <div className="space-y-2">
                  {result.immediateActions.map((action, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-gray-50 rounded-2xl border border-gray-200/80 flex items-start space-x-2.5 text-xs text-gray-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{action}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Treatments (Organic & Chemical) */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                  {t('recommended_treatments')}
                </h4>
                <div className="space-y-3">
                  {result.recommendedTreatments.map((treat, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl border text-xs space-y-1.5 ${
                        treat.type === 'Organic'
                          ? 'bg-emerald-50/60 border-emerald-200'
                          : treat.type === 'Chemical'
                          ? 'bg-blue-50/60 border-blue-200'
                          : 'bg-purple-50/60 border-purple-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                            treat.type === 'Organic'
                              ? 'bg-emerald-200 text-emerald-900'
                              : treat.type === 'Chemical'
                              ? 'bg-blue-200 text-blue-900'
                              : 'bg-purple-200 text-purple-900'
                          }`}
                        >
                          {treat.type === 'Organic'
                            ? t('treatment_organic')
                            : treat.type === 'Chemical'
                            ? t('treatment_chemical')
                            : t('treatment_preventive')}
                        </span>
                        <span className="text-[11px] font-semibold text-gray-500">
                          {treat.applicationMethod}
                        </span>
                      </div>

                      <h5 className="font-bold text-gray-900 text-sm">{treat.name}</h5>
                      <p className="text-gray-700">
                        <strong>Dosage:</strong> {treat.dosage}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 text-[11px] text-gray-400 italic">
                {result.expertAdvisoryNote}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WebRTC Camera Modal */}
      <CameraCaptureModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={(blob) => processLeafImage(blob)}
        title="Capture Crop Leaf"
      />
    </div>
  );
};
