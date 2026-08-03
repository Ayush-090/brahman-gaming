import React, { useState } from 'react';
import { 
  Send, 
  Headphones, 
  MessageSquare, 
  Trophy, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  Zap
} from 'lucide-react';
import { FAQS } from '../data/mockData';

export default function CommunitySection() {
  const [openFaq, setOpenFaq] = useState(0);

  const tournaments = [
    { name: "T20 World Cup Mega Fantasy", prize: "₹ 10,00,000", status: "Registration Open", date: "Starts in 2 days" },
    { name: "Champions League Football Clash", prize: "₹ 5,00,000", status: "Live Now", date: "Active Tournament" },
    { name: "IPL Super Predictor League", prize: "₹ 25,00,000", status: "Upcoming", date: "Starts Next Week" }
  ];

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Telegram Community Banner */}
      <div className="glass-card rounded-3xl p-8 border border-[#00E5FF]/40 relative overflow-hidden bg-gradient-to-r from-[#0088cc]/20 via-[#121218] to-[#7C3AED]/20 shadow-2xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#00E5FF] uppercase tracking-wider bg-[#00E5FF]/10 px-3 py-1 rounded-full border border-[#00E5FF]/30 mb-3">
              <Send className="w-3.5 h-3.5" />
              OFFICIAL TELEGRAM COMMUNITY
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Join 100,000+ Members on Telegram
            </h2>
            <p className="text-gray-300 text-sm mt-2 max-w-xl">
              Get instant live match tips, tournament announcements, admin updates, and round-the-clock community chat.
            </p>
          </div>

          <a
            href="https://t.me"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#0088cc] hover:bg-[#0077b5] text-white px-8 py-4 rounded-2xl font-extrabold text-base transition-all duration-300 shadow-glow-cyan hover:scale-105 whitespace-nowrap"
          >
            <Send className="w-5 h-5 fill-white" />
            <span>Join Official Telegram Channel</span>
          </a>
        </div>
      </div>

      {/* Grid: 24x7 Customer Support & Tournament Updates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* 24x7 Customer Support */}
        <div className="glass-card rounded-3xl p-6 border border-[#232332] space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-white">24×7 Customer Support</h3>
              <p className="text-xs text-gray-400">Average response time: &lt; 3 minutes</p>
            </div>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed">
            Our dedicated support team is available 24/7 on Telegram and Live Chat to assist you with deposit queries, instant withdrawal status, or match score tracking.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#121218] hover:bg-[#1A1A24] border border-[#232332] p-3 rounded-xl flex items-center gap-3 transition-colors"
            >
              <MessageSquare className="w-5 h-5 text-[#00E5FF]" />
              <div>
                <p className="text-xs font-bold text-white">Telegram Helpdesk</p>
                <p className="text-[10px] text-gray-400">Instant Live Chat</p>
              </div>
            </a>

            <div className="bg-[#121218] border border-[#232332] p-3 rounded-xl flex items-center gap-3">
              <Zap className="w-5 h-5 text-amber-400" />
              <div>
                <p className="text-xs font-bold text-white">VIP Support Line</p>
                <p className="text-[10px] text-gray-400">Priority Cashouts</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tournament Updates */}
        <div className="glass-card rounded-3xl p-6 border border-[#232332] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">Tournament Updates</h3>
                <p className="text-xs text-gray-400">Compete & win grand prize pools</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {tournaments.map((t, idx) => (
              <div key={idx} className="bg-[#121218] p-3.5 rounded-xl border border-[#232332] flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">{t.name}</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5">{t.date}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-extrabold text-[#00E5FF]">{t.prize}</span>
                  <span className="block text-[9px] text-emerald-400 font-bold bg-emerald-950 px-2 py-0.5 rounded mt-0.5">
                    {t.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* FAQ Accordion */}
      <div className="glass-card rounded-3xl p-8 border border-[#232332]">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h3 className="text-2xl font-extrabold text-white">Frequently Asked Questions</h3>
          <p className="text-xs text-gray-400 mt-1">Everything you need to know about Brahman Gaming</p>
        </div>

        <div className="space-y-3 max-w-3xl mx-auto">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="bg-[#121218] rounded-2xl border border-[#232332] overflow-hidden">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between text-sm font-bold text-white hover:text-[#00E5FF] transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-[#00E5FF]" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-gray-300 leading-relaxed border-t border-white/5 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
