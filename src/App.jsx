import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MatchCenter from './components/MatchCenter';
import MatchDetailModal from './components/MatchDetailModal';
import WalletModal from './components/WalletModal';
import UserDashboard from './components/UserDashboard';
import WhyUs from './components/WhyUs';
import CommunitySection from './components/CommunitySection';
import AppDownloadModal from './components/AppDownloadModal';
import Footer from './components/Footer';

import { INITIAL_MATCHES, INITIAL_TRANSACTIONS } from './data/mockData';

export default function App() {
  const [walletBalance, setWalletBalance] = useState(5480.00);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [matches, setMatches] = useState(INITIAL_MATCHES);
  
  const [activeTab, setActiveTab] = useState('matches'); // matches, dashboard, community
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);

  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Live Score Simulation Interval
  useEffect(() => {
    const interval = setInterval(() => {
      setMatches(prevMatches => {
        return prevMatches.map(m => {
          if (m.id === 'CRIC-001' && m.status === 'live') {
            // Randomly add 1, 2, 4, or 6 runs occasionally
            const runsToAdd = [1, 2, 4, 6][Math.floor(Math.random() * 4)];
            const currentScoreParts = m.team1.score.split('/');
            const currentRuns = parseInt(currentScoreParts[0]) + runsToAdd;
            const wickets = currentScoreParts[1];
            
            return {
              ...m,
              team1: {
                ...m.team1,
                score: `${currentRuns}/${wickets}`,
                overs: (parseFloat(m.team1.overs) + 0.1).toFixed(1)
              },
              summary: `India need ${Math.max(0, 189 - currentRuns)} runs in 15 balls to win`
            };
          }
          return m;
        });
      });
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  const handleDeposit = (amount, method) => {
    setWalletBalance(prev => prev + amount);
    const newTxn = {
      id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
      type: 'deposit',
      amount: amount,
      gateway: method,
      status: 'Success',
      time: 'Just now'
    };
    setTransactions(prev => [newTxn, ...prev]);
    showToast(`Successfully deposited ₹${amount.toLocaleString('en-IN')} via ${method}!`);
  };

  const handleWithdraw = (amount, upiId) => {
    setWalletBalance(prev => prev - amount);
    const newTxn = {
      id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
      type: 'withdrawal',
      amount: amount,
      gateway: upiId,
      status: 'Fast Cashout',
      time: 'Just now'
    };
    setTransactions(prev => [newTxn, ...prev]);
    showToast(`Instant cashout of ₹${amount.toLocaleString('en-IN')} dispatched to ${upiId}!`);
  };

  const scrollToMatches = () => {
    setActiveTab('matches');
    const matchSection = document.getElementById('match-center');
    if (matchSection) {
      matchSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col selection:bg-[#00E5FF] selection:text-black">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#121218] border border-[#00E5FF] text-white px-5 py-3.5 rounded-2xl shadow-glow-cyan flex items-center gap-3 animate-bounce">
          <span className="text-xl">💰</span>
          <div>
            <p className="text-xs font-bold text-[#00E5FF] uppercase">Wallet Notification</p>
            <p className="text-xs font-semibold text-gray-200">{toast.message}</p>
          </div>
        </div>
      )}

      {/* Main Navbar */}
      <Navbar
        walletBalance={walletBalance}
        onOpenWallet={() => setIsWalletOpen(true)}
        onOpenDownload={() => setIsDownloadOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1">
        {activeTab === 'matches' && (
          <>
            <Hero
              onScrollToMatches={scrollToMatches}
              onOpenDownload={() => setIsDownloadOpen(true)}
              liveMatch={matches[0]}
            />

            <MatchCenter
              matches={matches}
              onSelectMatch={(m) => setSelectedMatch(m)}
            />

            <WhyUs />

            <CommunitySection />
          </>
        )}

        {activeTab === 'dashboard' && (
          <UserDashboard
            walletBalance={walletBalance}
            onOpenWallet={() => setIsWalletOpen(true)}
            matches={matches}
          />
        )}

        {activeTab === 'community' && (
          <div className="pt-8">
            <CommunitySection />
            <WhyUs />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        onOpenWallet={() => setIsWalletOpen(true)}
        onOpenDownload={() => setIsDownloadOpen(true)}
        setActiveTab={setActiveTab}
      />

      {/* Modals & Drawers */}
      <MatchDetailModal
        match={selectedMatch}
        onClose={() => setSelectedMatch(null)}
      />

      <WalletModal
        isOpen={isWalletOpen}
        onClose={() => setIsWalletOpen(false)}
        balance={walletBalance}
        onDeposit={handleDeposit}
        onWithdraw={handleWithdraw}
        transactions={transactions}
      />

      <AppDownloadModal
        isOpen={isDownloadOpen}
        onClose={() => setIsDownloadOpen(false)}
      />

    </div>
  );
}
