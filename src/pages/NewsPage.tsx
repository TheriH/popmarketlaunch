import React, { useState } from 'react';
import { PublicFigure } from '../types';
import {
  Newspaper,
  TrendingUp,
  TrendingDown,
  Sparkles,
  Zap,
  ArrowUpRight,
  ExternalLink,
  Flame,
  Clock,
  ShieldAlert,
  Crown,
} from 'lucide-react';

interface NewsPageProps {
  figures: PublicFigure[];
  onOpenDetail: (figure: PublicFigure) => void;
  onOpenTrade: (figure: PublicFigure) => void;
  onSimulateNews: (
    figureId: string,
    headline: string,
    impactPercent: number,
    isPositive: boolean
  ) => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({
  figures,
  onOpenDetail,
  onOpenTrade,
  onSimulateNews,
}) => {
  const [selectedFigureId, setSelectedFigureId] = useState<string>('all');
  const [customHeadline, setCustomHeadline] = useState('');
  const [customImpact, setCustomImpact] = useState<number>(3.5);
  const [customFigure, setCustomFigure] = useState<string>(figures[0]?.id || '');
  const [customDirection, setCustomDirection] = useState<'pos' | 'neg'>('pos');

  // Flatten all recent news from figures into a single chronological stream
  const allNews = figures
    .flatMap((fig) =>
      fig.recentNews.map((n) => ({
        ...n,
        figure: fig,
      }))
    )
    .filter(
      (item) => selectedFigureId === 'all' || item.figure.id === selectedFigureId
    );

  const handleSimulateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customHeadline.trim()) return;

    onSimulateNews(
      customFigure,
      customHeadline,
      customImpact,
      customDirection === 'pos'
    );
    setCustomHeadline('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8 bg-[#11070D] text-[#FFFAF1]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#7C1D5C]/40 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-[#F5C451]" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#FFFAF1] tracking-tight">
              Paparazzi Wire & Candle Reactions
            </h1>
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-[#7C1D5C]/50 text-[#F5C451] border border-[#D4AF37]/40">
              Live Hollywood Sentiment Feed
            </span>
          </div>
          <p className="text-xs text-[#FFFAF1]/70 mt-1 max-w-xl">
            Verified news reports dynamically impacting the 2nd Parameter (Social Opinion, 20%) and 3rd Parameter (Public Sentiment, 15%).
          </p>
        </div>

        {/* Filter by figure */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#FFFAF1]/60 font-mono">Filter by Figure:</span>
          <select
            value={selectedFigureId}
            onChange={(e) => setSelectedFigureId(e.target.value)}
            className="px-3 py-1.5 bg-[#1A0D17] border border-[#7C1D5C]/50 rounded-xl text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
          >
            <option value="all">All 20 Public Figures</option>
            {figures.map((fig) => (
              <option key={fig.id} value={fig.id}>
                {fig.name} (${fig.ticker})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Breaking Event Simulator Bar (Interactive Candle Reactions) */}
      <div className="p-5 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-[#7C1D5C]/30 pb-3">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#F5C451]" />
            <h3 className="text-sm font-bold text-[#FFFAF1]">
              Simulate Real-time Breaking Event & Candle Reaction
            </h3>
          </div>
          <span className="text-[11px] text-[#2DD4BF] font-mono font-semibold">
            ● Arbitrage Reaction Engine Active
          </span>
        </div>

        {/* Quick Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#D4AF37] font-semibold">Live Arbitrage Presets:</span>
          <button
            onClick={() =>
              onSimulateNews(
                'taylor-swift',
                'Eras Tour live acoustic album breaks all-time 24h streaming records',
                4.8,
                true
              )
            }
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#11070D] hover:bg-[#7C1D5C] text-[#2DD4BF] border border-[#2DD4BF]/30 transition-colors"
          >
            + $TSWFT Surprise Record (+4.8%)
          </button>
          <button
            onClick={() =>
              onSimulateNews(
                'beyonce',
                'Cowboy Carter sweeps global stadium arena dates with unprecedented pre-sale velocity',
                5.1,
                true
              )
            }
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#11070D] hover:bg-[#7C1D5C] text-[#2DD4BF] border border-[#2DD4BF]/30 transition-colors"
          >
            + $BEYON Stadium Pre-Sale (+5.1%)
          </button>
          <button
            onClick={() =>
              onSimulateNews(
                'christopher-nolan',
                'Next IMAX 70mm cinematic production sets all-time first-day pre-order record',
                4.2,
                true
              )
            }
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#11070D] hover:bg-[#7C1D5C] text-[#2DD4BF] border border-[#2DD4BF]/30 transition-colors"
          >
            + $NOLAN IMAX Record (+4.2%)
          </button>
          <button
            onClick={() =>
              onSimulateNews(
                'elon-musk',
                'Global digital regulatory commission opens compliance inquiry on platform algorithms',
                -3.2,
                false
              )
            }
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#11070D] hover:bg-[#7C1D5C] text-[#FF6B6B] border border-[#FF6B6B]/30 transition-colors"
          >
            - $MUSK Regulatory Inquiry (-3.2%)
          </button>
        </div>

        {/* Custom Event Creator Form */}
        <form onSubmit={handleSimulateCustom} className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2">
          <div className="md:col-span-3">
            <select
              value={customFigure}
              onChange={(e) => setCustomFigure(e.target.value)}
              className="w-full px-3 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
            >
              {figures.map((fig) => (
                <option key={fig.id} value={fig.id}>
                  {fig.name} (${fig.ticker})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-5">
            <input
              type="text"
              placeholder="Headline: e.g. Wins Oscar for historic performance..."
              value={customHeadline}
              onChange={(e) => setCustomHeadline(e.target.value)}
              className="w-full px-3 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] placeholder-[#FFFAF1]/40 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="md:col-span-2 flex items-center gap-1">
            <select
              value={customDirection}
              onChange={(e) => setCustomDirection(e.target.value as any)}
              className="px-2 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none"
            >
              <option value="pos">▲ Bullish (+)</option>
              <option value="neg">▼ Bearish (-)</option>
            </select>
            <input
              type="number"
              step="0.1"
              min="0.5"
              max="20"
              value={customImpact}
              onChange={(e) => setCustomImpact(parseFloat(e.target.value) || 1)}
              className="w-16 px-2 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] font-mono text-center"
            />
            <span className="text-xs text-[#FFFAF1]/60 font-mono">%</span>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-2 px-3 text-xs font-bold btn-hollywood-primary rounded-lg transition-colors shadow"
            >
              Broadcast Shock
            </button>
          </div>
        </form>
      </div>

      {/* Main News Layout: Articles & Quick Profiles */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* News Feed Stream (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <h2 className="text-base font-bold text-[#FFFAF1] tracking-tight">
            Verified Hollywood Reporting Wire
          </h2>

          <div className="space-y-3">
            {allNews.map((item, idx) => {
              const isPos = item.impactType === 'positive';
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/40 hover:border-[#D4AF37]/60 transition-all flex flex-col sm:flex-row items-start justify-between gap-4 shadow-xl"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <img
                        src={item.figure.avatar}
                        alt={item.figure.name}
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 rounded-full object-cover border border-[#D4AF37]"
                      />
                      <span className="font-bold text-xs text-[#FFFAF1]">
                        {item.figure.name}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#7C1D5C]/60 text-[#F5C451] border border-[#D4AF37]/30">
                        ${item.figure.ticker}
                      </span>
                      <span className="text-[10px] text-[#FFFAF1]/50 font-mono">· {item.source} · {item.timeAgo}</span>
                    </div>

                    <h3 className="text-sm font-semibold text-[#FFFAF1] leading-snug">
                      {item.headline}
                    </h3>

                    <p className="text-xs text-[#FFFAF1]/70 leading-relaxed">
                      Confirmed reports impact social and public sentiment ratings on the POP Market exchange, adjusting {item.figure.name}’s 24-hour trading candlestick.
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-2 shrink-0">
                    <div
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1 ${
                        isPos
                          ? 'bg-[#2DD4BF]/15 text-[#2DD4BF] border border-[#2DD4BF]/30'
                          : 'bg-[#FF6B6B]/15 text-[#FF6B6B] border border-[#FF6B6B]/30'
                      }`}
                    >
                      {isPos ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                      <span>
                        {isPos ? '+' : ''}
                        {item.impactPercent}% Candle
                      </span>
                    </div>

                    <button
                      onClick={() => onOpenDetail(item.figure)}
                      className="text-xs text-[#D4AF37] hover:text-[#F5C451] hover:underline font-semibold"
                    >
                      Inspect Profile →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Public Figure Profiles with media links (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-base font-bold text-[#FFFAF1] tracking-tight">
            Quick Figure Profiles & Media Links
          </h2>

          <div className="space-y-3.5">
            {figures.slice(0, 8).map((fig) => (
              <div
                key={fig.id}
                className="p-4 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/40 space-y-3 shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={fig.avatar}
                    alt={fig.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover border border-[#D4AF37]"
                  />
                  <div>
                    <div className="font-bold text-sm text-[#FFFAF1]">{fig.name}</div>
                    <div className="text-xs text-[#D4AF37] font-mono">
                      ${fig.ticker} · {fig.category}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#FFFAF1]/70 line-clamp-2 leading-relaxed">
                  {fig.bio}
                </p>

                <div className="pt-2 border-t border-[#7C1D5C]/30 flex items-center justify-between text-xs">
                  <span className="font-mono text-[#FFFAF1] font-bold">
                    Ᵽ {fig.currentPrice.toFixed(2)}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOpenDetail(fig)}
                      className="px-2.5 py-1 rounded bg-[#11070D] text-[#FFFAF1]/80 hover:text-[#FFFAF1] transition-colors border border-[#7C1D5C]/40"
                    >
                      Intel
                    </button>
                    <button
                      onClick={() => onOpenTrade(fig)}
                      className="px-3 py-1 rounded btn-hollywood-primary font-bold shadow-sm"
                    >
                      Trade
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
