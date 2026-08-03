import React, { useState } from 'react';
import { 
  X, 
  Wallet, 
  ArrowDownLeft, 
  ArrowUpRight, 
  History, 
  ShieldCheck, 
  QrCode, 
  CheckCircle2, 
  Zap, 
  AlertCircle,
  CreditCard,
  Building2,
  Smartphone
} from 'lucide-react';

export default function WalletModal({ 
  isOpen, 
  onClose, 
  balance, 
  onDeposit, 
  onWithdraw, 
  transactions 
}) {
  const [activeTab, setActiveTab] = useState('deposit'); // deposit, withdraw, history
  
  // Deposit State
  const [depositAmount, setDepositAmount] = useState('500');
  const [selectedMethod, setSelectedMethod] = useState('UPI');
  const [isProcessingDeposit, setIsProcessingDeposit] = useState(false);

  // Withdraw State
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [upiId, setUpiId] = useState('');
  const [isProcessingWithdraw, setIsProcessingWithdraw] = useState(false);
  const [withdrawSuccessMsg, setWithdrawSuccessMsg] = useState('');

  if (!isOpen) return null;

  const presetAmounts = [100, 500, 1000, 2000, 5000];

  const handleDepositSubmit = (e) => {
    e.preventDefault();
    const amt = parseFloat(depositAmount);
    if (isNaN(amt) || amt <= 0) return;

    setIsProcessingDeposit(true);
    setTimeout(() => {
      onDeposit(amt, selectedMethod);
      setIsProcessingDeposit(false);
      onClose();
    }, 1200);
  };

  const handleWithdrawSubmit = (e) => {
    e.preventDefault();
    const amt = parseFloat(withdrawAmount);
    if (isNaN(amt) || amt <= 0 || amt > balance) return;
    if (!upiId) return;

    setIsProcessingWithdraw(true);
    setTimeout(() => {
      onWithdraw(amt, upiId);
      setIsProcessingWithdraw(false);
      setWithdrawSuccessMsg(`₹${amt} withdrawn instantly to ${upiId}!`);
      setTimeout(() => {
        setWithdrawSuccessMsg('');
        onClose();
      }, 1500);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl glass-card rounded-3xl border border-[#00E5FF]/40 shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#121218] via-[#1A1A24] to-[#121218] px-6 py-5 border-b border-[#232332] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white">Brahman Gaming Wallet</h3>
              <p className="text-xs text-gray-400">256-Bit Encrypted Secure Payments</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Balance Banner */}
        <div className="bg-gradient-to-r from-[#7C3AED]/20 via-[#121218] to-[#00E5FF]/20 p-6 border-b border-[#232332] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Available Balance</p>
            <h2 className="text-3xl sm:text-4xl font-black text-white font-mono mt-1">
              ₹ {balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </h2>
          </div>

          <div className="flex items-center gap-2 bg-[#0A0A0A]/80 px-4 py-2 rounded-xl border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Instant Cashout Enabled</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#232332] bg-[#121218]">
          <button
            onClick={() => setActiveTab('deposit')}
            className={`flex-1 py-3 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'deposit'
                ? 'text-[#00E5FF] border-b-2 border-[#00E5FF] bg-white/5'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <ArrowDownLeft className="w-4 h-4 text-emerald-400" />
            Deposit Funds
          </button>

          <button
            onClick={() => setActiveTab('withdraw')}
            className={`flex-1 py-3 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'withdraw'
                ? 'text-[#00E5FF] border-b-2 border-[#00E5FF] bg-white/5'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <ArrowUpRight className="w-4 h-4 text-[#00E5FF]" />
            Fast Withdrawals
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-3 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'history'
                ? 'text-[#00E5FF] border-b-2 border-[#00E5FF] bg-white/5'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <History className="w-4 h-4 text-purple-400" />
            History ({transactions.length})
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {/* DEPOSIT TAB */}
          {activeTab === 'deposit' && (
            <form onSubmit={handleDepositSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-2">
                  Select Deposit Preset (₹)
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {presetAmounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setDepositAmount(amt.toString())}
                      className={`py-2.5 rounded-xl font-mono text-sm font-extrabold transition-all border ${
                        depositAmount === amt.toString()
                          ? 'bg-[#00E5FF] text-black border-[#00E5FF] shadow-glow-cyan'
                          : 'bg-[#121218] text-white border-[#232332] hover:border-gray-500'
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-2">
                  Or Enter Custom Amount (₹)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">₹</span>
                  <input
                    type="number"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    placeholder="Enter deposit amount"
                    min="50"
                    required
                    className="w-full bg-[#121218] border border-[#232332] focus:border-[#00E5FF] rounded-xl pl-9 pr-4 py-3 text-white font-mono font-bold text-lg outline-none"
                  />
                </div>
              </div>

              {/* Payment Gateways */}
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-2">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'UPI', label: 'UPI / PhonePe', icon: Smartphone },
                    { id: 'GPay', label: 'Google Pay', icon: Zap },
                    { id: 'Paytm', label: 'Paytm / QR', icon: QrCode },
                  ].map((method) => {
                    const Icon = method.icon;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setSelectedMethod(method.id)}
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                          selectedMethod === method.id
                            ? 'bg-[#7C3AED]/20 border-[#7C3AED] text-white shadow-glow-purple'
                            : 'bg-[#121218] border-[#232332] text-gray-400 hover:text-white'
                        }`}
                      >
                        <Icon className="w-5 h-5 text-[#00E5FF]" />
                        <span className="text-xs font-bold">{method.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit Deposit Button */}
              <button
                type="submit"
                disabled={isProcessingDeposit}
                className="w-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black font-extrabold text-base py-4 rounded-xl shadow-glow-cyan hover:opacity-95 transition-all flex items-center justify-center gap-2"
              >
                {isProcessingDeposit ? (
                  <>
                    <Zap className="w-5 h-5 animate-spin" />
                    <span>Processing Payment...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Proceed to Deposit ₹{depositAmount || '0'}</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* WITHDRAW TAB */}
          {activeTab === 'withdraw' && (
            <form onSubmit={handleWithdrawSubmit} className="space-y-5">
              {withdrawSuccessMsg ? (
                <div className="bg-emerald-950/80 border border-emerald-500 text-emerald-300 p-4 rounded-xl text-center font-bold text-sm">
                  {withdrawSuccessMsg}
                </div>
              ) : null}

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-2">
                  Withdrawal Amount (₹)
                </label>
                <input
                  type="number"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  placeholder="Enter withdrawal amount"
                  max={balance}
                  min="100"
                  required
                  className="w-full bg-[#121218] border border-[#232332] focus:border-[#00E5FF] rounded-xl px-4 py-3 text-white font-mono font-bold text-lg outline-none"
                />
                <p className="text-[11px] text-gray-400 mt-1 flex justify-between">
                  <span>Minimum: ₹100</span>
                  <span>Available: ₹{balance.toLocaleString('en-IN')}</span>
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-2">
                  Enter Your UPI ID / VPA Address
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="e.g. mobile@ybl / name@paytm / 9876543210@upi"
                  required
                  className="w-full bg-[#121218] border border-[#232332] focus:border-[#00E5FF] rounded-xl px-4 py-3 text-white font-mono text-sm outline-none"
                />
              </div>

              <div className="bg-[#121218] p-3 rounded-xl border border-[#232332] text-xs text-gray-300 space-y-1">
                <p className="font-bold text-[#00E5FF]">⚡ Instant Cashout Guarantee</p>
                <p className="text-gray-400">Funds are dispatched automatically to your linked UPI handle in 60 to 120 seconds.</p>
              </div>

              <button
                type="submit"
                disabled={isProcessingWithdraw || parseFloat(withdrawAmount) > balance}
                className="w-full bg-gradient-to-r from-[#7C3AED] to-[#00E5FF] text-black font-extrabold text-base py-4 rounded-xl shadow-glow-purple hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isProcessingWithdraw ? (
                  <>
                    <Zap className="w-5 h-5 animate-spin" />
                    <span>Processing Instant Payout...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    <span>Request Instant Withdrawal</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* HISTORY TAB */}
          {activeTab === 'history' && (
            <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
              {transactions.length === 0 ? (
                <div className="text-center py-8 text-gray-400 text-xs">No transactions recorded yet.</div>
              ) : (
                transactions.map((txn) => (
                  <div
                    key={txn.id}
                    className="bg-[#121218] p-3.5 rounded-xl border border-[#232332] flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                        txn.type === 'deposit'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                          : txn.type === 'withdrawal'
                          ? 'bg-red-950 text-red-400 border border-red-500/30'
                          : 'bg-purple-950 text-purple-400 border border-purple-500/30'
                      }`}>
                        {txn.type === 'deposit' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-white text-xs uppercase">{txn.type}</span>
                          <span className="text-[10px] text-gray-500 font-mono">({txn.gateway})</span>
                        </div>
                        <p className="text-[10px] text-gray-400">{txn.time}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className={`font-mono font-extrabold text-sm ${
                        txn.type === 'deposit' ? 'text-emerald-400' : 'text-red-400'
                      }`}>
                        {txn.type === 'deposit' ? '+' : '-'}₹{txn.amount.toLocaleString('en-IN')}
                      </p>
                      <span className="text-[10px] font-bold text-[#00E5FF] bg-[#00E5FF]/10 px-2 py-0.5 rounded">
                        {txn.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
