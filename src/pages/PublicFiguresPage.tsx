import React, { useState } from 'react';
import { FigureCategory, PublicFigure } from '../types';
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Search,
  Filter,
  PlusCircle,
  Award,
  DollarSign,
  Users,
  Newspaper,
  Check,
  X,
  Crown,
  Sparkles,
} from 'lucide-react';

interface PublicFiguresPageProps {
  figures: PublicFigure[];
  onOpenDetail: (figure: PublicFigure) => void;
  onOpenTrade: (figure: PublicFigure) => void;
  onRegisterFigure: (newFigure: PublicFigure) => void;
}

export const PublicFiguresPage: React.FC<PublicFiguresPageProps> = ({
  figures,
  onOpenDetail,
  onOpenTrade,
  onRegisterFigure,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<FigureCategory>('All');
  const [sortBy, setSortBy] = useState<'marketCap' | 'price' | 'gainers' | 'losers'>('marketCap');
  const [search, setSearch] = useState('');
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  // Form state for figure registration
  const [regForm, setRegForm] = useState({
    name: '',
    ticker: '',
    category: 'Creator' as FigureCategory,
    bio: '',
    netWorthStr: '$15 Million',
    followersStr: '12M',
    achievementsHeadline: 'Gold Creator Award · Forbes 30 Under 30',
  });

  const categories: FigureCategory[] = [
    'All',
    'Musician',
    'Actor',
    'Athlete',
    'Businessman',
    'Politician',
    'Creator',
  ];

  const filtered = figures
    .filter((f) => {
      const matchCat = selectedCategory === 'All' || f.category === selectedCategory;
      const matchSearch =
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.ticker.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price') return b.currentPrice - a.currentPrice;
      if (sortBy === 'gainers') return b.change24h - a.change24h;
      if (sortBy === 'losers') return a.change24h - b.change24h;
      return b.marketCap - a.marketCap;
    });

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regForm.name || !regForm.ticker) return;

    const newFigure: PublicFigure = {
      id: `figure-${Date.now()}`,
      ticker: regForm.ticker.toUpperCase().slice(0, 5),
      name: regForm.name,
      category: regForm.category,
      avatar: '/src/assets/images/taylor_swift_real_1792127077226.jpg',
      bio: regForm.bio || 'Recently listed public figure on the POP Market stock exchange.',
      currentPrice: 120.0,
      previousClose: 115.0,
      change24h: 4.3,
      marketCap: 12000000000,
      volume24h: 180000,
      allTimeHigh: 130.0,
      allTimeLow: 95.0,
      historicalPrices: [100, 105, 110, 115, 120],
      candleData: [
        { timestamp: '10:00', open: 115, high: 118, low: 114, close: 116 },
        { timestamp: '11:00', open: 116, high: 122, low: 115, close: 120 },
      ],
      parameters: {
        netWorth: {
          score: 80,
          valueString: regForm.netWorthStr,
          details: 'Self-reported and verified personal business equity.',
          weight: 30,
        },
        socialOpinion: {
          score: 85,
          sentimentLabel: 'Favorable',
          verifiedReportsCount: 340,
          details: 'Positive editorial coverage across major publications.',
          weight: 20,
        },
        publicOpinion: {
          score: 88,
          totalFollowers: regForm.followersStr,
          approvalRate: 86,
          details: 'High engagement across social channels.',
          weight: 15,
        },
        achievements: {
          score: 84,
          headline: regForm.achievementsHeadline,
          metrics: ['Verified category contributor', 'Published achievements index'],
          weight: 35,
        },
      },
      quickFacts: [
        'Officially onboarded into POP Market global registry',
        '30/20/15/35 parameter audit verified',
      ],
      spheresOfInfluence: [
        {
          name: 'Global Digital Reach',
          region: 'Worldwide',
          lat: 40.7128,
          lng: -74.006,
          strength: 'Dominant',
          description: 'Streaming and content consumption base.',
        },
      ],
      recentNews: [
        {
          id: `news-${Date.now()}`,
          headline: `${regForm.name} officially listed on POP Market exchange with initial valuation`,
          source: 'POP Market Wire',
          timeAgo: 'Just now',
          impactPercent: 2.1,
          impactType: 'positive',
        },
      ],
      careerMilestones: [{ year: '2026', event: 'Initial public stock listing on POP Market' }],
    };

    onRegisterFigure(newFigure);
    setShowRegisterModal(false);
    setRegForm({
      name: '',
      ticker: '',
      category: 'Creator',
      bio: '',
      netWorthStr: '$15 Million',
      followersStr: '12M',
      achievementsHeadline: '',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8 bg-[#11070D] text-[#FFFAF1]">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#7C1D5C]/40 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-[#F5C451]" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#FFFAF1] tracking-tight">
              All 20 World-Famous Figures
            </h1>
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-[#7C1D5C]/50 text-[#F5C451] border border-[#D4AF37]/40">
              {filtered.length} Listed
            </span>
          </div>
          <p className="text-xs text-[#FFFAF1]/70 mt-1 max-w-xl">
            Ranked by market valuation in POP Currency (Ᵽ) and calibrated against the 30/20/15/35 parameter matrix.
          </p>
        </div>

        <button
          onClick={() => setShowRegisterModal(true)}
          className="px-4 py-2.5 text-xs font-bold btn-hollywood-primary rounded-xl flex items-center gap-2 shadow-lg"
        >
          <PlusCircle className="w-4 h-4 text-[#F5C451]" />
          <span>Apply as Public Figure (IPO)</span>
        </button>
      </div>

      {/* Filter and Sort Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Categories */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#7C1D5C] text-[#F5C451] border border-[#D4AF37]'
                  : 'bg-[#1A0D17] text-[#FFFAF1]/60 hover:text-[#FFFAF1] border border-[#7C1D5C]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort & Search */}
        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-2 bg-[#1A0D17] border border-[#7C1D5C]/50 rounded-xl text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
          >
            <option value="marketCap">Sort: Highest Market Cap</option>
            <option value="price">Sort: Share Price (Ᵽ)</option>
            <option value="gainers">Sort: Top 24h Gainers</option>
            <option value="losers">Sort: Top 24h Dips</option>
          </select>

          <div className="relative min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-[#D4AF37] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search 20 figures..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 bg-[#1A0D17] border border-[#7C1D5C]/50 rounded-xl text-xs text-[#FFFAF1] placeholder-[#FFFAF1]/40 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>
      </div>

      {/* Public Figures Table */}
      <div className="rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#11070D] text-[#D4AF37] uppercase font-mono border-b border-[#7C1D5C]/40 text-[10px]">
              <tr>
                <th className="py-3.5 px-4"># Rank</th>
                <th className="py-3.5 px-4">Public Figure</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4 font-mono">Stock Price</th>
                <th className="py-3.5 px-4 font-mono">24h Change</th>
                <th className="py-3.5 px-4 font-mono hidden md:table-cell">Market Cap</th>
                <th className="py-3.5 px-4 hidden lg:table-cell">4-Param Score</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#7C1D5C]/30">
              {filtered.map((figure, idx) => {
                const isUp = figure.change24h >= 0;
                const compositeScore = Math.round(
                  figure.parameters.netWorth.score * 0.3 +
                    figure.parameters.socialOpinion.score * 0.2 +
                    figure.parameters.publicOpinion.score * 0.15 +
                    figure.parameters.achievements.score * 0.35
                );

                return (
                  <tr
                    key={figure.id}
                    className="hover:bg-[#7C1D5C]/20 transition-colors group"
                  >
                    <td className="py-4 px-4 font-mono text-[#D4AF37] font-bold">
                      {String(idx + 1).padStart(2, '0')}
                    </td>

                    <td className="py-4 px-4">
                      <div
                        onClick={() => onOpenDetail(figure)}
                        className="flex items-center gap-3 cursor-pointer"
                      >
                        <img
                          src={figure.avatar}
                          alt={figure.name}
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 rounded-full object-cover border border-[#7C1D5C] group-hover:border-[#D4AF37] transition-colors"
                        />
                        <div>
                          <div className="font-bold text-[#FFFAF1] text-sm group-hover:text-[#F5C451] transition-colors">
                            {figure.name}
                          </div>
                          <div className="text-[10px] text-[#FFFAF1]/50 font-mono">
                            ${figure.ticker}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 rounded bg-[#11070D] border border-[#7C1D5C]/40 text-[#D4AF37] font-mono text-[11px]">
                        {figure.category}
                      </span>
                    </td>

                    <td className="py-4 px-4 font-mono font-bold text-sm text-[#FFFAF1]">
                      Ᵽ {figure.currentPrice.toFixed(2)}
                    </td>

                    <td className="py-4 px-4 font-mono font-semibold">
                      <span
                        className={`inline-flex items-center gap-1 ${
                          isUp ? 'text-[#2DD4BF]' : 'text-[#FF6B6B]'
                        }`}
                      >
                        {isUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                        <span>
                          {isUp ? '+' : ''}
                          {figure.change24h.toFixed(1)}%
                        </span>
                      </span>
                    </td>

                    <td className="py-4 px-4 font-mono text-[#FFFAF1]/80 hidden md:table-cell">
                      Ᵽ {(figure.marketCap / 1e9).toFixed(1)}B
                    </td>

                    <td className="py-4 px-4 hidden lg:table-cell">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-[#11070D] h-1.5 rounded-full overflow-hidden border border-[#7C1D5C]/40">
                          <div
                            className="bg-gradient-to-r from-[#7C1D5C] to-[#2DD4BF] h-full rounded-full"
                            style={{ width: `${compositeScore}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs font-bold text-[#F5C451]">
                          {compositeScore}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onOpenDetail(figure)}
                          className="px-2.5 py-1 text-xs text-[#FFFAF1]/70 hover:text-[#FFFAF1] hover:bg-[#7C1D5C]/40 rounded-lg transition-colors border border-[#7C1D5C]/40"
                        >
                          Intel
                        </button>
                        <button
                          onClick={() => onOpenTrade(figure)}
                          className="px-3 py-1 text-xs font-bold btn-hollywood-primary rounded-lg flex items-center gap-1 shadow-sm"
                        >
                          <span>Trade</span>
                          <ArrowUpRight className="w-3 h-3 text-[#F5C451]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Public Figure Onboarding Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#11070D]/85 backdrop-blur-md">
          <div className="bg-[#1A0D17] border border-[#7C1D5C]/60 rounded-2xl max-w-lg w-full p-6 text-[#FFFAF1] shadow-2xl relative space-y-5 animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowRegisterModal(false)}
              className="absolute top-5 right-5 p-1.5 rounded-lg text-[#FFFAF1]/60 hover:text-[#FFFAF1] hover:bg-[#7C1D5C]/40 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#D4AF37]">
                <Award className="w-4 h-4 text-[#F5C451]" />
                <span>VALUATION ONBOARDING PROTOCOL</span>
              </div>
              <h3 className="text-lg font-bold text-[#FFFAF1] mt-1">
                Apply for POP Market Public Listing
              </h3>
              <p className="text-xs text-[#FFFAF1]/70 mt-1">
                Fill in verifiable information across our four parameters to calculate your opening stock price.
              </p>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                    Full Legal / Stage Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maya Lin"
                    value={regForm.name}
                    onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                    className="w-full px-3 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                    Preferred Ticker Symbol
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder="e.g. MLIN"
                    value={regForm.ticker}
                    onChange={(e) => setRegForm({ ...regForm, ticker: e.target.value.toUpperCase() })}
                    className="w-full px-3 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs font-mono text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                  Primary Sphere / Category
                </label>
                <select
                  value={regForm.category}
                  onChange={(e) => setRegForm({ ...regForm, category: e.target.value as any })}
                  className="w-full px-3 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="Musician">Musician</option>
                  <option value="Actor">Actor</option>
                  <option value="Athlete">Athlete</option>
                  <option value="Businessman">Businessman</option>
                  <option value="Politician">Politician</option>
                  <option value="Creator">Creator / Influencer</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                    1st: Verified Net Worth (30%)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="$25 Million"
                    value={regForm.netWorthStr}
                    onChange={(e) => setRegForm({ ...regForm, netWorthStr: e.target.value })}
                    className="w-full px-3 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                    3rd: Social Following (15%)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="4.8M Followers"
                    value={regForm.followersStr}
                    onChange={(e) => setRegForm({ ...regForm, followersStr: e.target.value })}
                    className="w-full px-3 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                  4th: Comparable Achievements (35%)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2x World Title, 18M YouTube Subs, Bestseller"
                  value={regForm.achievementsHeadline}
                  onChange={(e) => setRegForm({ ...regForm, achievementsHeadline: e.target.value })}
                  className="w-full px-3 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                  Brief Bio & Historical Footing
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="Summary of career trajectory and impact..."
                  value={regForm.bio}
                  onChange={(e) => setRegForm({ ...regForm, bio: e.target.value })}
                  className="w-full px-3 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl font-bold text-xs btn-hollywood-primary shadow-lg"
              >
                Submit Application for Valuation Review
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
