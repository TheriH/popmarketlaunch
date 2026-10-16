import React, { useState } from 'react';
import { PublicFigure } from '../types';
import {
  X,
  ArrowRightLeft,
  Crown,
  TrendingUp,
  DollarSign,
  Newspaper,
  Users,
  Award,
  Sparkles,
} from 'lucide-react';

interface CompareModalProps {
  figures: PublicFigure[];
  initialFigureA?: PublicFigure;
  initialFigureB?: PublicFigure;
  onClose: () => void;
  onOpenTrade: (figure: PublicFigure) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  figures,
  initialFigureA,
  initialFigureB,
  onClose,
  onOpenTrade,
}) => {
  const [figureAId, setFigureAId] = useState<string>(
    initialFigureA?.id || figures[0]?.id || ''
  );
  const [figureBId, setFigureBId] = useState<string>(
    initialFigureB?.id || figures[1]?.id || ''
  );

  const figA = figures.find((f) => f.id === figureAId) || figures[0];
  const figB = figures.find((f) => f.id === figureBId) || figures[1];

  const scoreA = Math.round(
    figA.parameters.netWorth.score * 0.3 +
      figA.parameters.socialOpinion.score * 0.2 +
      figA.parameters.publicOpinion.score * 0.15 +
      figA.parameters.achievements.score * 0.35
  );

  const scoreB = Math.round(
    figB.parameters.netWorth.score * 0.3 +
      figB.parameters.socialOpinion.score * 0.2 +
      figB.parameters.publicOpinion.score * 0.15 +
      figB.parameters.achievements.score * 0.35
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#11070D]/90 backdrop-blur-md overflow-y-auto">
      <div className="bg-[#1A0D17] border border-[#7C1D5C] rounded-3xl max-w-4xl w-full p-6 sm:p-8 text-[#FFFAF1] shadow-2xl relative my-auto max-h-[92vh] overflow-y-auto space-y-6 animate-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl text-[#FFFAF1]/60 hover:text-[#FFFAF1] hover:bg-[#7C1D5C]/40 transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="border-b border-[#7C1D5C]/40 pb-4 space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#D4AF37]">
            <ArrowRightLeft className="w-4 h-4 text-[#E21D48]" />
            <span>HOLLYWOOD HEAD-TO-HEAD VALUATION DUEL</span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#FFFAF1] tracking-tight">
            Celebrity Equities Spread Analysis
          </h2>
          <p className="text-xs text-[#FFFAF1]/70">
            Compare any two public figures across the strict 30/20/15/35 valuation parameters and real-time market prices.
          </p>
        </div>

        {/* Duel Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Card A */}
          <div
            className={`p-6 rounded-2xl bg-[#11070D] border-2 space-y-4 transition-all ${
              scoreA >= scoreB ? 'border-[#D4AF37] shadow-xl' : 'border-[#7C1D5C]/50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#D4AF37] font-bold">Contender 01</span>
              {scoreA >= scoreB && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#D4AF37] text-[#11070D] text-[10px] font-bold flex items-center gap-1 shadow">
                  <Crown className="w-3 h-3" />
                  <span>Composite Leader</span>
                </span>
              )}
            </div>

            <select
              value={figureAId}
              onChange={(e) => setFigureAId(e.target.value)}
              className="w-full px-3 py-2 bg-[#1A0D17] border border-[#7C1D5C] rounded-xl text-xs font-bold text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
            >
              {figures.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} (${f.ticker}) — Ᵽ{f.currentPrice.toFixed(2)}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-4 pt-2">
              <img
                src={figA.avatar}
                alt={figA.name}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-2xl object-cover border-2 border-[#D4AF37]"
              />
              <div>
                <h3 className="font-bold text-lg text-[#FFFAF1]">{figA.name}</h3>
                <div className="text-xs text-[#D4AF37] font-mono">
                  ${figA.ticker} · {figA.category}
                </div>
                <div className="text-xl font-bold font-mono text-[#FFFAF1] mt-1">
                  Ᵽ {figA.currentPrice.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/40 flex items-center justify-between font-mono text-xs">
              <span className="text-[#FFFAF1]/60">Composite Score:</span>
              <span className="text-[#D4AF37] font-extrabold text-base">{scoreA} / 100</span>
            </div>

            <button
              onClick={() => onOpenTrade(figA)}
              className="w-full py-2.5 text-xs font-bold btn-hollywood-primary rounded-xl"
            >
              Trade ${figA.ticker}
            </button>
          </div>

          {/* Card B */}
          <div
            className={`p-6 rounded-2xl bg-[#11070D] border-2 space-y-4 transition-all ${
              scoreB > scoreA ? 'border-[#D4AF37] shadow-xl' : 'border-[#7C1D5C]/50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#D4AF37] font-bold">Contender 02</span>
              {scoreB > scoreA && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#D4AF37] text-[#11070D] text-[10px] font-bold flex items-center gap-1 shadow">
                  <Crown className="w-3 h-3" />
                  <span>Composite Leader</span>
                </span>
              )}
            </div>

            <select
              value={figureBId}
              onChange={(e) => setFigureBId(e.target.value)}
              className="w-full px-3 py-2 bg-[#1A0D17] border border-[#7C1D5C] rounded-xl text-xs font-bold text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
            >
              {figures.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} (${f.ticker}) — Ᵽ{f.currentPrice.toFixed(2)}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-4 pt-2">
              <img
                src={figB.avatar}
                alt={figB.name}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-2xl object-cover border-2 border-[#D4AF37]"
              />
              <div>
                <h3 className="font-bold text-lg text-[#FFFAF1]">{figB.name}</h3>
                <div className="text-xs text-[#D4AF37] font-mono">
                  ${figB.ticker} · {figB.category}
                </div>
                <div className="text-xl font-bold font-mono text-[#FFFAF1] mt-1">
                  Ᵽ {figB.currentPrice.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/40 flex items-center justify-between font-mono text-xs">
              <span className="text-[#FFFAF1]/60">Composite Score:</span>
              <span className="text-[#D4AF37] font-extrabold text-base">{scoreB} / 100</span>
            </div>

            <button
              onClick={() => onOpenTrade(figB)}
              className="w-full py-2.5 text-xs font-bold btn-hollywood-primary rounded-xl"
            >
              Trade ${figB.ticker}
            </button>
          </div>
        </div>

        {/* Parameter-by-Parameter Breakdown Comparison */}
        <div className="p-6 rounded-2xl bg-[#11070D] border border-[#7C1D5C]/50 space-y-4">
          <h4 className="text-sm font-bold text-[#FFFAF1] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#F5C451]" />
            <span>4-Parameter Spread Comparison</span>
          </h4>

          <div className="space-y-3 text-xs">
            {/* 1st: Net Worth */}
            <div className="p-3 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/30 flex items-center justify-between gap-4">
              <div className="w-1/3">
                <div className="font-bold text-[#D4AF37]">{figA.parameters.netWorth.valueString}</div>
                <div className="text-[10px] text-[#FFFAF1]/50">{figA.parameters.netWorth.score}/100</div>
              </div>

              <div className="w-1/3 text-center">
                <span className="font-bold text-[#FFFAF1]">1st: Net Worth</span>
                <span className="block text-[10px] text-[#D4AF37] font-mono">30% Weight</span>
              </div>

              <div className="w-1/3 text-right">
                <div className="font-bold text-[#D4AF37]">{figB.parameters.netWorth.valueString}</div>
                <div className="text-[10px] text-[#FFFAF1]/50">{figB.parameters.netWorth.score}/100</div>
              </div>
            </div>

            {/* 2nd: Social Opinion */}
            <div className="p-3 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/30 flex items-center justify-between gap-4">
              <div className="w-1/3">
                <div className="font-bold text-[#FF6B6B]">{figA.parameters.socialOpinion.sentimentLabel}</div>
                <div className="text-[10px] text-[#FFFAF1]/50">{figA.parameters.socialOpinion.score}/100</div>
              </div>

              <div className="w-1/3 text-center">
                <span className="font-bold text-[#FFFAF1]">2nd: Social Opinion</span>
                <span className="block text-[10px] text-[#7C1D5C] font-mono">20% Weight</span>
              </div>

              <div className="w-1/3 text-right">
                <div className="font-bold text-[#FF6B6B]">{figB.parameters.socialOpinion.sentimentLabel}</div>
                <div className="text-[10px] text-[#FFFAF1]/50">{figB.parameters.socialOpinion.score}/100</div>
              </div>
            </div>

            {/* 3rd: Public Opinion */}
            <div className="p-3 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/30 flex items-center justify-between gap-4">
              <div className="w-1/3">
                <div className="font-bold text-[#F5C451]">{figA.parameters.publicOpinion.totalFollowers}</div>
                <div className="text-[10px] text-[#FFFAF1]/50">{figA.parameters.publicOpinion.score}/100</div>
              </div>

              <div className="w-1/3 text-center">
                <span className="font-bold text-[#FFFAF1]">3rd: Public Opinion</span>
                <span className="block text-[10px] text-[#F5C451] font-mono">15% Weight</span>
              </div>

              <div className="w-1/3 text-right">
                <div className="font-bold text-[#F5C451]">{figB.parameters.publicOpinion.totalFollowers}</div>
                <div className="text-[10px] text-[#FFFAF1]/50">{figB.parameters.publicOpinion.score}/100</div>
              </div>
            </div>

            {/* 4th: Comparable Achievements */}
            <div className="p-3 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/30 flex items-center justify-between gap-4">
              <div className="w-1/3">
                <div className="font-bold text-[#E21D48] line-clamp-1">{figA.parameters.achievements.headline}</div>
                <div className="text-[10px] text-[#FFFAF1]/50">{figA.parameters.achievements.score}/100</div>
              </div>

              <div className="w-1/3 text-center">
                <span className="font-bold text-[#FFFAF1]">4th: Achievements</span>
                <span className="block text-[10px] text-[#E21D48] font-mono">35% Weight</span>
              </div>

              <div className="w-1/3 text-right">
                <div className="font-bold text-[#E21D48] line-clamp-1">{figB.parameters.achievements.headline}</div>
                <div className="text-[10px] text-[#FFFAF1]/50">{figB.parameters.achievements.score}/100</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
