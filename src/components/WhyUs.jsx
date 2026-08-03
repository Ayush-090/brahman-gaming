import React from 'react';
import { 
  Zap, 
  ShieldCheck, 
  TrendingUp, 
  Smartphone, 
  Target, 
  Moon 
} from 'lucide-react';

export default function WhyUs() {
  const features = [
    {
      icon: Zap,
      title: "⚡ Fast Platform",
      desc: "Sub-second live match updates and zero-lag streaming engine designed for sports lovers.",
      color: "text-[#00E5FF]",
      border: "hover:border-[#00E5FF]/50"
    },
    {
      icon: ShieldCheck,
      title: "🔒 Secure Transactions",
      desc: "256-bit encrypted wallet with instant deposits via Google Pay, PhonePe, Paytm & UPI.",
      color: "text-emerald-400",
      border: "hover:border-emerald-500/50"
    },
    {
      icon: TrendingUp,
      title: "📈 Live Score Updates",
      desc: "Ball-by-ball cricket commentary, live overs, run-rates, and minute-by-minute football stats.",
      color: "text-purple-400",
      border: "hover:border-purple-500/50"
    },
    {
      icon: Smartphone,
      title: "📱 Mobile Friendly",
      desc: "Optimized for ultra-smooth performance on Android & iOS mobile devices with dark gaming aesthetics.",
      color: "text-amber-400",
      border: "hover:border-amber-500/50"
    },
    {
      icon: Target,
      title: "🎯 Modern UI",
      desc: "Glassmorphism design, vibrant electric cyan glow, and intuitive sports match center.",
      color: "text-pink-400",
      border: "hover:border-pink-500/50"
    },
    {
      icon: Moon,
      title: "🌙 Dark Gaming Theme",
      desc: "Eye-friendly sleek #0A0A0A dark mode tailored for late-night sports match viewings.",
      color: "text-blue-400",
      border: "hover:border-blue-500/50"
    }
  ];

  return (
    <section className="py-16 bg-[#0A0A0A] border-t border-b border-[#232332]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#00E5FF] uppercase tracking-widest bg-[#00E5FF]/10 px-3 py-1 rounded-full border border-[#00E5FF]/20 mb-2">
            WHY BRAHMAN GAMING?
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Built for India's <span className="text-gradient-cyan">Passionate Fans</span>
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            Experience the next-generation gaming hub engineered for speed, security, and real-time live updates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`glass-card glass-card-hover rounded-3xl p-6 border border-[#232332] ${item.border} transition-all duration-300 group`}
              >
                <div className="w-12 h-12 rounded-2xl bg-[#121218] border border-[#232332] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="text-lg font-extrabold text-white mb-2">{item.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
