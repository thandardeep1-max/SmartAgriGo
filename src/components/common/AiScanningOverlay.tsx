import React from 'react';
import { Sparkles, Cpu } from 'lucide-react';

interface AiScanningOverlayProps {
  message?: string;
  subMessage?: string;
}

export const AiScanningOverlay: React.FC<AiScanningOverlayProps> = ({
  message = 'Analyzing with Neural Vision...',
  subMessage = 'Extracting morphological features & texture parameters',
}) => {
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-xs rounded-2xl overflow-hidden p-6 text-center text-white">
      {/* Animated Green Scanning Laser Line */}
      <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#34d399] animate-scan-laser pointer-events-none" />

      {/* Cyber HUD Corner Brackets */}
      <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-emerald-400 pointer-events-none" />
      <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-emerald-400 pointer-events-none" />
      <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-emerald-400 pointer-events-none" />
      <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-emerald-400 pointer-events-none" />

      {/* Center Spinner & Status */}
      <div className="relative mb-4">
        <div className="w-16 h-16 rounded-full border-2 border-emerald-500/30 border-t-emerald-400 animate-spin flex items-center justify-center" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Cpu className="w-7 h-7 text-emerald-400 animate-pulse" />
        </div>
      </div>

      <div className="inline-flex items-center space-x-1.5 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full mb-2 shadow-lg">
        <Sparkles className="w-3.5 h-3.5" />
        <span>MobileNetV2 AI Engine Active</span>
      </div>

      <h4 className="text-base font-bold text-white mb-1">{message}</h4>
      <p className="text-xs text-gray-300 max-w-xs">{subMessage}</p>
    </div>
  );
};
