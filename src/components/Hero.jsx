import React from 'react';
import { 
  Send, 
  PlayCircle, 
  Download, 
  Zap, 
  ShieldCheck, 
  TrendingUp, 
  Award, 
  ChevronRight,
  Flame
} from 'lucide-react';

export default function Hero({ onScrollToMatches, onOpenDownload, liveMatch }) {
  return (
    <section className="relative overflow-hidden pt-8 pb-12 md:pt-14 md:pb-20 bg-hero-radial border-b border-[#232332]">
      {/* Background Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-[#7C3AED]/20 to-[#00E5FF]/20 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#121218] border border-[#00E5FF]/30 rounded-full px-4 py-1.5 text-xs font-semibold text-[#00E5FF] mb-6 shadow-glow-cyan">
            <Flame className="w-4 h-4 text-orange-400 animate-bounce" />
            <span>INDIA'S #1 LIVE SPORTS & GAMING NETWORK</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-sans leading-[1.1]">
            BRAHMAN <span className="text-gradient-cyan">GAMING</span>
          </h1>
          <p className="mt-3 text-lg sm:text-2xl font-bold text-gradient-purple">
            India's Premium Sports & Gaming Community
          </p>

          {/* Subheading Bullet Points */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm font-semibold text-gray-300">
            <span className="flex items-center gap-1 bg-[#121218] px-3 py-1.5 rounded-lg border border-[#232332]">
              🏏 Live Match Updates
            </span>
            <span className="flex items-center gap-1 bg-[#121218] px-3 py-1.5 rounded-lg border border-[#232332]">
              ⚽ Cricket & Football
            </span>
            <span className="flex items-center gap-1 bg-[#121218] px-3 py-1.5 rounded-lg border border-[#232332]">
              💰 Secure Wallet
            </span>
            <span className="flex items-center gap-1 bg-[#121218] px-3 py-1.5 rounded-lg border border-[#232332]">
              ⚡ Fast Withdrawals
            </span>
          </div>

          {/* Hero Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Join Telegram */}
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#0088cc] hover:bg-[#0077b5] text-white px-8 py-4 rounded-2xl font-extrabold text-base transition-all duration-300 shadow-lg hover:shadow-glow-cyan hover:scale-105"
            >
              <Send className="w-5 h-5 fill-white" />
              <span>Join Telegram</span>
            </a>

            {/* View Live Matches */}
            <button
              onClick={onScrollToMatches}
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#121218] hover:bg-[#1A1A24] text-white border border-[#00E5FF]/40 px-8 py-4 rounded-2xl font-extrabold text-base transition-all duration-300 hover:border-[#00E5FF] hover:scale-105"
            >
              <PlayCircle className="w-5 h-5 text-[#00E5FF]" />
              <span>View Live Matches</span>
            </button>

            {/* Download App */}
            <button
              onClick={onOpenDownload}
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-[#7C3AED] to-[#00E5FF] hover:opacity-95 text-black px-8 py-4 rounded-2xl font-extrabold text-base transition-all duration-300 shadow-glow-purple hover:scale-105"
            >
              <Download className="w-5 h-5 stroke-[2.5]" />
              <span>Download App</span>
            </button>
          </div>
        </div>

        {/* Live Match Spotlight Card */}
        {liveMatch && (
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="glass-card rounded-2xl p-4 sm:p-6 border border-[#00E5FF]/30 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 bg-gradient-to-l from-[#00E5FF] to-transparent text-black font-extrabold text-[10px] uppercase px-4 py-1 rounded-bl-xl tracking-wider">
                FEATURED MATCH
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                  <span className="text-xs font-bold text-red-400 uppercase tracking-widest">
                    LIVE NOW
                  </span>
                  <span className="text-gray-500">•</span>
                  <span className="text-xs text-gray-400 font-medium">{liveMatch.title}</span>
                </div>
                <span className="text-xs text-[#00E5FF] font-semibold hidden sm:inline">{liveMatch.venue}</span>
              </div>

              {/* Match Teams Grid */}
              <div className="grid grid-cols-3 items-center text-center py-2 bg-[#0A0A0A]/60 rounded-xl px-4 border border-white/5">
                {/* Team 1 */}
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl sm:text-3xl">{liveMatch.team1.flag}</span>
                    <div>
                      <h3 className="font-extrabold text-white text-base sm:text-xl">{liveMatch.team1.name}</h3>
                      <p className="text-xs text-gray-400">{liveMatch.team1.code}</p>
                    </div>
                  </div>
                  <p className="mt-2 text-xl sm:text-3xl font-black text-[#00E5FF]">
                    {liveMatch.team1.score}
                    <span className="text-xs font-normal text-gray-400 ml-1">({liveMatch.team1.overs} ov)</span>
                  </p>
                </div>

                {/* VS Indicator */}
                <div className="flex flex-col items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#00E5FF] text-black font-black flex items-center justify-center text-xs shadow-glow-purple">
                    VS
                  </div>
                  <p className="text-[10px] text-emerald-400 font-bold mt-2 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                    CRR: {liveMatch.crr}
                  </p>
                </div>

                {/* Team 2 */}
                <div className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <div>
                      <h3 className="font-extrabold text-white text-base sm:text-xl">{liveMatch.team2.name}</h3>
                      <p className="text-xs text-gray-400">{liveMatch.team2.code}</p>
                    </div>
                    <span className="text-2xl sm:text-3xl">{liveMatch.team2.flag}</span>
                  </div>
                  <p className="mt-2 text-xl sm:text-3xl font-black text-white">
                    {liveMatch.team2.score}
                    <span className="text-xs font-normal text-gray-400 ml-1">({liveMatch.team2.overs} ov)</span>
                  </p>
                </div>
              </div>

              {/* Status summary & Odds */}
              <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <p className="text-yellow-400 font-bold flex items-center gap-1 bg-yellow-950/40 px-3 py-1 rounded-full border border-yellow-500/20">
                  ⚡ {liveMatch.summary}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">Match Odds:</span>
                  <span className="bg-[#1A1A24] text-[#00E5FF] px-2.5 py-1 rounded font-bold">{liveMatch.team1.code} {liveMatch.odds.team1}</span>
                  <span className="bg-[#1A1A24] text-purple-400 px-2.5 py-1 rounded font-bold">{liveMatch.team2.code} {liveMatch.odds.team2}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Highlights Bar */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-4 rounded-xl text-center border border-[#232332]">
            <Zap className="w-6 h-6 text-[#00E5FF] mx-auto mb-1" />
            <h4 className="text-xl font-black text-white">Instant</h4>
            <p className="text-xs text-gray-400">Withdrawals in &lt; 2 Mins</p>
          </div>
          <div className="glass-card p-4 rounded-xl text-center border border-[#232332]">
            <ShieldCheck className="w-6 h-6 text-emerald-400 mx-auto mb-1" />
            <h4 className="text-xl font-black text-white">100% Secure</h4>
            <p className="text-xs text-gray-400">256-bit Encrypted Wallet</p>
          </div>
          <div className="glass-card p-4 rounded-xl text-center border border-[#232332]">
            <TrendingUp className="w-6 h-6 text-purple-400 mx-auto mb-1" />
            <h4 className="text-xl font-black text-white">Live Scores</h4>
            <p className="text-xs text-gray-400">Cricket & Football Feeds</p>
          </div>
          <div className="glass-card p-4 rounded-xl text-center border border-[#232332]">
            <Award className="w-6 h-6 text-yellow-400 mx-auto mb-1" />
            <h4 className="text-xl font-black text-white">100K+ Users</h4>
            <p className="text-xs text-gray-400">Active Telegram Community</p>
          </div>
        </div>
      </div>
    </section>
  );
}
