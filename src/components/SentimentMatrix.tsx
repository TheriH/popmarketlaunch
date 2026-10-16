import React, { useState } from 'react';
import { PublicFigure } from '../types';
import {
  Flame,
  TrendingUp,
  TrendingDown,
  Sparkles,
  Crown,
  Activity,
  Award,
  Zap,
  ArrowUpRight,
  Filter,
} from 'lucide-react';

interface SentimentMatrixProps {
  figures: PublicFigure[];
  onOpenDetail: (figure: PublicFigure) => void;
  onOpenTrade: (figure: PublicFigure) => void;
}

export const SentimentMatrix: React.FC<SentimentMatrixProps> = ({
  figures,
  onOpenDetail,
  onOpenTrade,
}) => {
  const [viewMode, setViewMode] = useState<'heatmap' | 'buzz' | 'radar'>('heatmap');
  const [selectedSentimentFilter, setSelectedSentimentFilter] = useState<'all' | 'bullish' | 'bearish' | 'marquee'>('all');

  const filteredFigures = figures.filter((f) => {
    if (selectedSentimentFilter === 'bullish') return f.change24h > 2.0;
    if (selectedSentimentFilter === 'bearish') return f.change24h < 0;
    if (selectedSentimentFilter === 'marquee') return f.parameters.achievements.score >= 96;
    return true;
  });

  return (
    <div className="rounded-3xl bg-[#1A0D17] border border-[#7C1D5C]/50 p-6 space-y-6 shadow-2xl text-[#FFFAF1]">
      {/* Matrix Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#7C1D5C]/40 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E21D48] animate-ping" />
            <span className="text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-wider">
              SUGGESTED FEATURE · LIVE HOLLYWOOD SENTIMENT RADAR
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#FFFAF1] tracking-tight flex items-center gap-2.5">
            <Flame className="w-6 h-6 text-[#E21D48]" />
            <span>Hollywood Sentiment & Cultural Momentum Matrix</span>
          </h2>
          <p className="text-xs text-[#FFFAF1]/70 max-w-2xl leading-relaxed">
            Real-time sentiment velocity, paparazzi focus, and social conviction aggregated across all 20 listed icons.
          </p>
        </div>

        {/* View Switchers & Sentiment Quick Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Mode Switcher */}
          <div className="flex items-center bg-[#11070D] p-1 rounded-xl border border-[#7C1D5C]/40 text-xs font-medium">
            <button
              onClick={() => setViewMode('heatmap')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                viewMode === 'heatmap'
                  ? 'bg-[#7C1D5C] text-[#FFFAF1] font-bold border border-[#D4AF37]/40 shadow-sm'
                  : 'text-[#FFFAF1]/60 hover:text-[#FFFAF1]'
              }`}
            >
              Heatmap
            </button>
            <button
              onClick={() => setViewMode('buzz')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                viewMode === 'buzz'
                  ? 'bg-[#7C1D5C] text-[#FFFAF1] font-bold border border-[#D4AF37]/40 shadow-sm'
                  : 'text-[#FFFAF1]/60 hover:text-[#FFFAF1]'
              }`}
            >
              Buzz Velocity
            </button>
            <button
              onClick={() => setViewMode('radar')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                viewMode === 'radar'
                  ? 'bg-[#7C1D5C] text-[#FFFAF1] font-bold border border-[#D4AF37]/40 shadow-sm'
                  : 'text-[#FFFAF1]/60 hover:text-[#FFFAF1]'
              }`}
            >
              Oscar & Prestige
            </button>
          </div>

          {/* Quick Filter */}
          <div className="flex items-center gap-1 text-xs">
            {(['all', 'bullish', 'bearish', 'marquee'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedSentimentFilter(filter)}
                className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] transition-colors ${
                  selectedSentimentFilter === filter
                    ? 'bg-[#D4AF37] text-[#11070D] font-bold'
                    : 'bg-[#11070D] text-[#FFFAF1]/70 hover:text-[#FFFAF1] border border-[#7C1D5C]/30'
                }`}
              >
                {filter === 'all'
                  ? 'All 20'
                  : filter === 'bullish'
                  ? 'Bullish (+2%)'
                  : filter === 'bearish'
                  ? 'Dips'
                  : 'Marquee 96+'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of 20 Figures */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
        {filteredFigures.map((fig, idx) => {
          const isUp = fig.change24h >= 0;
          const sentimentScore = fig.parameters.socialOpinion.score;
          const compositeScore = Math.round(
            fig.parameters.netWorth.score * 0.3 +
              fig.parameters.socialOpinion.score * 0.2 +
              fig.parameters.publicOpinion.score * 0.15 +
              fig.parameters.achievements.score * 0.35
          );

          return (
            <div
              key={fig.id}
              className="p-3.5 rounded-2xl bg-[#11070D] border border-[#7C1D5C]/40 hover:border-[#D4AF37] transition-all group relative flex flex-col justify-between space-y-3 shadow-lg"
            >
              {/* Top mini-bar */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#7C1D5C]/50 text-[#F5C451] border border-[#D4AF37]/30">
                  #{idx + 1}
                </span>
                <span
                  className={`text-[11px] font-mono font-bold flex items-center gap-0.5 ${
                    isUp ? 'text-[#2DD4BF]' : 'text-[#FF6B6B]'
                  }`}
                >
                  {isUp ? '+' : ''}
                  {fig.change24h}%
                </span>
              </div>

              {/* Avatar & Identity */}
              <div
                onClick={() => onOpenDetail(fig)}
                className="cursor-pointer flex flex-col items-center text-center space-y-1.5"
              >
                <div className="relative">
                  <img
                    src={fig.avatar}
                    alt={fig.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-[#7C1D5C] group-hover:border-[#D4AF37] transition-all shadow-md group-hover:scale-105"
                  />
                  <div
                    className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border border-[#11070D] flex items-center justify-center text-[8px] font-bold ${
                      isUp ? 'bg-[#2DD4BF] text-[#11070D]' : 'bg-[#E21D48] text-[#FFFAF1]'
                    }`}
                  >
                    {isUp ? '▲' : '▼'}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#FFFAF1] group-hover:text-[#F5C451] transition-colors truncate max-w-[120px]">
                    {fig.name}
                  </h4>
                  <div className="text-[10px] text-[#D4AF37] font-mono">
                    ${fig.ticker} · {fig.category}
                  </div>
                </div>
              </div>

              {/* Metric Indicator according to viewMode */}
              <div className="pt-2 border-t border-[#7C1D5C]/30 text-center">
                {viewMode === 'heatmap' && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#FFFAF1]/60">
                      <span>Valuation</span>
                      <strong className="text-[#FFFAF1]">Ᵽ{fig.currentPrice.toFixed(0)}</strong>
                    </div>
                    <div className="w-full h-1.5 bg-[#1A0D17] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#7C1D5C] via-[#E21D48] to-[#2DD4BF] rounded-full"
                        style={{ width: `${compositeScore}%` }}
                      />
                    </div>
                  </div>
                )}

                {viewMode === 'buzz' && (
                  <div className="text-[10px] font-mono">
                    <div className="text-[#FFFAF1]/60">Paparazzi Reports</div>
                    <div className="text-[#F5C451] font-bold">
                      {fig.parameters.socialOpinion.verifiedReportsCount} Verified
                    </div>
                  </div>
                )}

                {viewMode === 'radar' && (
                  <div className="text-[10px] font-mono">
                    <div className="text-[#FFFAF1]/60">Prestige Score</div>
                    <div className="text-[#D4AF37] font-bold">
                      {fig.parameters.achievements.score} / 100
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-1.5 pt-1">
                <button
                  onClick={() => onOpenDetail(fig)}
                  className="py-1 px-1.5 rounded-lg bg-[#1A0D17] hover:bg-[#7C1D5C] text-[#FFFAF1]/80 hover:text-[#FFFAF1] text-[10px] font-semibold border border-[#7C1D5C]/40 transition-colors"
                >
                  Intel
                </button>
                <button
                  onClick={() => onOpenTrade(fig)}
                  className="py-1 px-1.5 rounded-lg bg-[#E21D48] hover:bg-[#7C1D5C] text-[#FFFAF1] text-[10px] font-bold transition-colors flex items-center justify-center gap-0.5 border border-[#D4AF37]/30"
                >
                  <span>Trade</span>
                  <ArrowUpRight className="w-3 h-3 text-[#F5C451]" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Banner */}
      <div className="p-4 rounded-2xl bg-[#11070D] border border-[#7C1D5C]/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#D4AF37]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#F5C451]" />
          <span>All 20 Icons Synchronized with 30/20/15/35 Deterministic Algorithm</span>
        </div>
        <div className="text-[#2DD4BF] font-semibold">
          ● Market Open · Continuous Settlement in Ᵽ (POP Currency)
        </div>
      </div>
    </div>
  );
};
