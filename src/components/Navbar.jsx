import React, { useState } from 'react';
import { 
  Trophy, 
  Wallet, 
  Send, 
  Download, 
  Menu, 
  X, 
  Plus, 
  User, 
  Activity,
  ShieldAlert
} from 'lucide-react';

export default function Navbar({ 
  walletBalance, 
  onOpenWallet, 
  onOpenDownload, 
  activeTab, 
  setActiveTab 
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'matches', label: 'Live Sports' },
    { id: 'wallet', label: 'Secure Wallet' },
    { id: 'dashboard', label: 'User Dashboard' },
    { id: 'community', label: 'Community' },
  ];

  const handleNavClick = (id) => {
    if (id === 'wallet') {
      onOpenWallet();
    } else {
      setActiveTab(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-[#232332]">
      {/* Top Banner Ticker */}
      <div className="bg-gradient-to-r from-[#7C3AED]/20 via-[#00E5FF]/20 to-[#7C3AED]/20 text-xs py-1.5 px-4 text-center border-b border-white/5 flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse"></span>
        <span className="text-gray-300 font-medium">⚡ FAST WITHDRAWALS & 24x7 TELEGRAM SUPPORT</span>
        <span className="hidden md:inline text-gray-500">•</span>
        <span className="hidden md:inline text-[#00E5FF] font-semibold">Join 100,000+ Sports Enthusiasts in India</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('matches')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#00E5FF] to-[#7C3AED] p-0.5 shadow-glow-cyan group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-[#0A0A0A] rounded-[10px] flex items-center justify-center">
              <Trophy className="w-6 h-6 text-[#00E5FF] group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-wider text-white font-sans">
                BRAHMAN
              </span>
              <span className="font-extrabold text-xl text-[#00E5FF] font-sans">
                GAMING
              </span>
            </div>
            <p className="text-[10px] text-gray-400 tracking-widest uppercase font-semibold">
              India's #1 Sports Hub
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#121218]/80 p-1.5 rounded-full border border-[#232332]">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black shadow-glow-cyan'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Wallet Balance Badge */}
          <button
            onClick={onOpenWallet}
            className="flex items-center gap-2 bg-[#121218] hover:bg-[#1A1A24] border border-[#00E5FF]/40 text-white px-3.5 py-2 rounded-xl transition-all shadow-sm hover:shadow-glow-cyan"
          >
            <div className="w-7 h-7 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center text-[#00E5FF]">
              <Wallet className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-gray-400 font-medium leading-none">Wallet</p>
              <p className="text-sm font-bold text-[#00E5FF] leading-tight">₹{walletBalance.toLocaleString('en-IN')}</p>
            </div>
            <div className="w-5 h-5 rounded-md bg-[#00E5FF] text-black flex items-center justify-center ml-1">
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
            </div>
          </button>

          {/* Telegram Button */}
          <a
            href="https://t.me"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#0088cc] hover:bg-[#0077b5] text-white px-4 py-2 rounded-xl font-bold text-sm transition-all shadow-md hover:scale-105"
          >
            <Send className="w-4 h-4 fill-white" />
            <span>Join Telegram</span>
          </a>

          {/* Download App Button */}
          <button
            onClick={onOpenDownload}
            className="flex items-center gap-2 bg-gradient-to-r from-[#7C3AED] to-[#00E5FF] hover:opacity-95 text-black px-4 py-2 rounded-xl font-bold text-sm transition-all shadow-glow-purple hover:scale-105"
          >
            <Download className="w-4 h-4 stroke-[2.5]" />
            <span>App</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onOpenWallet}
            className="flex items-center gap-1.5 bg-[#121218] border border-[#00E5FF]/40 text-[#00E5FF] px-2.5 py-1.5 rounded-lg text-xs font-bold"
          >
            <Wallet className="w-3.5 h-3.5" />
            ₹{walletBalance.toLocaleString('en-IN')}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-[#121218] text-gray-300 hover:text-white border border-[#232332]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#121218] border-b border-[#232332] px-4 pt-3 pb-6 space-y-3">
          <div className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-colors ${
                  activeTab === item.id
                    ? 'bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30'
                    : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 grid grid-cols-2 gap-2">
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#0088cc] text-white py-2.5 rounded-xl font-bold text-xs"
            >
              <Send className="w-4 h-4 fill-white" />
              Telegram
            </a>
            <button
              onClick={() => {
                onOpenDownload();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black py-2.5 rounded-xl font-bold text-xs"
            >
              <Download className="w-4 h-4" />
              Download App
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
