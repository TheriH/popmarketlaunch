import React, { useState } from 'react';
import { PublicFigure } from '../types';
import { StockChart } from './StockChart';
import { ValuationBreakdown } from './ValuationBreakdown';
import { InfluenceMap } from './InfluenceMap';
import {
  X,
  TrendingUp,
  TrendingDown,
  Sparkles,
  ArrowUpRight,
  Calendar,
  Award,
  Layers,
  Newspaper,
  CheckCircle,
  Zap,
  Flame,
  RotateCcw,
} from 'lucide-react';

interface FigureDetailModalProps {
  figure: PublicFigure;
  onClose: () => void;
  onOpenTrade: (figure: PublicFigure) => void;
}

export const FigureDetailModal: React.FC<FigureDetailModalProps> = ({
  figure,
  onClose,
  onOpenTrade,
}) => {
  const isRising = figure.change24h >= 0;

  // Suggested Feature: Interactive News Shock Simulator
  const [shockImpact, setShockImpact] = useState<number | null>(null);
  const [shockLabel, setShockLabel] = useState<string | null>(null);

  const presets = [
    { label: '🏆 Sweeps Awards (+6.5%)', percent: 6.5, type: 'pos' },
    { label: '💰 $250M Business Mega-Deal (+8.0%)', percent: 8.0, type: 'pos' },
    { label: '📰 Controversial Press Crisis (-5.2%)', percent: -5.2, type: 'neg' },
    { label: '🎤 Stadium tour / Live performance (+4.8%)', percent: 4.8, type: 'pos' },
  ];
  const categoryPresets = figure.category === 'Athlete'
    ? [{ label: '🏆 Wins championship (+6.5%)',percent:6.5,type:'pos' },{label:'🤕 Injury setback (-5.2%)',percent:-5.2,type:'neg'},{label:'🤝 Major sponsorship (+4.8%)',percent:4.8,type:'pos'}]
    : figure.category === 'Actor' || figure.category === 'Director'
    ? [{label:'🎬 Box-office hit (+6.5%)',percent:6.5,type:'pos'},{label:'🏆 Major film award (+4.8%)',percent:4.8,type:'pos'},{label:'🎞️ Project delay (-5.2%)',percent:-5.2,type:'neg'}]
    : figure.category === 'Businessman'
    ? [{label:'📈 Product success (+6.5%)',percent:6.5,type:'pos'},{label:'⚖️ Regulatory pressure (-5.2%)',percent:-5.2,type:'neg'},{label:'🤝 Major acquisition (+4.8%)',percent:4.8,type:'pos'}]
    : figure.category === 'Politician'
    ? [{label:'📊 Approval ratings rise (+4.8%)',percent:4.8,type:'pos'},{label:'📉 Polling decline (-5.2%)',percent:-5.2,type:'neg'},{label:'🏛️ Legislative success (+6.5%)',percent:6.5,type:'pos'}]
    : figure.category === 'Creator'
    ? [{label:'📱 Viral campaign (+6.5%)',percent:6.5,type:'pos'},{label:'🤝 Brand partnership (+4.8%)',percent:4.8,type:'pos'},{label:'📉 Engagement decline (-5.2%)',percent:-5.2,type:'neg'}]
    : presets;

  const effectivePrice = shockImpact
    ? figure.currentPrice * (1 + shockImpact / 100)
    : figure.currentPrice;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#11070D]/90 backdrop-blur-md overflow-y-auto">
      <div className="bg-[#1A0D17] border border-[#7C1D5C]/60 rounded-3xl max-w-4xl w-full p-6 sm:p-8 text-[#FFFAF1] shadow-2xl relative my-auto max-h-[92vh] overflow-y-auto space-y-8 animate-in fade-in duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl text-[#FFFAF1]/60 hover:text-[#FFFAF1] hover:bg-[#7C1D5C]/50 transition-colors z-20 border border-[#7C1D5C]/30"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Profile Hero Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-2 border-b border-[#7C1D5C]/40 pb-6">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="relative">
              <img
                src={figure.avatar}
                alt={figure.name}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-2xl object-cover border-2 border-[#D4AF37] shadow-xl"
              />
              <span className="absolute -bottom-2 -right-2 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#E21D48] text-[#FFFAF1] border border-[#F5C451]">
                VIP
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold tracking-tight text-[#FFFAF1]">
                  {figure.name}
                </span>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#7C1D5C]/60 text-[#F5C451] border border-[#D4AF37]/50">
                  ${figure.ticker}
                </span>
                <span className="text-xs text-[#D4AF37] font-medium">· {figure.category}</span>
              </div>
              <p className="text-xs text-[#FFFAF1]/80 max-w-xl leading-relaxed">
                {figure.bio}
              </p>
            </div>
          </div>

          {/* Price & Action */}
          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            <div className="text-right">
              <div className="text-xs text-[#FFFAF1]/60 font-mono">Hollywood Market Valuation</div>
              <div className="text-3xl font-bold font-mono text-[#FFFAF1]">
                Ᵽ {effectivePrice.toFixed(2)}
              </div>
              <div
                className={`text-xs font-mono font-semibold flex items-center justify-end gap-1 ${
                  isRising ? 'text-[#2DD4BF]' : 'text-[#FF6B6B]'
                }`}
              >
                {isRising ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                <span>
                  {isRising ? '+' : ''}
                  {figure.change24h.toFixed(2)}% (24h)
                </span>
              </div>
            </div>

            <button
              onClick={() => onOpenTrade(figure)}
              className="px-5 py-2.5 rounded-xl text-xs font-bold btn-hollywood-primary flex items-center gap-2 shadow-lg"
            >
              <span>Trade ${figure.ticker}</span>
              <ArrowUpRight className="w-4 h-4 text-[#F5C451]" />
            </button>
          </div>
        </div>

        {/* Central Stock Graph */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-[#FFFAF1]/70">
            <span className="font-semibold uppercase tracking-wider text-[#D4AF37] flex items-center gap-1.5 font-mono">
              <Flame className="w-3.5 h-3.5 text-[#E21D48]" />
              Interactive demo stock chart & scenarios
            </span>
            <span className="font-mono text-[#F5C451]">
              Market Cap: Ᵽ {(figure.marketCap / 1e9).toFixed(1)}B
            </span>
          </div>
          <StockChart figure={figure} height={280} />
        </div>

        {/* Interactive Feature: News Shock & Sentiment Volatility Simulator */}
        <div className="rounded-2xl bg-[#11070D] border border-[#7C1D5C]/60 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-[#FFFAF1]">
              <Zap className="w-4 h-4 text-[#F5C451]" />
              <span>Hollywood News Shock & Volatility Simulator</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#7C1D5C] text-[#D4AF37] font-mono border border-[#D4AF37]/30">
                Arbitrage Lab
              </span>
            </div>
            {shockImpact !== null && (
              <button
                onClick={() => {
                  setShockImpact(null);
                  setShockLabel(null);
                }}
                className="text-xs text-[#D4AF37] hover:text-[#FFFAF1] flex items-center gap-1 font-mono"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Algorithm</span>
              </button>
            )}
          </div>
          <p className="text-xs text-[#FFFAF1]/70">
            Select a hypothetical event below to preview its possible valuation impact. Actual trading prices do not change.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {categoryPresets.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setShockImpact(preset.percent);
                  setShockLabel(preset.label);
                }}
                className={`p-2.5 rounded-xl text-xs font-semibold text-left transition-all border ${
                  shockLabel === preset.label
                    ? 'bg-[#7C1D5C] text-[#FFFAF1] border-[#D4AF37] shadow-lg'
                    : 'bg-[#1A0D17] text-[#FFFAF1]/80 hover:text-[#FFFAF1] border-[#7C1D5C]/40 hover:border-[#D4AF37]/50'
                }`}
              >
                <div className="text-[11px] truncate">{preset.label}</div>
                <div
                  className={`text-[10px] font-mono font-bold mt-1 ${
                    preset.percent > 0 ? 'text-[#2DD4BF]' : 'text-[#FF6B6B]'
                  }`}
                >
                  {preset.percent > 0 ? '+' : ''}
                  {preset.percent}% Target Impact
                </div>
              </button>
            ))}
          </div>

          {shockImpact !== null && (
            <div className="p-3 rounded-xl bg-[#1A0D17] border border-[#D4AF37]/40 flex items-center justify-between text-xs font-mono">
              <span className="text-[#FFFAF1]/80">
                Simulated Valuation: <strong className="text-[#F5C451]">Ᵽ{effectivePrice.toFixed(2)}</strong> ({shockImpact > 0 ? '+' : ''}{shockImpact}%)
              </span>
              <span className="text-[#2DD4BF] font-bold">Scenario estimate only</span>
            </div>
          )}
        </div>

        {/* 4 Parameter Valuation Scorecard (30% / 20% / 15% / 35%) */}
        <ValuationBreakdown parameters={figure.parameters} ticker={figure.ticker} />

        {/* Quick Facts List */}
        <div className="rounded-2xl bg-[#11070D] border border-[#7C1D5C]/50 p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[#FFFAF1]">
            <Award className="w-4 h-4 text-[#F5C451]" />
            <span>Key Valuation Facts & Market Intel</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {figure.quickFacts.map((fact, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/40 flex items-start gap-2.5 text-[#FFFAF1]/90"
              >
                <CheckCircle className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{fact}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Spheres of Influence Map */}
        <InfluenceMap figure={figure} />

        {/* Recent News & Price Reactions */}
        <div className="rounded-2xl bg-[#11070D] border border-[#7C1D5C]/50 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-[#FFFAF1]">
              <Newspaper className="w-4 h-4 text-[#D4AF37]" />
              <span>Verified News & Market Sentiment Reaction</span>
            </div>
            <span className="text-xs text-[#D4AF37] font-mono">Candle Reactions Active</span>
          </div>

          <div className="space-y-2.5">
            {figure.recentNews.map((news) => (
              <div
                key={news.id}
                className="p-3.5 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/40 flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <h5 className="text-xs font-semibold text-[#FFFAF1] leading-snug">
                    {news.headline}
                  </h5>
                  <div className="text-[11px] text-[#FFFAF1]/60 flex items-center gap-2 font-mono">
                    <span className="text-[#D4AF37]">{news.source}</span>
                    <span>·</span>
                    <span>{news.timeAgo}</span>
                  </div>
                </div>

                <div
                  className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold shrink-0 ${
                    news.impactType === 'positive'
                      ? 'bg-[#2DD4BF]/15 text-[#2DD4BF] border border-[#2DD4BF]/30'
                      : 'bg-[#FF6B6B]/15 text-[#FF6B6B] border border-[#FF6B6B]/30'
                  }`}
                >
                  {news.impactType === 'positive' ? '+' : ''}
                  {news.impactPercent}% stock reaction
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
