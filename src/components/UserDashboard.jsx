import React, { useState } from 'react';
import { 
  User, 
  Wallet, 
  Share2, 
  Copy, 
  Check, 
  Bell, 
  Trophy, 
  ShieldCheck, 
  Award, 
  ChevronRight,
  Sparkles,
  Users
} from 'lucide-react';

export default function UserDashboard({ walletBalance, onOpenWallet, matches }) {
  const [copied, setCopied] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState('referral'); // referral, matches, alerts

  const referralLink = "https://brahmangaming.com/ref/BG98421";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const myMatches = matches.slice(0, 2);

  const notifications = [
    { title: "Withdrawal Successful", desc: "₹1,500 credited to your UPI ID", time: "2 hours ago", type: "success" },
    { title: "Match Started", desc: "IND vs AUS T20 match is now LIVE", time: "3 hours ago", type: "info" },
    { title: "Referral Bonus Credited", desc: "₹500 added to wallet from Rahul's signup", time: "1 day ago", type: "reward" }
  ];

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-[#00E5FF] uppercase tracking-widest bg-[#00E5FF]/10 px-3 py-1 rounded-full border border-[#00E5FF]/20 mb-2">
          <User className="w-3.5 h-3.5" />
          USER DASHBOARD
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
          My <span className="text-gradient-purple">Account & Earnings</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: User Profile Card */}
        <div className="space-y-6">
          <div className="glass-card rounded-3xl p-6 border border-[#232332] text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-l from-[#7C3AED] to-transparent text-white font-extrabold text-[10px] uppercase px-4 py-1 rounded-bl-xl">
              VIP LEVEL 3
            </div>

            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#00E5FF] to-[#7C3AED] p-1 mx-auto mb-4 shadow-glow-purple">
              <div className="w-full h-full bg-[#0A0A0A] rounded-full flex items-center justify-center text-3xl font-black">
                🏏
              </div>
            </div>

            <h3 className="text-xl font-extrabold text-white">Aditya Sharma</h3>
            <p className="text-xs text-gray-400 font-mono">User ID: BG-884920</p>
            
            <div className="mt-4 flex items-center justify-center gap-2 text-xs font-bold text-emerald-400 bg-emerald-950/40 py-1.5 px-3 rounded-full border border-emerald-500/20">
              <ShieldCheck className="w-4 h-4" />
              <span>KYC Verified Member</span>
            </div>

            <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-2 gap-4 text-center">
              <div className="bg-[#121218] p-3 rounded-xl border border-[#232332]">
                <p className="text-[10px] text-gray-400 uppercase font-semibold">Wallet</p>
                <p className="text-base font-extrabold text-[#00E5FF] font-mono mt-0.5">
                  ₹{walletBalance.toLocaleString('en-IN')}
                </p>
              </div>

              <div className="bg-[#121218] p-3 rounded-xl border border-[#232332]">
                <p className="text-[10px] text-gray-400 uppercase font-semibold">Referral Bonus</p>
                <p className="text-base font-extrabold text-purple-400 font-mono mt-0.5">
                  ₹3,450
                </p>
              </div>
            </div>

            <button
              onClick={onOpenWallet}
              className="mt-6 w-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black font-extrabold text-xs py-3 rounded-xl shadow-glow-cyan hover:opacity-95 transition-all"
            >
              Open Secure Wallet
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Tabs */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Sub Navigation */}
          <div className="flex items-center gap-2 bg-[#121218] p-1.5 rounded-2xl border border-[#232332]">
            <button
              onClick={() => setActiveSubTab('referral')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                activeSubTab === 'referral'
                  ? 'bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black shadow-glow-cyan'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Share2 className="w-4 h-4" />
              Referral Earnings
            </button>

            <button
              onClick={() => setActiveSubTab('matches')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                activeSubTab === 'matches'
                  ? 'bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black shadow-glow-cyan'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Trophy className="w-4 h-4" />
              My Tracked Matches ({myMatches.length})
            </button>

            <button
              onClick={() => setActiveSubTab('alerts')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                activeSubTab === 'alerts'
                  ? 'bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black shadow-glow-cyan'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Bell className="w-4 h-4" />
              Notifications ({notifications.length})
            </button>
          </div>

          {/* TAB 1: REFERRAL EARNINGS */}
          {activeSubTab === 'referral' && (
            <div className="glass-card rounded-3xl p-6 border border-[#232332] space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-white">Invite & Earn Program</h3>
                  <p className="text-xs text-gray-400">Earn ₹500 instant wallet bonus for every friend who joins.</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-400">
                  <Users className="w-6 h-6" />
                </div>
              </div>

              {/* Referral Link Box */}
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-2">
                  Your Unique Referral Link
                </label>
                <div className="flex items-center gap-2 bg-[#0A0A0A] p-2.5 rounded-xl border border-[#232332]">
                  <input
                    type="text"
                    readOnly
                    value={referralLink}
                    className="bg-transparent flex-1 font-mono text-xs text-[#00E5FF] outline-none"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="flex items-center gap-1.5 bg-[#00E5FF] text-black font-extrabold text-xs px-4 py-2 rounded-lg hover:opacity-90 transition-all shadow-glow-cyan"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Stats Breakdown */}
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="bg-[#121218] p-4 rounded-xl border border-[#232332]">
                  <p className="text-[10px] text-gray-400 uppercase font-semibold">Total Friends</p>
                  <p className="text-2xl font-black text-white mt-1">18 Users</p>
                </div>
                <div className="bg-[#121218] p-4 rounded-xl border border-[#232332]">
                  <p className="text-[10px] text-gray-400 uppercase font-semibold">Total Earned</p>
                  <p className="text-2xl font-black text-emerald-400 mt-1 font-mono">₹3,450</p>
                </div>
                <div className="bg-[#121218] p-4 rounded-xl border border-[#232332]">
                  <p className="text-[10px] text-gray-400 uppercase font-semibold">Pending Rewards</p>
                  <p className="text-2xl font-black text-yellow-400 mt-1 font-mono">₹500</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MY TRACKED MATCHES */}
          {activeSubTab === 'matches' && (
            <div className="glass-card rounded-3xl p-6 border border-[#232332] space-y-4">
              <h3 className="text-xl font-extrabold text-white">Bookmarked Matches</h3>
              <div className="space-y-3">
                {myMatches.map((match) => (
                  <div key={match.id} className="bg-[#121218] p-4 rounded-xl border border-[#232332] flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-[#00E5FF] uppercase">{match.team1.code} vs {match.team2.code}</span>
                        <span className="text-[10px] text-red-400 bg-red-950 px-2 py-0.5 rounded font-bold">LIVE</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{match.summary}</p>
                    </div>
                    <span className="text-sm font-mono font-bold text-white">{match.team1.score}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ALERTS */}
          {activeSubTab === 'alerts' && (
            <div className="glass-card rounded-3xl p-6 border border-[#232332] space-y-3">
              <h3 className="text-xl font-extrabold text-white">System Notifications</h3>
              {notifications.map((n, idx) => (
                <div key={idx} className="bg-[#121218] p-3.5 rounded-xl border border-[#232332] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="w-4 h-4 text-[#00E5FF]" />
                    <div>
                      <h4 className="text-xs font-bold text-white">{n.title}</h4>
                      <p className="text-[11px] text-gray-400">{n.desc}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-gray-500">{n.time}</span>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
