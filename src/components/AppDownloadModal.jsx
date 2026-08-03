import React from 'react';
import { 
  X, 
  Smartphone, 
  Download, 
  QrCode, 
  ShieldCheck, 
  Zap, 
  Apple, 
  Check 
} from 'lucide-react';

export default function AppDownloadModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg glass-card rounded-3xl border border-[#00E5FF]/40 shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#121218] via-[#1A1A24] to-[#121218] px-6 py-5 border-b border-[#232332] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#00E5FF] p-0.5 shadow-glow-purple">
              <div className="w-full h-full bg-[#0A0A0A] rounded-[10px] flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-[#00E5FF]" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white">Download Brahman Gaming</h3>
              <p className="text-xs text-gray-400">Android APK & iOS Web App</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {/* Download APK Box */}
          <div className="bg-[#121218] p-5 rounded-2xl border border-[#232332] text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 flex items-center justify-center mx-auto shadow-glow-cyan">
              <Download className="w-8 h-8" />
            </div>

            <div>
              <h4 className="text-lg font-extrabold text-white">Android Official APK v2.6</h4>
              <p className="text-xs text-gray-400 mt-0.5">Fast, Secure & 100% Virus Free (Size: 14.8 MB)</p>
            </div>

            <a
              href="#download"
              onClick={(e) => {
                e.preventDefault();
                alert('Brahman Gaming Android APK download starting...');
                onClose();
              }}
              className="w-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black font-extrabold text-sm py-3.5 rounded-xl shadow-glow-cyan hover:opacity-95 transition-all flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 stroke-[2.5]" />
              <span>Download Direct APK</span>
            </a>
          </div>

          {/* iOS / QR Code Info */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-[#121218] p-3.5 rounded-xl border border-[#232332] flex flex-col items-center justify-center text-center">
              <Apple className="w-6 h-6 text-gray-300 mb-1" />
              <p className="font-bold text-white">iOS Quick App</p>
              <p className="text-[10px] text-gray-400 mt-1">Tap 'Add to Home Screen' on Safari browser</p>
            </div>

            <div className="bg-[#121218] p-3.5 rounded-xl border border-[#232332] flex flex-col items-center justify-center text-center">
              <QrCode className="w-6 h-6 text-[#00E5FF] mb-1" />
              <p className="font-bold text-white">Scan QR Code</p>
              <p className="text-[10px] text-gray-400 mt-1">Scan to install directly on your phone</p>
            </div>
          </div>

          {/* Feature highlights */}
          <div className="space-y-2 text-xs text-gray-300">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Real-time ball-by-ball push notifications</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>One-tap instant UPI withdrawal requesting</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Biometric fingerprint wallet security</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
