import React, { useState } from 'react';
import { PortfolioPosition, Transaction, UserProfile, PublicFigure } from '../types';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  Building,
  TrendingUp,
  TrendingDown,
  History,
  CheckCircle,
  Plus,
  Minus,
  X,
  Crown,
  Sparkles,
} from 'lucide-react';

interface WalletPageProps {
  userProfile: UserProfile;
  portfolio: PortfolioPosition[];
  transactions: Transaction[];
  onOpenTrade: (figure: PublicFigure) => void;
  figures: PublicFigure[];
  onDeposit: (amount: number) => void;
  onWithdraw: (amount: number) => void;
}

export const WalletPage: React.FC<WalletPageProps> = ({
  userProfile,
  portfolio,
  transactions,
  onOpenTrade,
  figures,
  onDeposit,
  onWithdraw,
}) => {
  // Total Holdings Value
  const totalHoldingsValue = portfolio.reduce((acc, pos) => acc + pos.totalValue, 0);
  const totalNetWorth = userProfile.popCurrencyBalance + totalHoldingsValue;
  const totalUnrealizedPnL = portfolio.reduce((acc, pos) => acc + pos.pnl, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8 bg-[#11070D] text-[#FFFAF1]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#7C1D5C]/40 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-[#F5C451]" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#FFFAF1] tracking-tight">
              Hollywood Vault & Holdings
            </h1>
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-[#7C1D5C]/50 text-[#F5C451] border border-[#D4AF37]/40">
              POP Settlement Layer
            </span>
          </div>
          <p className="text-xs text-[#FFFAF1]/70 mt-1 max-w-xl">
            Real-time custody of your public figure equities and liquid POP currency balances.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFundModal('deposit')}
            className="px-4 py-2.5 text-xs font-bold btn-hollywood-primary rounded-xl flex items-center gap-1.5 shadow-lg"
          >
            <Plus className="w-4 h-4 text-[#F5C451]" />
            <span>Deposit Funds</span>
          </button>
          <button
            onClick={() => setShowFundModal('withdraw')}
            className="px-4 py-2.5 text-xs font-semibold bg-[#1A0D17] hover:bg-[#7C1D5C]/40 text-[#FFFAF1] border border-[#7C1D5C]/50 rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Minus className="w-4 h-4 text-[#FFFAF1]/60" />
            <span>Withdraw</span>
          </button>
        </div>
      </div>

      {/* 3 Metric Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Assets in POP Currency */}
        <div className="p-6 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 space-y-2 shadow-xl">
          <div className="text-xs text-[#D4AF37] font-mono uppercase tracking-wider">
            Total Hollywood Portfolio Net Worth
          </div>
          <div className="text-3xl font-extrabold font-mono text-[#FFFAF1]">
            Ᵽ {totalNetWorth.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="text-xs text-[#FFFAF1]/60">
            Combined cash vault & equity holdings
          </div>
        </div>

        {/* Liquid POP Balance */}
        <div className="p-6 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 space-y-2 shadow-xl">
          <div className="text-xs text-[#D4AF37] font-mono uppercase tracking-wider">
            Available Liquid POP Balance
          </div>
          <div className="text-3xl font-extrabold font-mono text-[#F5C451]">
            Ᵽ {userProfile.popCurrencyBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="text-xs text-[#2DD4BF] font-mono font-semibold">
            Settled funds available for immediate execution
          </div>
        </div>

        {/* Total Unrealized P&L */}
        <div className="p-6 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 space-y-2 shadow-xl">
          <div className="text-xs text-[#D4AF37] font-mono uppercase tracking-wider">
            Unrealized Portfolio P&L
          </div>
          <div
            className={`text-3xl font-extrabold font-mono ${
              totalUnrealizedPnL >= 0 ? 'text-[#2DD4BF]' : 'text-[#FF6B6B]'
            }`}
          >
            {totalUnrealizedPnL >= 0 ? '+' : ''}Ᵽ{' '}
            {totalUnrealizedPnL.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="text-xs text-[#FFFAF1]/60 font-mono">
            Active valuation across all held figures
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#D4AF37]/40 bg-[#1A0D17] p-5 text-sm text-[#FFFAF1]/80">Simulation only: your Ᵽ125,000 welcome credits are virtual. Deposits, withdrawals and linked banks are not supported.</div>
      {portfolio.length > 0 && <section className="rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 p-4 sm:p-6 space-y-3">
        <h2 className="text-base font-bold text-[#F5C451]">Your Holdings · What-if Projections</h2>
        <p className="text-xs text-[#FFFAF1]/60">Hypothetical seven-day values using fixed daily changes of -0.4%, 0%, or +0.4%. These are not forecasts or financial advice.</p>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">{portfolio.map(position=><div key={position.figureId} className="bg-[#11070D] border border-[#7C1D5C]/40 p-3 rounded-xl space-y-2">
          <p className="font-semibold text-sm">{position.name} · {position.shares} shares</p>
          <p className="text-xs text-[#D4AF37]">Now: Ᵽ{position.totalValue.toFixed(2)}</p>
          {([['Bear',-.004],['Flat',0],['Bull',.004]] as const).map(([name,rate])=><div key={name} className="flex justify-between text-xs text-[#FFFAF1]/75"><span>{name} case</span><span>Ᵽ{(position.totalValue*Math.pow(1+rate,7)).toFixed(2)}</span></div>)}
          <button onClick={()=>{const fig=figures.find(f=>f.id===position.figureId);if(fig)onOpenTrade(fig)}} className="text-xs font-semibold text-[#F5C451] underline">Trade this holding</button>
        </div>)}</div>
      </section>}
      {/* Active Holdings Table */}
      <div className="rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 overflow-hidden shadow-xl space-y-3 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-[#D4AF37]" />
            <h3 className="text-sm font-bold text-[#FFFAF1]">Your Public Figure Equities</h3>
          </div>
          <span className="text-xs text-[#D4AF37] font-mono">{portfolio.length} Positions Active</span>
        </div>

        {portfolio.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#FFFAF1]/60 space-y-2">
            <div>No open positions in your portfolio yet.</div>
            <div className="text-[#D4AF37]">Visit the Hollywood Market Home to buy shares in top figures.</div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#11070D] text-[#D4AF37] uppercase font-mono border-b border-[#7C1D5C]/40 text-[10px]">
                <tr>
                  <th className="py-3 px-4">Figure</th>
                  <th className="py-3 px-4 font-mono">Shares</th>
                  <th className="py-3 px-4 font-mono">Avg Cost</th>
                  <th className="py-3 px-4 font-mono">Current Price</th>
                  <th className="py-3 px-4 font-mono">Total Value</th>
                  <th className="py-3 px-4 font-mono">Unrealized P&L</th>
                  <th className="py-3 px-4 text-right">Trade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#7C1D5C]/30">
                {portfolio.map((pos) => {
                  const fig = figures.find((f) => f.id === pos.figureId);
                  const isUp = pos.pnl >= 0;

                  return (
                    <tr key={pos.figureId} className="hover:bg-[#7C1D5C]/20 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={pos.avatar}
                            alt={pos.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]"
                          />
                          <div>
                            <div className="font-bold text-[#FFFAF1] text-sm">{pos.name}</div>
                            <div className="text-[10px] text-[#D4AF37] font-mono">
                              ${pos.ticker}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 font-mono text-[#FFFAF1] font-bold">
                        {pos.shares}
                      </td>

                      <td className="py-4 px-4 font-mono text-[#FFFAF1]/70">
                        Ᵽ {pos.averageBuyPrice.toFixed(2)}
                      </td>

                      <td className="py-4 px-4 font-mono text-[#FFFAF1] font-bold">
                        Ᵽ {pos.currentPrice.toFixed(2)}
                      </td>

                      <td className="py-4 px-4 font-mono text-[#FFFAF1] font-bold">
                        Ᵽ {pos.totalValue.toFixed(2)}
                      </td>

                      <td className="py-4 px-4 font-mono font-bold">
                        <span className={isUp ? 'text-[#2DD4BF]' : 'text-[#FF6B6B]'}>
                          {isUp ? '+' : ''}Ᵽ {pos.pnl.toFixed(2)} ({isUp ? '+' : ''}
                          {pos.pnlPercent.toFixed(1)}%)
                        </span>
                      </td>

                      <td className="py-4 px-4 text-right">
                        {fig && (
                          <button
                            onClick={() => onOpenTrade(fig)}
                            className="px-3 py-1 rounded-lg text-xs font-bold btn-hollywood-primary"
                          >
                            Trade
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Transaction History */}
      <div className="rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 overflow-hidden shadow-xl space-y-3 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-[#D4AF37]" />
            <h3 className="text-sm font-bold text-[#FFFAF1]">Ledger History</h3>
          </div>
          <span className="text-xs text-[#D4AF37] font-mono">{transactions.length} Records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#11070D] text-[#D4AF37] uppercase font-mono border-b border-[#7C1D5C]/40 text-[10px]">
              <tr>
                <th className="py-3 px-4 font-mono">TX ID</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Asset / Description</th>
                <th className="py-3 px-4 font-mono">Volume</th>
                <th className="py-3 px-4 font-mono">Amount (Ᵽ)</th>
                <th className="py-3 px-4 font-mono">Timestamp</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#7C1D5C]/30">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-[#7C1D5C]/20 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-[#D4AF37]">
                    {tx.id}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded font-mono font-bold text-[10px] ${
                        tx.type === 'BUY' || tx.type === 'DEPOSIT'
                          ? 'bg-[#2DD4BF]/15 text-[#2DD4BF] border border-[#2DD4BF]/30'
                          : 'bg-[#FF6B6B]/15 text-[#FF6B6B] border border-[#FF6B6B]/30'
                      }`}
                    >
                      {tx.type}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-[#FFFAF1]">
                    {tx.name} {tx.ticker ? `($${tx.ticker})` : ''}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#FFFAF1]/70">
                    {tx.shares ? `${tx.shares} shares` : '—'}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold text-[#FFFAF1]">
                    Ᵽ {tx.totalAmount.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#FFFAF1]/50">
                    {tx.timestamp}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="text-[#2DD4BF] font-mono text-[11px] font-bold">
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Deposit / Withdraw Modal */}
    </div>
  );
};
