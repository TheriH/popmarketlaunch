import React, { useState } from 'react';
import { PublicFigure } from '../types';
import { X, ArrowUpRight, ArrowDownLeft, ShieldCheck, Check, Sparkles } from 'lucide-react';

interface TradeModalProps {
  figure: PublicFigure;
  userBalance: number;
  ownedShares: number;
  onClose: () => void;
  onExecuteTrade: (
    figure: PublicFigure,
    type: 'BUY' | 'SELL',
    shares: number,
    totalCost: number
  ) => Promise<void>;
}

export const TradeModal: React.FC<TradeModalProps> = ({
  figure,
  userBalance,
  ownedShares,
  onClose,
  onExecuteTrade,
}) => {
  const [tradeType, setTradeType] = useState<'BUY' | 'SELL'>('BUY');
  const [shares, setShares] = useState<number>(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [completedOrder, setCompletedOrder] = useState<{ shares: number; total: number; type: 'BUY' | 'SELL' } | null>(null);

  const price = figure.currentPrice;
  const subtotal = shares * price;
  const fee = 0; // The demo trading RPC currently charges no fee
  const total = tradeType === 'BUY' ? subtotal + fee : subtotal - fee;

  const maxAffordableShares = Math.floor(userBalance / price);
  const canSubmit =
    tradeType === 'BUY'
      ? shares > 0 && total <= userBalance
      : shares > 0 && shares <= ownedShares;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || busy) return;
    setBusy(true);
    setErrorMessage('');
    try {
      await onExecuteTrade(figure, tradeType, shares, total);
      setCompletedOrder({ shares, total, type: tradeType });
      setIsSuccess(true);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Trade failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#11070D]/85 backdrop-blur-md">
      <div className="bg-[#1A0D17] border border-[#7C1D5C]/60 rounded-2xl max-w-md w-full p-6 text-[#FFFAF1] shadow-2xl relative space-y-5 animate-in fade-in zoom-in-95 duration-150">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-[#FFFAF1]/60 hover:text-[#FFFAF1] hover:bg-[#7C1D5C]/40 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <img
            src={figure.avatar}
            alt={figure.name}
            referrerPolicy="no-referrer"
            className="w-13 h-13 rounded-full object-cover border-2 border-[#D4AF37]"
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-[#FFFAF1]">{figure.name}</h3>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#7C1D5C]/60 text-[#F5C451] border border-[#D4AF37]/40 font-bold">
                ${figure.ticker}
              </span>
            </div>
            <div className="text-xs text-[#FFFAF1]/60 font-mono mt-0.5">
              Demo Share Price: <strong className="text-[#FFFAF1]">Ᵽ {figure.currentPrice.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        {/* Buy / Sell Tabs */}
        <div className="grid grid-cols-2 p-1 rounded-xl bg-[#11070D] border border-[#7C1D5C]/40">
          <button
            type="button"
            onClick={() => setTradeType('BUY')}
            className={`py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              tradeType === 'BUY'
                ? 'bg-[#7C1D5C] text-[#2DD4BF] shadow-sm border border-[#2DD4BF]/40 font-extrabold'
                : 'text-[#FFFAF1]/60 hover:text-[#FFFAF1]'
            }`}
          >
            <ArrowUpRight className="w-4 h-4 text-[#2DD4BF]" />
            <span>Buy Shares</span>
          </button>
          <button
            type="button"
            onClick={() => setTradeType('SELL')}
            className={`py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              tradeType === 'SELL'
                ? 'bg-[#7C1D5C] text-[#FF6B6B] shadow-sm border border-[#FF6B6B]/40 font-extrabold'
                : 'text-[#FFFAF1]/60 hover:text-[#FFFAF1]'
            }`}
          >
            <ArrowDownLeft className="w-4 h-4 text-[#FF6B6B]" />
            <span>Sell Shares</span>
          </button>
        </div>

        {isSuccess ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#2DD4BF]/20 text-[#2DD4BF] flex items-center justify-center mx-auto border border-[#2DD4BF]/40">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>
            <h4 className="text-base font-bold text-[#FFFAF1]">Demo trade completed</h4>
            <p className="text-xs text-[#FFFAF1]/70 font-mono">
              {completedOrder?.type === 'BUY' ? 'Bought' : 'Sold'} {completedOrder?.shares} shares of {figure.ticker} for Ᵽ {completedOrder?.total.toFixed(2)}
            </p>
            <p className="text-xs text-[#FFFAF1]/60">Your wallet and portfolio have been updated.</p>
            <button type="button" onClick={onClose} className="mt-3 px-5 py-2.5 rounded-xl btn-hollywood-primary text-sm font-bold">Back to market</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Balance info */}
            <div className="flex items-center justify-between text-xs p-3 rounded-lg bg-[#11070D] border border-[#7C1D5C]/40 font-mono">
              <span className="text-[#FFFAF1]/60">Available Virtual Credits:</span>
              <span className="text-[#F5C451] font-bold">Ᵽ {userBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>

            {tradeType === 'SELL' && (
              <div className="flex items-center justify-between text-xs p-3 rounded-lg bg-[#11070D] border border-[#7C1D5C]/40 font-mono">
                <span className="text-[#FFFAF1]/60">Your Position:</span>
                <span className="text-[#D4AF37] font-bold">{ownedShares} shares</span>
              </div>
            )}

            {/* Shares Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#FFFAF1]/80">
                Number of Shares
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  max={tradeType === 'BUY' ? maxAffordableShares : ownedShares}
                  value={shares}
                  onChange={(e) => setShares(Math.max(1, parseInt(e.target.value) || 1))}
                  className="flex-1 px-4 py-2.5 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-sm font-mono text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
                />
                <button
                  type="button"
                  onClick={() => setShares(tradeType === 'BUY' ? Math.max(1, maxAffordableShares) : ownedShares)}
                  className="px-3.5 py-2.5 bg-[#7C1D5C] hover:bg-[#D4AF37] hover:text-[#11070D] text-xs font-bold rounded-lg transition-colors text-[#F5C451] border border-[#D4AF37]/30"
                >
                  MAX
                </button>
              </div>

              {/* Quick Presets */}
              <div className="flex items-center gap-2 pt-1">
                {[1, 5, 10, 25].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setShares(amt)}
                    className="flex-1 py-1 text-[11px] font-mono rounded bg-[#11070D] hover:bg-[#7C1D5C] border border-[#7C1D5C]/40 text-[#FFFAF1]/70 hover:text-[#FFFAF1] transition-colors"
                  >
                    +{amt}
                  </button>
                ))}
              </div>
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 pt-3 border-t border-[#7C1D5C]/30 text-xs font-mono">
              <div className="flex items-center justify-between text-[#FFFAF1]/60">
                <span>Subtotal ({shares} × Ᵽ{price.toFixed(2)})</span>
                <span className="text-[#FFFAF1]">Ᵽ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-[#FFFAF1]/60">
                <span>Demo trading fee (0%)</span>
                <span className="text-[#D4AF37]">Ᵽ {fee.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between font-bold pt-2 border-t border-[#7C1D5C]/30 text-sm">
                <span className="text-[#FFFAF1]">Order Total:</span>
                <span className="text-[#F5C451]">Ᵽ {total.toFixed(2)}</span>
              </div>
            </div>

            {/* Error messaging */}
            {tradeType === 'BUY' && total > userBalance && (
              <div className="p-2.5 rounded-lg bg-[#FF6B6B]/15 border border-[#FF6B6B]/40 text-xs text-[#FF6B6B] font-mono text-center">
                Insufficient virtual POP credits for this order.
              </div>
            )}

            {tradeType === 'SELL' && shares > ownedShares && (
              <div className="p-2.5 rounded-lg bg-[#FF6B6B]/15 border border-[#FF6B6B]/40 text-xs text-[#FF6B6B] font-mono text-center">
                Cannot liquidate more shares than you currently hold ({ownedShares}).
              </div>
            )}

            {!canSubmit && <p role="status" className="text-xs text-[#F5C451]">{tradeType === 'SELL' && ownedShares === 0 ? 'You do not own this celebrity yet. Buy a share before selling.' : tradeType === 'BUY' && maxAffordableShares < 1 ? 'Your available virtual balance cannot cover one share.' : tradeType === 'SELL' ? `You own ${ownedShares} shares. Lower the quantity to sell.` : 'Reduce the quantity to fit your virtual balance.'}</p>}
            {errorMessage && <p role="alert" className="text-xs text-[#FF6B6B]">{errorMessage}</p>}
            {/* Submit Action */}
            <button
              type="submit"
              disabled={!canSubmit || busy}
              className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all ${
                canSubmit
                  ? 'btn-hollywood-primary cursor-pointer'
                  : 'bg-[#11070D] border border-[#7C1D5C]/40 text-[#FFFAF1]/30 cursor-not-allowed'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#F5C451]" />
              <span>
                {busy ? 'Processing order…' : tradeType === 'BUY'
                  ? `Confirm Purchase of ${shares} Shares`
                  : `Liquidate ${shares} Shares for Ᵽ${total.toFixed(2)}`}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
