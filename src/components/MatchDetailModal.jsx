import React, { useState } from 'react';
import { 
  X, 
  Trophy, 
  Activity, 
  MapPin, 
  Clock, 
  TrendingUp, 
  ShieldCheck, 
  Share2,
  RefreshCw,
  Flame
} from 'lucide-react';

export default function MatchDetailModal({ match, onClose }) {
  const [activeTab, setActiveTab] = useState('commentary'); // commentary, stats, squad

  if (!match) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl glass-card rounded-3xl border border-[#00E5FF]/40 shadow-2xl overflow-hidden my-8">
        
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-[#121218] via-[#1A1A24] to-[#121218] px-6 py-4 border-b border-[#232332] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{match.sport === 'cricket' ? '🏏' : '⚽'}</span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#00E5FF] uppercase tracking-wider">
                  MATCH DETAILS
                </span>
                <span className="text-gray-500">•</span>
                <span className="text-xs text-gray-400 font-mono">ID: {match.id}</span>
              </div>
              <h3 className="text-lg font-extrabold text-white">{match.title}</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Score Spotlight Banner */}
        <div className="bg-gradient-to-br from-[#0A0A0A] via-[#121218] to-[#0A0A0A] p-6 border-b border-[#232332]">
          <div className="flex items-center justify-between mb-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#00E5FF]" />
              {match.venue}
            </span>
            <span className="flex items-center gap-1 text-emerald-400 font-semibold">
              <RefreshCw className="w-3 h-3 animate-spin" />
              Live Updating
            </span>
          </div>

          <div className="grid grid-cols-3 items-center text-center">
            {/* Team 1 */}
            <div className="text-left">
              <div className="flex items-center gap-2">
                <span className="text-3xl">{match.team1.flag}</span>
                <div>
                  <h4 className="font-black text-xl text-white">{match.team1.name}</h4>
                  <p className="text-xs text-gray-400 font-mono">{match.team1.code}</p>
                </div>
              </div>
              <p className="text-2xl sm:text-4xl font-black text-[#00E5FF] mt-2 font-mono">
                {match.team1.score}
              </p>
              {match.team1.overs !== '-' && (
                <p className="text-xs text-gray-400 font-semibold">Overs: {match.team1.overs}</p>
              )}
            </div>

            {/* VS Status */}
            <div className="flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#00E5FF] text-black font-extrabold flex items-center justify-center text-sm shadow-glow-cyan">
                VS
              </div>
              {match.status === 'live' && (
                <span className="mt-2 text-[10px] font-extrabold text-red-400 bg-red-950/60 px-3 py-1 rounded-full border border-red-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                  LIVE NOW
                </span>
              )}
            </div>

            {/* Team 2 */}
            <div className="text-right">
              <div className="flex items-center justify-end gap-2">
                <div>
                  <h4 className="font-black text-xl text-white">{match.team2.name}</h4>
                  <p className="text-xs text-gray-400 font-mono">{match.team2.code}</p>
                </div>
                <span className="text-3xl">{match.team2.flag}</span>
              </div>
              <p className="text-2xl sm:text-4xl font-black text-white mt-2 font-mono">
                {match.team2.score}
              </p>
              {match.team2.overs !== '-' && (
                <p className="text-xs text-gray-400 font-semibold">Overs: {match.team2.overs}</p>
              )}
            </div>
          </div>

          <div className="mt-4 bg-[#0A0A0A] p-3 rounded-xl border border-white/5 text-center text-xs text-yellow-400 font-bold">
            ⚡ {match.summary}
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-[#232332] bg-[#121218]">
          <button
            onClick={() => setActiveTab('commentary')}
            className={`flex-1 py-3 text-xs font-bold transition-colors ${
              activeTab === 'commentary'
                ? 'text-[#00E5FF] border-b-2 border-[#00E5FF] bg-white/5'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            💬 Live Commentary & Feed
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`flex-1 py-3 text-xs font-bold transition-colors ${
              activeTab === 'stats'
                ? 'text-[#00E5FF] border-b-2 border-[#00E5FF] bg-white/5'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            📊 Scorecard & Player Stats
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6 max-h-[350px] overflow-y-auto space-y-4">
          {activeTab === 'commentary' && (
            <div className="space-y-3">
              {match.commentary && match.commentary.length > 0 ? (
                match.commentary.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="p-3 rounded-xl bg-[#121218] border border-[#232332] flex items-start gap-3 text-xs"
                  >
                    <span className="font-extrabold text-[#00E5FF] bg-[#00E5FF]/10 px-2.5 py-1 rounded-md font-mono">
                      {item.over}
                    </span>
                    <div className="flex-1">
                      <p className="text-gray-200 font-medium">{item.text}</p>
                    </div>
                    {item.type === 'six' && (
                      <span className="bg-purple-950 text-purple-400 border border-purple-500/40 text-[10px] font-black px-2 py-0.5 rounded">
                        6 RUNS
                      </span>
                    )}
                    {item.type === 'four' && (
                      <span className="bg-blue-950 text-blue-400 border border-blue-500/40 text-[10px] font-black px-2 py-0.5 rounded">
                        4 RUNS
                      </span>
                    )}
                    {item.type === 'goal' && (
                      <span className="bg-emerald-950 text-emerald-400 border border-emerald-500/40 text-[10px] font-black px-2 py-0.5 rounded">
                        ⚽ GOAL
                      </span>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center text-gray-400 text-xs py-8">
                  Commentary stream initializing for this match...
                </div>
              )}
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="space-y-4">
              {match.sport === 'cricket' && match.batsmen && (
                <div>
                  <h5 className="text-xs font-extrabold text-[#00E5FF] uppercase mb-2">Batting Performers</h5>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#121218] text-gray-400">
                        <tr>
                          <th className="p-2">Batsman</th>
                          <th className="p-2">Runs</th>
                          <th className="p-2">Balls</th>
                          <th className="p-2">4s / 6s</th>
                          <th className="p-2">S/R</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {match.batsmen.map((b, idx) => (
                          <tr key={idx} className={b.isStriker ? 'text-[#00E5FF] font-bold' : 'text-gray-300'}>
                            <td className="p-2 flex items-center gap-1">
                              {b.name} {b.isStriker && '🏏'}
                            </td>
                            <td className="p-2 font-mono font-bold">{b.runs}</td>
                            <td className="p-2 font-mono">{b.balls}</td>
                            <td className="p-2">{b.fours} / {b.sixes}</td>
                            <td className="p-2 font-mono">{b.strikeRate}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {match.stats && (
                <div className="bg-[#121218] p-4 rounded-xl border border-[#232332] space-y-2 text-xs">
                  <h5 className="font-extrabold text-white">Match Probability & Boundaries</h5>
                  <p className="text-gray-300">Boundaries: <span className="text-[#00E5FF]">{match.stats.team1Boundaries}</span></p>
                  <p className="text-gray-300">Win Probability: <span className="text-emerald-400 font-bold">{match.stats.winProbability}</span></p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-[#121218] p-4 border-t border-[#232332] flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>Odds:</span>
            <span className="bg-[#0A0A0A] px-2.5 py-1 rounded text-[#00E5FF] font-mono font-bold">
              {match.team1.code}: {match.odds.team1}
            </span>
            <span className="bg-[#0A0A0A] px-2.5 py-1 rounded text-purple-400 font-mono font-bold">
              {match.team2.code}: {match.odds.team2}
            </span>
          </div>

          <button
            onClick={onClose}
            className="bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black px-6 py-2 rounded-xl font-bold text-xs shadow-glow-cyan"
          >
            Close Match Center
          </button>
        </div>

      </div>
    </div>
  );
}
