import React from 'react';
import { 
  Trophy, 
  Send, 
  ShieldCheck, 
  Lock, 
  Heart, 
  Mail, 
  ExternalLink 
} from 'lucide-react';

export default function Footer({ onOpenWallet, onOpenDownload, setActiveTab }) {
  return (
    <footer className="bg-[#060608] border-t border-[#232332] pt-12 pb-8 text-xs text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/5">
          
          {/* Col 1: Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('matches')}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00E5FF] to-[#7C3AED] p-0.5 shadow-glow-cyan">
                <div className="w-full h-full bg-[#0A0A0A] rounded-[10px] flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-[#00E5FF]" />
                </div>
              </div>
              <span className="font-extrabold text-xl tracking-wider text-white">
                BRAHMAN <span className="text-[#00E5FF]">GAMING</span>
              </span>
            </div>

            <p className="text-gray-400 leading-relaxed max-w-md">
              India's Premium Sports & Gaming Community. Providing ultra-fast live cricket & football scores, 256-bit encrypted secure wallet, instant withdrawals, and 24×7 Telegram community support.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#0088cc] hover:bg-[#0077b5] text-white px-4 py-2 rounded-xl font-bold transition-all shadow-md"
              >
                <Send className="w-4 h-4 fill-white" />
                <span>Telegram Support</span>
              </a>

              <button
                onClick={onOpenDownload}
                className="flex items-center gap-2 bg-[#121218] hover:bg-[#1A1A24] text-white border border-[#232332] px-4 py-2 rounded-xl font-bold transition-colors"
              >
                <span>Download App</span>
              </button>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">Platform Links</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setActiveTab('matches')} className="hover:text-[#00E5FF] transition-colors">
                  🏏 Live Cricket Scores
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('matches')} className="hover:text-[#00E5FF] transition-colors">
                  ⚽ Live Football Scores
                </button>
              </li>
              <li>
                <button onClick={onOpenWallet} className="hover:text-[#00E5FF] transition-colors">
                  💰 Secure Wallet & Cashouts
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dashboard')} className="hover:text-[#00E5FF] transition-colors">
                  👤 User Dashboard & Referrals
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('community')} className="hover:text-[#00E5FF] transition-colors">
                  📱 Community & Tournaments
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & Security */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">Legal & Compliance</h4>
            <ul className="space-y-2">
              <li><a href="#telegram" className="hover:text-[#00E5FF] transition-colors">Telegram Support</a></li>
              <li><a href="#contact" className="hover:text-[#00E5FF] transition-colors">Contact Us</a></li>
              <li><a href="#privacy" className="hover:text-[#00E5FF] transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-[#00E5FF] transition-colors">Terms & Conditions</a></li>
              <li>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Responsible Gaming (18+)
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Responsible Gaming Notice */}
        <div className="py-6 border-b border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-red-950 text-red-400 font-extrabold flex items-center justify-center border border-red-500/30 text-xs">
              18+
            </span>
            <p>
              Please play responsibly. Gaming involves financial risk and may be addictive. Only for individuals 18 years of age or older in eligible jurisdictions.
            </p>
          </div>

          <div className="flex items-center gap-4 text-gray-400">
            <span className="flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              256-Bit SSL Encrypted
            </span>
            <span>|</span>
            <span>Razorpay / Stripe Payments</span>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-gray-500">
          <p>© 2026 Brahman Gaming. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for India's Gaming Community
          </p>
        </div>

      </div>
    </footer>
  );
}
