import React, { useState } from 'react';
import { PublicFigure, UserProfile, PortfolioPosition } from '../types';
import { StockChart } from '../components/StockChart';
import { InfluenceMap } from '../components/InfluenceMap';
import { ValuationBreakdown } from '../components/ValuationBreakdown';
import { SentimentMatrix } from '../components/SentimentMatrix';
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Search,
  Sparkles,
  Newspaper,
  Award,
  Wallet,
  Activity,
  ChevronRight,
  Crown,
  Flame,
} from 'lucide-react';

interface HomePageProps {
  figures: PublicFigure[];
  selectedFigure: PublicFigure;
  onSelectFigure: (figure: PublicFigure) => void;
  onOpenTrade: (figure: PublicFigure) => void;
  onOpenDetail: (figure: PublicFigure) => void;
  userProfile: UserProfile;
  portfolio: PortfolioPosition[];
  onNavigate: (page: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  figures,
  selectedFigure,
  onSelectFigure,
  onOpenTrade,
  onOpenDetail,
  userProfile,
  portfolio,
  onNavigate,
  searchQuery,
  setSearchQuery,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const holdingsValue = portfolio.reduce((total, position) => total + position.totalValue, 0);
  const portfolioValue = holdingsValue + userProfile.popCurrencyBalance;
  const topMovers = [...figures].sort((a, b) => b.change24h - a.change24h).slice(0, 3);


  const filteredFigures = figures.filter((f) => {
    const matchesCat =
      selectedCategory === 'All' || f.category === selectedCategory;
    const matchesSearch =
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.ticker.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const categories = [
    'All',
    'Musician',
    'Actor',
    'Athlete',
    'Businessman',
    'Director',
    'Creator',
  ];

  return (
    <div className="space-y-8 pb-16 bg-[#11070D] text-[#FFFAF1]">
      <section className="bg-gradient-to-b from-[#1A0D17] to-[#11070D] border-b border-[#7C1D5C]/40 px-4 sm:px-6 py-7 lg:py-9">
        <div className="max-w-7xl mx-auto space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#D4AF37]">POP Market · Celebrity Stock Exchange</p>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold">Trade the Culture. Invest in Icons.</h1>
              <p className="text-sm text-[#FFFAF1]/65 max-w-2xl">Discover trending celebrities, follow simulated prices, and build your virtual portfolio. No real money involved.</p>
            </div>
            <button onClick={() => onNavigate('figures')} className="self-start lg:self-center px-5 py-3 rounded-xl btn-hollywood-primary text-sm font-bold flex items-center gap-2">Explore & Trade Celebrities <ArrowUpRight className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button onClick={() => onNavigate('wallet')} className="text-left bg-[#1A0D17] border border-[#7C1D5C]/50 hover:border-[#D4AF37] rounded-xl p-4">
              <div className="flex justify-between items-center text-xs text-[#FFFAF1]/60"><span>Available Wallet</span><Wallet className="w-4 h-4 text-[#D4AF37]" /></div>
              <p className="text-xl sm:text-2xl font-extrabold font-mono text-[#F5C451] mt-2">Ᵽ {userProfile.popCurrencyBalance.toLocaleString('en-US', {minimumFractionDigits:2,maximumFractionDigits:2})}</p>
              <span className="text-xs text-[#D4AF37]">View wallet →</span>
            </button>
            <button onClick={() => onNavigate('wallet')} className="text-left bg-[#1A0D17] border border-[#7C1D5C]/50 hover:border-[#D4AF37] rounded-xl p-4">
              <div className="flex justify-between items-center text-xs text-[#FFFAF1]/60"><span>Total Portfolio Value</span><TrendingUp className="w-4 h-4 text-[#D4AF37]" /></div>
              <p className="text-xl sm:text-2xl font-extrabold font-mono text-[#FFFAF1] mt-2">Ᵽ {portfolioValue.toLocaleString('en-US', {minimumFractionDigits:2,maximumFractionDigits:2})}</p>
              <span className="text-xs text-[#D4AF37]">Wallet + holdings →</span>
            </button>
            <button onClick={() => onNavigate('wallet')} className="text-left bg-[#1A0D17] border border-[#7C1D5C]/50 hover:border-[#D4AF37] rounded-xl p-4">
              <div className="flex justify-between items-center text-xs text-[#FFFAF1]/60"><span>Your Celebrity Holdings</span><Crown className="w-4 h-4 text-[#D4AF37]" /></div>
              <p className="text-xl sm:text-2xl font-extrabold text-[#FFFAF1] mt-2">{portfolio.length} <span className="text-sm font-normal text-[#FFFAF1]/60">positions</span></p>
              <span className="text-xs text-[#D4AF37]">{portfolio.length ? 'View your holdings →' : 'Make your first trade →'}</span>
            </button>
          </div>
          <div className="bg-[#1A0D17]/75 rounded-xl border border-[#7C1D5C]/30 p-3 flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-xs font-semibold text-[#D4AF37] shrink-0">Trending in this demo</span>
            <div className="flex flex-wrap gap-2">
              {topMovers.map(figure => <button key={figure.id} onClick={() => { onSelectFigure(figure); onOpenTrade(figure); }} className="rounded-lg px-3 py-2 bg-[#11070D] border border-[#7C1D5C]/50 hover:border-[#F5C451] flex items-center gap-2 text-xs">
                <span className="font-semibold">{figure.ticker}</span><span className="text-[#2DD4BF]">+{figure.change24h.toFixed(1)}%</span><span className="text-[#D4AF37]">Trade ↗</span>
              </button>)}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Suggested Feature: Hollywood Sentiment & Cultural Momentum Matrix */}
        <SentimentMatrix
          figures={figures}
          onOpenDetail={onOpenDetail}
          onOpenTrade={onOpenTrade}
        />

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#7C1D5C] text-[#F5C451] border border-[#D4AF37]'
                    : 'bg-[#1A0D17] text-[#FFFAF1]/70 hover:text-[#FFFAF1] border border-[#7C1D5C]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-auto sm:min-w-[240px]">
            <Search className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name or ticker (e.g. BEYON, CR7)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[#1A0D17] border border-[#7C1D5C]/60 rounded-xl text-xs text-[#FFFAF1] placeholder-[#FFFAF1]/40 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        {/* Central Stock Market Reporting Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Stage (8 cols): Central Graph & Figure Focus */}
          <div className="lg:col-span-8 space-y-6">
            {/* Main Featured Graph Card */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-extrabold text-[#FFFAF1] tracking-tight">
                    Price chart: {selectedFigure.name} (${selectedFigure.ticker})
                  </h2>
                  <span className="text-[11px] font-mono text-[#2DD4BF] font-semibold">
                    Simulated data
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenDetail(selectedFigure)}
                    className="text-xs font-bold text-[#F5C451] hover:underline"
                  >
                    View Profile
                  </button>
                  <button
                    onClick={() => onOpenTrade(selectedFigure)}
                    className="px-3.5 py-1.5 text-xs font-bold btn-hollywood-primary rounded-xl flex items-center gap-1 shadow-md"
                  >
                    <span>Trade</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Hollywood Sentiment Velvet Plum Graph */}
              <StockChart figure={selectedFigure} height={320} />
            </div>

            {/* 4 Parameter Valuation Scorecard */}
            <ValuationBreakdown
              parameters={selectedFigure.parameters}
              ticker={selectedFigure.ticker}
            />

            {/* Spheres of Influence Map */}
            <InfluenceMap figure={selectedFigure} />
          </div>

          {/* Right Sidebar (4 cols): All 20 Figures & Trending Paparazzi Wire */}
          <div className="lg:col-span-4 space-y-6">
            {/* Top Listed Figures List */}
            <div className="p-5 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/40 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#7C1D5C]/30 pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#D4AF37]" />
                  <h3 className="text-sm font-bold text-[#FFFAF1]">Listed Celebrities</h3>
                </div>
                <span className="text-xs text-[#D4AF37] font-mono">Ranked by Cap</span>
              </div>

              <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
                {filteredFigures.map((fig, idx) => {
                  const isSelected = selectedFigure.id === fig.id;
                  const isUp = fig.change24h >= 0;

                  return (
                    <div
                      key={fig.id}
                      onClick={() => onSelectFigure(fig)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-[#7C1D5C]/40 border-[#D4AF37] shadow-lg'
                          : 'bg-[#11070D] border-[#7C1D5C]/30 hover:border-[#D4AF37]/50 hover:bg-[#1A0D17]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[11px] font-mono text-[#D4AF37] font-bold w-4">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <img
                          src={fig.avatar}
                          alt={fig.name}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]/60 shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#FFFAF1] truncate">
                            {fig.name}
                          </div>
                          <div className="text-[10px] text-[#FFFAF1]/50 font-mono">
                            ${fig.ticker} · {fig.category}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-xs font-bold font-mono text-[#FFFAF1]">
                          Ᵽ {fig.currentPrice.toFixed(2)}
                        </div>
                        <div
                          className={`text-[11px] font-mono font-bold flex items-center justify-end gap-0.5 ${
                            isUp ? 'text-[#2DD4BF]' : 'text-[#FF6B6B]'
                          }`}
                        >
                          {isUp ? '+' : ''}
                          {fig.change24h.toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => onNavigate('figures')}
                className="w-full py-2.5 text-center text-xs font-bold text-[#D4AF37] hover:text-[#F5C451] bg-[#11070D] hover:bg-[#7C1D5C]/40 rounded-xl transition-colors border border-[#7C1D5C]/50"
              >
                View Full 20 Public Figures Table →
              </button>
            </div>

            {/* Breaking Affairs & Paparazzi News Feed */}
            <div className="p-5 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/40 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#7C1D5C]/30 pb-3">
                <div className="flex items-center gap-2">
                  <Newspaper className="w-4 h-4 text-[#F5C451]" />
                  <h3 className="text-sm font-bold text-[#FFFAF1]">Paparazzi & News Wire</h3>
                </div>
                <button
                  onClick={() => onNavigate('news')}
                  className="text-xs text-[#F5C451] hover:underline"
                >
                  All News
                </button>
              </div>

              <div className="space-y-3">
                {selectedFigure.recentNews.map((news) => (
                  <div
                    key={news.id}
                    className="p-3.5 rounded-xl bg-[#11070D] border border-[#7C1D5C]/40 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#FFFAF1]/60">
                      <span>{news.source}</span>
                      <span
                        className={
                          news.impactType === 'positive'
                            ? 'text-[#2DD4BF] font-bold'
                            : 'text-[#FF6B6B] font-bold'
                        }
                      >
                        {news.impactType === 'positive' ? '+' : ''}
                        {news.impactPercent}% Candle
                      </span>
                    </div>
                    <p className="text-xs text-[#FFFAF1] font-medium leading-snug">
                      {news.headline}
                    </p>
                    <div className="text-[10px] text-[#D4AF37] font-mono">
                      {news.timeAgo}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
