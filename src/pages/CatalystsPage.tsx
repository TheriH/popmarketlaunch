import React, { useState } from 'react';
import { CELEBRITY_BASKETS, EVENT_CATALYSTS } from '../data/mockData';
import { CelebrityBasket, EventCatalyst, PublicFigure } from '../types';
import {
  Calendar,
  Layers,
  TrendingUp,
  TrendingDown,
  Sparkles,
  Zap,
  ArrowUpRight,
  ShieldAlert,
  Flame,
  Check,
} from 'lucide-react';

interface CatalystsPageProps {
  figures: PublicFigure[];
  onOpenTrade: (figure: PublicFigure) => void;
  onOpenDetail: (figure: PublicFigure) => void;
  onTradeBasket: (basket: CelebrityBasket) => void;
}

export const CatalystsPage: React.FC<CatalystsPageProps> = ({
  figures,
  onOpenTrade,
  onOpenDetail,
  onTradeBasket,
}) => {
  const [basketBought, setBasketBought] = useState<string | null>(null);

  const handleBuyBasket = (basket: CelebrityBasket) => {
    onTradeBasket(basket);
    setBasketBought(basket.id);
    setTimeout(() => setBasketBought(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      {/* Header */}
      <div className="border-b border-[#7C1D5C]/40 pb-6 space-y-2">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#D4AF37]">
          <Calendar className="w-4 h-4 text-[#E21D48]" />
          <span>HOLLYWOOD EVENT CATALYSTS & THEMATIC BASKETS</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#FFFAF1] tracking-tight">
          Event Horizon & Thematic Baskets
        </h1>
        <p className="text-xs text-[#FFFAF1]/70 max-w-2xl leading-relaxed">
          Anticipate major real-world cultural drivers—Oscars, concert tours, product drops, and championship finals—or invest in diversified celebrity sector index funds.
        </p>
      </div>

      {/* Thematic Celebrity Index Baskets */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#FFFAF1] flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#D4AF37]" />
              <span>Hollywood Thematic Index Baskets</span>
            </h2>
            <p className="text-xs text-[#FFFAF1]/60">
              One-click diversified exposure across curated cultural sectors.
            </p>
          </div>
          <span className="text-xs font-mono text-[#D4AF37]">4 Baskets Live</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CELEBRITY_BASKETS.map((basket) => {
            const isUp = basket.change24h >= 0;
            const isBought = basketBought === basket.id;

            return (
              <div
                key={basket.id}
                className="p-6 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 hover:border-[#D4AF37] transition-all flex flex-col justify-between space-y-5 shadow-xl group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#7C1D5C]/60 text-[#D4AF37] border border-[#D4AF37]/30">
                      ${basket.ticker}
                    </span>
                    <span
                      className={`text-xs font-mono font-bold flex items-center gap-0.5 ${
                        isUp ? 'text-[#2DD4BF]' : 'text-[#FF6B6B]'
                      }`}
                    >
                      {isUp ? '+' : ''}
                      {basket.change24h}%
                    </span>
                  </div>

                  <h3 className="font-extrabold text-base text-[#FFFAF1] group-hover:text-[#F5C451] transition-colors">
                    {basket.name}
                  </h3>

                  <p className="text-xs text-[#FFFAF1]/70 leading-relaxed">
                    {basket.description}
                  </p>

                  {/* Components */}
                  <div className="pt-2 border-t border-[#7C1D5C]/30 space-y-1">
                    <div className="text-[10px] text-[#FFFAF1]/50 uppercase font-mono">
                      Basket Components
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {basket.components.map((comp) => (
                        <span
                          key={comp}
                          className="px-1.5 py-0.5 rounded bg-[#11070D] border border-[#7C1D5C]/40 text-[10px] font-mono text-[#FFFAF1]"
                        >
                          ${comp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#7C1D5C]/30 space-y-3">
                  <div className="flex items-baseline justify-between font-mono">
                    <span className="text-[11px] text-[#FFFAF1]/60">Basket Index:</span>
                    <span className="text-lg font-bold text-[#FFFAF1]">
                      Ᵽ {basket.price.toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={() => handleBuyBasket(basket)}
                    className="w-full py-2.5 rounded-xl font-bold text-xs btn-hollywood-primary flex items-center justify-center gap-1.5 shadow"
                  >
                    {isBought ? (
                      <>
                        <Check className="w-4 h-4 text-[#F5C451]" />
                        <span>Basket Acquired!</span>
                      </>
                    ) : (
                      <>
                        <span>Trade ${basket.ticker} Basket</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Event Horizon / Catalyst Calendar */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-[#FFFAF1] flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#E21D48]" />
            <span>Upcoming Cultural Catalyst Schedule</span>
          </h2>
          <p className="text-xs text-[#FFFAF1]/60">
            Real-world red carpets, award galas, and orbital milestones with estimated stock volatility.
          </p>
        </div>

        <div className="rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#11070D] text-[#FFFAF1]/60 uppercase font-mono border-b border-[#7C1D5C]/40 text-[10px]">
                <tr>
                  <th className="py-3.5 px-6">Event Catalyst</th>
                  <th className="py-3.5 px-6">Scheduled Date</th>
                  <th className="py-3.5 px-6">Primary Figure</th>
                  <th className="py-3.5 px-6 font-mono">Expected Volatility</th>
                  <th className="py-3.5 px-6">Consensus</th>
                  <th className="py-3.5 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#7C1D5C]/30">
                {EVENT_CATALYSTS.map((cat) => {
                  const fig = figures.find((f) => f.id === cat.figureId);

                  return (
                    <tr
                      key={cat.id}
                      className="hover:bg-[#7C1D5C]/20 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <div className="font-bold text-[#FFFAF1] text-sm">
                          {cat.title}
                        </div>
                        <div className="text-[11px] text-[#FFFAF1]/60 leading-snug">
                          {cat.description}
                        </div>
                      </td>

                      <td className="py-4 px-6 font-mono text-[#D4AF37] font-semibold whitespace-nowrap">
                        {cat.date}
                      </td>

                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#FFFAF1]">{cat.figureName}</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#11070D] text-[#D4AF37] border border-[#7C1D5C]/40">
                            ${cat.ticker}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-6 font-mono font-bold text-[#F5C451]">
                        {cat.expectedVolatility}
                      </td>

                      <td className="py-4 px-6">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                            cat.consensusSentiment === 'Bullish'
                              ? 'bg-[#2DD4BF]/20 text-[#2DD4BF] border border-[#2DD4BF]/40'
                              : 'bg-[#FF6B6B]/20 text-[#FF6B6B] border border-[#FF6B6B]/40'
                          }`}
                        >
                          {cat.consensusSentiment}
                        </span>
                      </td>

                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        {fig && (
                          <button
                            onClick={() => onOpenTrade(fig)}
                            className="px-3 py-1.5 text-xs font-bold btn-hollywood-primary rounded-lg shadow-sm"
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
        </div>
      </div>
    </div>
  );
};
