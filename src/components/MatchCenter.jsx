import React, { useState } from 'react';
import { 
  Trophy, 
  Activity, 
  Calendar, 
  CheckCircle, 
  ChevronRight, 
  Eye, 
  Flame,
  Radio,
  Zap
} from 'lucide-react';

export default function MatchCenter({ matches, onSelectMatch }) {
  const [sportFilter, setSportFilter] = useState('all'); // all, cricket, football
  const [statusFilter, setStatusFilter] = useState('live'); // live, upcoming, completed

  const filteredMatches = matches.filter(match => {
    const matchSport = sportFilter === 'all' || match.sport === sportFilter;
    const matchStatus = statusFilter === 'all' || match.status === statusFilter;
    return matchSport && matchStatus;
  });

  return (
    <section id="match-center" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#00E5FF] uppercase tracking-widest bg-[#00E5FF]/10 px-3 py-1 rounded-full border border-[#00E5FF]/20 mb-2">
            <Radio className="w-3.5 h-3.5 animate-pulse text-red-500" />
            MATCH CENTER
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Live Sports <span className="text-gradient-cyan">& Fixtures</span>
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Real-time Cricket ball-by-ball commentary & Football live stats.
          </p>
        </div>

        {/* Sport Filters */}
        <div className="flex items-center gap-2 bg-[#121218] p-1.5 rounded-2xl border border-[#232332]">
          <button
            onClick={() => setSportFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              sportFilter === 'all'
                ? 'bg-[#00E5FF] text-black shadow-glow-cyan'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            🔥 All Sports
          </button>
          <button
            onClick={() => setSportFilter('cricket')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              sportFilter === 'cricket'
                ? 'bg-[#00E5FF] text-black shadow-glow-cyan'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            🏏 Cricket
          </button>
          <button
            onClick={() => setSportFilter('football')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              sportFilter === 'football'
                ? 'bg-[#00E5FF] text-black shadow-glow-cyan'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            ⚽ Football
          </button>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-3 border-b border-[#232332] pb-4 mb-8 overflow-x-auto">
        <button
          onClick={() => setStatusFilter('live')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
            statusFilter === 'live'
              ? 'bg-red-500/10 text-red-400 border border-red-500/30'
              : 'text-gray-400 hover:text-white hover:bg-[#121218]'
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
          🔴 Live Matches ({matches.filter(m => m.status === 'live').length})
        </button>

        <button
          onClick={() => setStatusFilter('upcoming')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
            statusFilter === 'upcoming'
              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
              : 'text-gray-400 hover:text-white hover:bg-[#121218]'
          }`}
        >
          <Calendar className="w-4 h-4 text-amber-400" />
          📅 Upcoming Fixtures ({matches.filter(m => m.status === 'upcoming').length})
        </button>

        <button
          onClick={() => setStatusFilter('completed')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
            statusFilter === 'completed'
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
              : 'text-gray-400 hover:text-white hover:bg-[#121218]'
          }`}
        >
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          📊 Completed Results ({matches.filter(m => m.status === 'completed').length})
        </button>

        <button
          onClick={() => setStatusFilter('all')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
            statusFilter === 'all'
              ? 'bg-[#7C3AED]/20 text-[#7C3AED] border border-[#7C3AED]/40'
              : 'text-gray-400 hover:text-white hover:bg-[#121218]'
          }`}
        >
          🏆 All Fixtures
        </button>
      </div>

      {/* Matches Grid */}
      {filteredMatches.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center border border-[#232332] max-w-lg mx-auto">
          <Trophy className="w-12 h-12 text-gray-500 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-white">No Matches Found</h3>
          <p className="text-gray-400 text-xs mt-1">Try switching sport or status filters above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMatches.map((match) => (
            <div
              key={match.id}
              onClick={() => onSelectMatch(match)}
              className="glass-card glass-card-hover rounded-2xl p-5 border border-[#232332] flex flex-col justify-between cursor-pointer group"
            >
              <div>
                {/* Match Header */}
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-[#121218] px-2.5 py-1 rounded-md text-gray-300 font-bold uppercase border border-[#232332]">
                      {match.sport === 'cricket' ? '🏏 Cricket' : '⚽ Football'}
                    </span>
                    {match.status === 'live' && (
                      <span className="flex items-center gap-1 bg-red-950/60 text-red-400 border border-red-500/30 text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                        LIVE
                      </span>
                    )}
                    {match.status === 'upcoming' && (
                      <span className="bg-amber-950/60 text-amber-400 border border-amber-500/30 text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase">
                        UPCOMING
                      </span>
                    )}
                    {match.status === 'completed' && (
                      <span className="bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase">
                        FINISHED
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono">ID: {match.id}</span>
                </div>

                {/* Match Title */}
                <p className="text-xs font-semibold text-gray-400 mt-2 line-clamp-1">{match.title}</p>

                {/* Teams & Scores */}
                <div className="py-4 space-y-3">
                  {/* Team 1 */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{match.team1.flag}</span>
                      <span className="font-extrabold text-white text-base group-hover:text-[#00E5FF] transition-colors">
                        {match.team1.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-black text-lg text-white font-mono">{match.team1.score}</span>
                      {match.team1.overs !== '-' && (
                        <span className="text-[10px] text-gray-400 ml-1">({match.team1.overs})</span>
                      )}
                    </div>
                  </div>

                  {/* Team 2 */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{match.team2.flag}</span>
                      <span className="font-extrabold text-white text-base group-hover:text-[#00E5FF] transition-colors">
                        {match.team2.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-black text-lg text-white font-mono">{match.team2.score}</span>
                      {match.team2.overs !== '-' && (
                        <span className="text-[10px] text-gray-400 ml-1">({match.team2.overs})</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Summary / Status */}
                <div className="bg-[#0A0A0A]/80 p-2.5 rounded-xl border border-white/5 text-xs text-gray-300 font-medium">
                  {match.summary}
                </div>
              </div>

              {/* Footer CTA */}
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                  <span>Odds:</span>
                  <span className="text-[#00E5FF]">{match.team1.code} {match.odds.team1}</span>
                  <span>|</span>
                  <span className="text-purple-400">{match.team2.code} {match.odds.team2}</span>
                </div>

                <div className="flex items-center gap-1 text-xs font-bold text-[#00E5FF] group-hover:translate-x-1 transition-transform">
                  <span>Match Details</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
