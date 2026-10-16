import { imageUrl } from './imageAssets';
import React, { useState } from 'react';
import {
  ChatPost,
  PortfolioPosition,
  PublicFigure,
  Transaction,
  UserProfile,
} from './types';
import {
  INITIAL_CHAT_POSTS,
  INITIAL_PUBLIC_FIGURES,
  INITIAL_USER_PROFILE,
} from './data/mockData';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { PublicFiguresPage } from './pages/PublicFiguresPage';
import { NewsPage } from './pages/NewsPage';
import { ChatPage } from './pages/ChatPage';
import { WalletPage } from './pages/WalletPage';
import { ProfilePage } from './pages/ProfilePage';
import { AboutPage } from './pages/AboutPage';
import { CatalystsPage } from './pages/CatalystsPage';
import { TradeModal } from './components/TradeModal';
import { FigureDetailModal } from './components/FigureDetailModal';
import { CompareModal } from './components/CompareModal';
import { AiBotDrawer } from './components/AiBotDrawer';
import {
  CheckCircle2,
  Search,
  X,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Bot,
  Crown,
} from 'lucide-react';

const resolveAssetUrl = (source: string) => {
  if (!source.startsWith('/src/assets/')) return source;

  return new URL(`./assets/${source.replace('/src/assets/', '')}`, import.meta.url).href;
};

const initialFigures = INITIAL_PUBLIC_FIGURES.map((figure) => ({
  ...figure,
  avatar: resolveAssetUrl(figure.avatar),
}));

export default function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [figures, setFigures] = useState<PublicFigure[]>(initialFigures);
  const [selectedFigure, setSelectedFigure] = useState<PublicFigure>(initialFigures[0]);
  const [userProfile, setUserProfile] = useState<UserProfile>(
    INITIAL_USER_PROFILE
  );

  // Initial user portfolio
  const [portfolio, setPortfolio] = useState<PortfolioPosition[]>([
    {
      figureId: 'taylor-swift',
      ticker: 'TSWFT',
      name: 'Taylor Swift',
      category: 'Musician',
      avatar: resolveAssetUrl('/src/assets/images/taylor_swift_real_1792127077226.jpg'),
      shares: 12,
      averageBuyPrice: 790.0,
      currentPrice: 842.5,
      totalValue: 12 * 842.5,
      pnl: 12 * (842.5 - 790.0),
      pnlPercent: ((842.5 - 790.0) / 790.0) * 100,
    },
    {
      figureId: 'kylian-mbappe',
      ticker: 'MBAP',
      name: 'Kylian Mbappé',
      category: 'Athlete',
      avatar: resolveAssetUrl('/src/assets/images/figure_world_athlete_1792123234435.jpg'),
      shares: 15,
      averageBuyPrice: 580.0,
      currentPrice: 620.0,
      totalValue: 15 * 620.0,
      pnl: 15 * (620.0 - 580.0),
      pnlPercent: ((620.0 - 580.0) / 580.0) * 100,
    },
  ]);

  // Initial transactions
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 'tx-101',
      type: 'BUY',
      ticker: 'TSWFT',
      name: 'Taylor Swift',
      shares: 12,
      price: 790.0,
      totalAmount: 9480.0,
      timestamp: '2026-10-14 14:22',
      status: 'Completed',
    },
    {
      id: 'tx-102',
      type: 'BUY',
      ticker: 'MBAP',
      name: 'Kylian Mbappé',
      shares: 15,
      price: 580.0,
      totalAmount: 8700.0,
      timestamp: '2026-10-15 09:10',
      status: 'Completed',
    },
    {
      id: 'tx-103',
      type: 'DEPOSIT',
      name: 'Vault Credit Line',
      totalAmount: 50000.0,
      timestamp: '2026-10-13 18:00',
      status: 'Completed',
    },
  ]);

  const [chatPosts, setChatPosts] = useState<ChatPost[]>(INITIAL_CHAT_POSTS);

  // Modals
  const [tradeFigure, setTradeFigure] = useState<PublicFigure | null>(null);
  const [detailFigure, setDetailFigure] = useState<PublicFigure | null>(null);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isAiBotOpen, setIsAiBotOpen] = useState(false);
  const [searchOverlayOpen, setSearchOverlayOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Trade Execution Logic
  const handleExecuteTrade = (
    fig: PublicFigure,
    type: 'BUY' | 'SELL',
    shares: number,
    totalAmount: number
  ) => {
    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');

    if (type === 'BUY') {
      setUserProfile((prev) => ({
        ...prev,
        popCurrencyBalance: prev.popCurrencyBalance - totalAmount,
      }));

      setPortfolio((prev) => {
        const existing = prev.find((p) => p.figureId === fig.id);
        if (existing) {
          const newShares = existing.shares + shares;
          const newTotalCost = existing.averageBuyPrice * existing.shares + totalAmount;
          const newAvg = newTotalCost / newShares;
          return prev.map((p) =>
            p.figureId === fig.id
              ? {
                  ...p,
                  shares: newShares,
                  averageBuyPrice: newAvg,
                  totalValue: newShares * fig.currentPrice,
                  pnl: newShares * (fig.currentPrice - newAvg),
                  pnlPercent: ((fig.currentPrice - newAvg) / newAvg) * 100,
                }
              : p
          );
        } else {
          return [
            ...prev,
            {
              figureId: fig.id,
              ticker: fig.ticker,
              name: fig.name,
              category: fig.category,
              avatar: resolveAssetUrl(fig.avatar),
              shares,
              averageBuyPrice: fig.currentPrice,
              currentPrice: fig.currentPrice,
              totalValue: shares * fig.currentPrice,
              pnl: 0,
              pnlPercent: 0,
            },
          ];
        }
      });

      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          type: 'BUY',
          ticker: fig.ticker,
          name: fig.name,
          shares,
          price: fig.currentPrice,
          totalAmount,
          timestamp: nowStr,
          status: 'Completed',
        },
        ...prev,
      ]);

      showToast(`Bought ${shares} shares of ${fig.name} ($${fig.ticker})`);
    } else {
      setUserProfile((prev) => ({
        ...prev,
        popCurrencyBalance: prev.popCurrencyBalance + totalAmount,
      }));

      setPortfolio((prev) => {
        const existing = prev.find((p) => p.figureId === fig.id);
        if (!existing) return prev;

        const remaining = existing.shares - shares;
        if (remaining <= 0) {
          return prev.filter((p) => p.figureId !== fig.id);
        } else {
          return prev.map((p) =>
            p.figureId === fig.id
              ? {
                  ...p,
                  shares: remaining,
                  totalValue: remaining * fig.currentPrice,
                  pnl: remaining * (fig.currentPrice - p.averageBuyPrice),
                  pnlPercent:
                    ((fig.currentPrice - p.averageBuyPrice) / p.averageBuyPrice) * 100,
                }
              : p
          );
        }
      });

      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          type: 'SELL',
          ticker: fig.ticker,
          name: fig.name,
          shares,
          price: fig.currentPrice,
          totalAmount,
          timestamp: nowStr,
          status: 'Completed',
        },
        ...prev,
      ]);

      showToast(`Sold ${shares} shares of ${fig.name} ($${fig.ticker})`);
    }
  };

  // Breaking Event Simulation Logic (Real-time Candle reaction)
  const handleSimulateNews = (
    figureId: string,
    headline: string,
    impactPercent: number,
    isPositive: boolean
  ) => {
    const factor = isPositive ? 1 + impactPercent / 100 : 1 - Math.abs(impactPercent) / 100;

    setFigures((prev) =>
      prev.map((f) => {
        if (f.id !== figureId) return f;

        const newPrice = Math.round(f.currentPrice * factor * 10) / 10;
        const newHist = [...f.historicalPrices.slice(1), newPrice];
        const newCandle = {
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          open: f.currentPrice,
          high: Math.max(f.currentPrice, newPrice) * 1.01,
          low: Math.min(f.currentPrice, newPrice) * 0.99,
          close: newPrice,
        };

        const updatedNews = [
          {
            id: `news-${Date.now()}`,
            headline,
            source: 'POP Breaking Wire',
            timeAgo: 'Just now',
            impactPercent: Math.abs(impactPercent),
            impactType: (isPositive ? 'positive' : 'negative') as any,
          },
          ...f.recentNews,
        ];

        return {
          ...f,
          currentPrice: newPrice,
          change24h: f.change24h + (isPositive ? impactPercent : -Math.abs(impactPercent)),
          historicalPrices: newHist,
          candleData: [...f.candleData.slice(1), newCandle],
          recentNews: updatedNews,
        };
      })
    );

    // Also update selectedFigure if matches
    if (selectedFigure.id === figureId) {
      setSelectedFigure((prev) => {
        const newPrice = Math.round(prev.currentPrice * factor * 10) / 10;
        return {
          ...prev,
          currentPrice: newPrice,
          change24h: prev.change24h + (isPositive ? impactPercent : -Math.abs(impactPercent)),
          historicalPrices: [...prev.historicalPrices.slice(1), newPrice],
        };
      });
    }

    showToast(
      `Breaking: ${headline} (${isPositive ? '+' : '-'}${Math.abs(impactPercent)}% Candle Reaction)`
    );
  };

  const handleDeposit = (amt: number) => {
    setUserProfile((prev) => ({
      ...prev,
      popCurrencyBalance: prev.popCurrencyBalance + amt,
    }));
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        type: 'DEPOSIT',
        name: 'Deposit via Bank Bridge',
        totalAmount: amt,
        timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
        status: 'Completed',
      },
      ...prev,
    ]);
    showToast(`Deposited Ᵽ ${amt.toLocaleString()} to liquid POP wallet`);
  };

  const handleWithdraw = (amt: number) => {
    setUserProfile((prev) => ({
      ...prev,
      popCurrencyBalance: prev.popCurrencyBalance - amt,
    }));
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        type: 'WITHDRAW',
        name: 'Withdraw to Bank',
        totalAmount: amt,
        timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
        status: 'Completed',
      },
      ...prev,
    ]);
    showToast(`Withdrew Ᵽ ${amt.toLocaleString()} to ${userProfile.bankName}`);
  };

  const handleAddPost = (newPost: Omit<ChatPost, 'id' | 'timestamp' | 'likes'>) => {
    setChatPosts((prev) => [
      {
        ...newPost,
        id: `post-${Date.now()}`,
        timestamp: 'Just now',
        likes: 1,
      },
      ...prev,
    ]);
    showToast('Analysis posted to public trading floor');
  };

  const handleRegisterFigure = (newFig: PublicFigure) => {
    setFigures((prev) => [newFig, ...prev]);
    showToast(`Successfully onboarded ${newFig.name} ($${newFig.ticker}) to exchange!`);
  };

  // Find owned shares for trade modal
  const ownedSharesForActive = tradeFigure
    ? portfolio.find((p) => p.figureId === tradeFigure.id)?.shares || 0
    : 0;

  return (
    <div className="min-h-screen bg-[#11070D] text-[#FFFAF1] flex flex-col font-sans selection:bg-[#7C1D5C] selection:text-[#F5C451]">
      {/* Navbar with 3-Zone contract */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        userProfile={userProfile}
        onOpenAiBot={() => setIsAiBotOpen(true)}
        onOpenProfile={() => setActivePage('profile')}
        onSearchClick={() => setSearchOverlayOpen(true)}
        onOpenCompare={() => setIsCompareOpen(true)}
      />

      {/* Main Page Routing */}
      <main className="flex-1 bg-[#11070D]">
        {activePage === 'home' && (
          <HomePage
            figures={figures}
            selectedFigure={selectedFigure}
            onSelectFigure={(f) => setSelectedFigure(f)}
            onOpenTrade={(f) => setTradeFigure(f)}
            onOpenDetail={(f) => setDetailFigure(f)}
            userProfile={userProfile}
            onNavigate={(p) => setActivePage(p)}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}

        {activePage === 'figures' && (
          <PublicFiguresPage
            figures={figures}
            onOpenDetail={(f) => setDetailFigure(f)}
            onOpenTrade={(f) => setTradeFigure(f)}
            onRegisterFigure={handleRegisterFigure}
          />
        )}

        {activePage === 'catalysts' && (
          <CatalystsPage
            figures={figures}
            onOpenTrade={(f) => setTradeFigure(f)}
            onOpenDetail={(f) => setDetailFigure(f)}
            onTradeBasket={(basket) => {
              showToast(`Acquired 1 Index Unit of ${basket.name} ($${basket.ticker})`);
            }}
          />
        )}

        {activePage === 'news' && (
          <NewsPage
            figures={figures}
            onOpenDetail={(f) => setDetailFigure(f)}
            onOpenTrade={(f) => setTradeFigure(f)}
            onSimulateNews={handleSimulateNews}
          />
        )}

        {activePage === 'chat' && (
          <ChatPage
            posts={chatPosts}
            onAddPost={handleAddPost}
            figures={figures}
            onOpenTrade={(f) => setTradeFigure(f)}
          />
        )}

        {activePage === 'wallet' && (
          <WalletPage
            userProfile={userProfile}
            portfolio={portfolio}
            transactions={transactions}
            onOpenTrade={(f) => setTradeFigure(f)}
            figures={figures}
            onDeposit={handleDeposit}
            onWithdraw={handleWithdraw}
          />
        )}

        {activePage === 'profile' && (
          <ProfilePage
            userProfile={userProfile}
            onUpdateProfile={(updated) => {
              setUserProfile((prev) => ({ ...prev, ...updated }));
              showToast('Profile information updated');
            }}
          />
        )}

        {activePage === 'about' && <AboutPage />}
      </main>

      {/* Trade Modal */}
      {tradeFigure && (
        <TradeModal
          figure={tradeFigure}
          userBalance={userProfile.popCurrencyBalance}
          ownedShares={ownedSharesForActive}
          onClose={() => setTradeFigure(null)}
          onExecuteTrade={handleExecuteTrade}
        />
      )}

      {/* Public Figure Detail Modal */}
      {detailFigure && (
        <FigureDetailModal
          figure={detailFigure}
          onClose={() => setDetailFigure(null)}
          onOpenTrade={(f) => {
            setDetailFigure(null);
            setTradeFigure(f);
          }}
        />
      )}

      {/* Head-to-Head Celebrity Compare Modal */}
      {isCompareOpen && (
        <CompareModal
          figures={figures}
          initialFigureA={figures[0]}
          initialFigureB={figures[1]}
          onClose={() => setIsCompareOpen(false)}
          onOpenTrade={(f) => {
            setIsCompareOpen(false);
            setTradeFigure(f);
          }}
        />
      )}

      {/* AI Bot Guide & Contact Drawer */}
      <AiBotDrawer
        isOpen={isAiBotOpen}
        onClose={() => setIsAiBotOpen(false)}
        figures={figures}
        onNavigatePage={(p) => setActivePage(p)}
      />

      {/* Global Quick Search Overlay */}
      {searchOverlayOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-[#11070D]/90 backdrop-blur-md">
          <div className="bg-[#1A0D17] border border-[#7C1D5C]/60 rounded-2xl max-w-lg w-full p-5 text-[#FFFAF1] shadow-2xl relative space-y-4">
            <div className="flex items-center justify-between border-b border-[#7C1D5C]/30 pb-3">
              <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-mono">
                <Search className="w-4 h-4 text-[#F5C451]" />
                <span>Search 20 Public Figures on POP Market</span>
              </div>
              <button
                onClick={() => setSearchOverlayOpen(false)}
                className="p-1 text-[#FFFAF1]/60 hover:text-[#FFFAF1]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              type="text"
              autoFocus
              placeholder="Search by name, ticker, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#11070D] border border-[#7C1D5C]/50 rounded-xl text-sm text-[#FFFAF1] placeholder-[#FFFAF1]/40 focus:outline-none focus:border-[#D4AF37]"
            />

            <div className="space-y-1.5 max-h-60 overflow-y-auto">
              {figures
                .filter(
                  (f) =>
                    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    f.ticker.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((fig) => (
                  <div
                    key={fig.id}
                    onClick={() => {
                      setSelectedFigure(fig);
                      setDetailFigure(fig);
                      setSearchOverlayOpen(false);
                    }}
                    className="p-2.5 rounded-xl hover:bg-[#7C1D5C]/30 flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={resolveAssetUrl(fig.avatar)}
                        alt={fig.name}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full object-cover border border-[#D4AF37]"
                      />
                      <div>
                        <div className="text-xs font-bold text-[#FFFAF1]">{fig.name}</div>
                        <div className="text-[10px] text-[#D4AF37] font-mono">
                          ${fig.ticker} · {fig.category}
                        </div>
                      </div>
                    </div>
                    <div className="font-mono text-xs font-bold text-[#FFFAF1]">
                      Ᵽ {fig.currentPrice.toFixed(2)}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Button for AI Guide */}
      <button
        onClick={() => setIsAiBotOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-[#7C1D5C] text-[#FFFAF1] border border-[#D4AF37]/50 shadow-2xl hover:bg-[#E21D48] transition-all group"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#2DD4BF] animate-pulse" />
        <span className="text-xs font-bold font-mono">AI Hollywood Guide</span>
      </button>

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 px-4 py-2.5 bg-[#1A0D17] border border-[#D4AF37]/60 text-[#FFFAF1] text-xs font-semibold rounded-xl shadow-2xl animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Quiet Footer */}
      <footer className="bg-[#11070D] border-t border-[#7C1D5C]/40 py-8 text-[#FFFAF1]/60 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#FFFAF1]">POP Market</span>
            <span className="text-[#D4AF37]">·</span>
            <span>The World’s First Public Figure Equity Exchange</span>
          </div>
          <div className="flex items-center gap-6 text-[11px] font-mono">
            <button onClick={() => setActivePage('about')} className="hover:text-[#F5C451] transition-colors">
              Manifesto & 30/20/15/35 Formula
            </button>
            <button onClick={() => setActivePage('chat')} className="hover:text-[#F5C451] transition-colors">
              Public Floor
            </button>
            <button onClick={() => setActivePage('catalysts')} className="hover:text-[#F5C451] transition-colors">
              Event Baskets
            </button>
            <button onClick={() => setActivePage('news')} className="hover:text-[#F5C451] transition-colors">
              Candle Reactions
            </button>
            <span className="text-[#FFFAF1]/40">© 2026 POP Market Inc.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
