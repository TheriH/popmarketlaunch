import { imageUrl } from './imageAssets';
import React, { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { AuthGate } from './components/AuthGate';
import { PasswordRecovery } from './components/PasswordRecovery';
import { loadDemoAccount, executeDemoTrade, updateDemoPreferences } from './lib/demoAccount';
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
import { BetaHub } from './pages/BetaHub';
import { loadBetaFeatures, setWatched, createPriceAlert, removePriceAlert, captureSnapshot } from './lib/betaFeatures';
import type { PriceAlert, TraderRank } from './lib/betaFeatures';
import { PublicFiguresPage } from './pages/PublicFiguresPage';
import { NewsPage } from './pages/NewsPage';
import { ChatPage } from './pages/ChatPage';
import { WalletPage } from './pages/WalletPage';
import { ProfilePage } from './pages/ProfilePage';
import { AboutPage } from './pages/AboutPage';
import { BetaLaunchPage } from './pages/BetaLaunchPage';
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

const initialFigures = INITIAL_PUBLIC_FIGURES.map((figure) => ({
  ...figure,
  avatar: imageUrl(figure.avatar),
}));

export default function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [betaNoticeAccepted, setBetaNoticeAccepted] = useState(() => window.localStorage.getItem('popmarket-beta-notice-v1') === 'accepted');
  const [authLoading, setAuthLoading] = useState(true);
  const [recoveringPassword, setRecoveringPassword] = useState(false);
  const [accountEmail, setAccountEmail] = useState<string | null>(null);
  const [accountError, setAccountError] = useState('');
  const [tradeBusy, setTradeBusy] = useState(false);

  const [figures, setFigures] = useState<PublicFigure[]>(initialFigures);
  const [selectedFigure, setSelectedFigure] = useState<PublicFigure>(initialFigures[0]);
  const [userProfile, setUserProfile] = useState<UserProfile>(
    INITIAL_USER_PROFILE
  );

  const [portfolio, setPortfolio] = useState<PortfolioPosition[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [leaderboard, setLeaderboard] = useState<TraderRank[]>([]);
  const [snapshots, setSnapshots] = useState<{date:string,value:number}[]>([]);
  const [betaError, setBetaError] = useState('');
  const refreshBeta = async () => { const data = await loadBetaFeatures(); setWatchlist(data.watchlist); setAlerts(data.alerts); setLeaderboard(data.leaderboard); setSnapshots(data.snapshots); };

  const refreshAccount = async (email: string) => {
    const data = await loadDemoAccount(email, initialFigures);
    setUserProfile(data.account);
    setPortfolio(data.portfolio);
    setFigures(data.pricedFigures);
    setSelectedFigure(data.pricedFigures[0] || initialFigures[0]);
    setTransactions(data.transactions);
    try { await captureSnapshot(); await refreshBeta(); setBetaError(''); } catch (error) { setBetaError(error instanceof Error ? error.message : 'Beta features unavailable'); }
  };

  useEffect(() => {
    if (!supabase) { setAuthLoading(false); setAccountError('Add Supabase environment variables to enable demo accounts.'); return; }
    let alive = true;
    const applySession = async (email: string | null) => {
      if (!alive) return;
      setAuthLoading(true);
      setAccountError('');
      setAccountEmail(null);
      setPortfolio([]);
      setTransactions([]);
      setWatchlist([]); setAlerts([]); setLeaderboard([]); setSnapshots([]);
      if (email) {
        try { await refreshAccount(email); if (alive) setAccountEmail(email); }
        catch (err) { if (alive) setAccountError(err instanceof Error ? err.message : 'Unable to load demo account'); }
      }
      if (alive) setAuthLoading(false);
    };
    supabase.auth.getUser().then(({ data, error }) => {
      if (error) setAccountError(error.message);
      void applySession(data.user?.email || null);
    });
    const { data: subscription } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY' || (event === 'SIGNED_IN' && new URLSearchParams(window.location.search).get('recovery') === '1')) {
        setRecoveringPassword(true);
        setAuthLoading(false);
        return;
      }
      setTimeout(() => { void applySession(session?.user.email || null); }, 0);
    });
    return () => { alive = false; subscription.subscription.unsubscribe(); };
  }, []);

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

  const handleExecuteTrade = async (fig: PublicFigure, type: 'BUY' | 'SELL', shares: number, _totalAmount: number) => {
    if (!accountEmail) throw new Error('Sign in before trading.');
    if (tradeBusy) throw new Error('A trade is already being processed. Please wait.');
    setTradeBusy(true);
    try {
      await executeDemoTrade(fig.id, type, shares);
      try { await refreshAccount(accountEmail); } catch (refreshError) { showToast('Trade submitted but account refresh failed. Please reload to verify your balance.'); throw refreshError; }
      showToast(`${type === 'BUY' ? 'Bought' : 'Sold'} ${shares} shares of ${fig.name} (demo)`);
    } catch (err) {
      throw err;
    } finally { setTradeBusy(false); }
  };

  // Breaking Event Simulation Logic (Real-time Candle reaction)
  const handleSimulateNews = (_figureId: string, _headline: string, _impactPercent: number, _isPositive: boolean) => {
    showToast('Live price reactions are disabled for the demo beta; trading uses shared database prices.');
  };

  const handleDeposit = (_amt: number) => showToast('Demo wallets receive a one-time virtual grant. Bank deposits are disabled.');
  const handleWithdraw = (_amt: number) => showToast('This is simulation-only. Withdrawals are disabled.');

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
    showToast('Post added locally. Other users cannot see it, and it will disappear after refresh.');
  };

  const handleRegisterFigure = (newFig: PublicFigure) => {
    setFigures((prev) => [newFig, ...prev]);
    showToast(`${newFig.name} added for this browser session only. It is not listed in the shared demo market.`);
  };

  // Find owned shares for trade modal
  const ownedSharesForActive = tradeFigure
    ? portfolio.find((p) => p.figureId === tradeFigure.id)?.shares || 0
    : 0;

  if (recoveringPassword) return <PasswordRecovery onComplete={() => { window.history.replaceState({}, '', '/'); setRecoveringPassword(false); void supabase?.auth.signOut(); }} />;
  if (!supabase) return <div className="min-h-screen bg-[#11070D] text-[#FFFAF1] p-10">{accountError || 'Supabase configuration required.'}</div>;
  if (authLoading) return <div className="min-h-screen bg-[#11070D] text-[#FFFAF1] p-10">Loading your POP account…</div>;
  if (!accountEmail) return <><AuthGate />{accountError && <p className="text-red-400 bg-[#11070D] text-center p-3">{accountError}</p>}</>;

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

      <div className="bg-[#1A0D17] text-xs text-[#FFFAF1]/75 px-6 py-2 flex justify-between items-center">
        <span>DEMO TRADING ONLY · Virtual credits · No real money</span>
        <button onClick={() => void supabase.auth.signOut()} className="text-[#F5C451] underline">Sign out</button>
      </div>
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
            portfolio={portfolio}
            onNavigate={(p) => setActivePage(p)}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}

        {activePage === 'explore' && (
          <div>
            {betaError && <div className="max-w-7xl mx-auto mt-4 mx-4 px-4 py-3 text-[#FF6B6B] bg-[#1A0D17] rounded-lg">Extra beta features need their Supabase database migration: {betaError}</div>}
            <BetaHub figures={figures} portfolio={portfolio} userProfile={userProfile} watchlist={watchlist} alerts={alerts} leaderboard={leaderboard} snapshots={snapshots}
              onToggleWatch={async id => { await setWatched(id,!watchlist.includes(id)); await refreshBeta(); }}
              onAddAlert={async(id,direction,price)=>{await createPriceAlert(id,direction,price);await refreshBeta();}}
              onRemoveAlert={async id=>{await removePriceAlert(id);await refreshBeta();}}
              onTrade={f=>setTradeFigure(f)} onDetail={f=>setDetailFigure(f)} />
          </div>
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
              showToast(`${basket.name} is a preview basket only; basket orders are not enabled in the shared demo market.`);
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
            onUpdateProfile={async (updated) => {
              await updateDemoPreferences(updated.nickname || userProfile.nickname, updated.privacy || userProfile.privacy, updated.tradeAlerts ?? userProfile.tradeAlerts);
              if (accountEmail) await refreshAccount(accountEmail);
              showToast('Profile preferences saved');
            }}
          />
        )}

        {activePage === 'about' && <AboutPage />}
        {(activePage === 'privacy' || activePage === 'terms' || activePage === 'feedback') && <BetaLaunchPage section={activePage as 'privacy'|'terms'|'feedback'} />}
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
                        src={imageUrl(fig.avatar)}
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

      {!betaNoticeAccepted && <div role="dialog" aria-label="POP Market beta disclosure" className="fixed inset-0 z-[10000] bg-[#11070D]/90 flex items-center justify-center p-4">
       <div className="w-full max-w-lg rounded-2xl border border-[#D4AF37]/50 p-6 bg-[#1A0D17] shadow-2xl space-y-4">
        <h2 className="text-2xl font-bold text-[#F5C451]">Welcome to the POP Market Beta</h2>
        <p className="text-sm text-[#FFFAF1]/85">POP Market is an entertainment simulation. Stocks, POP credits, forecasts, rankings and celebrity valuations are illustrative only. No real shares or real-money trading are offered. Trading Floor posts aren't shared between accounts, and price alerts do not send push or email notifications.</p>
        <p className="text-xs text-[#FFFAF1]/70">By continuing, you acknowledge this beta notice. Review the <button className="underline text-[#F5C451]" onClick={()=>setActivePage('terms')}>Beta Terms</button> and <button className="underline text-[#F5C451]" onClick={()=>setActivePage('privacy')}>Privacy Notice</button> after entering. This acknowledgment is not a substitute for legal consent mechanisms.</p>
        <button className="btn-hollywood-primary w-full rounded-xl py-3 font-bold" onClick={()=>{window.localStorage.setItem('popmarket-beta-notice-v1','accepted');setBetaNoticeAccepted(true);}}>I understand · Enter Beta</button>
       </div>
      </div>}
      {/* Quiet Footer */}
      <footer className="bg-[#11070D] border-t border-[#7C1D5C]/40 py-8 text-[#FFFAF1]/60 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#FFFAF1]">POP Market</span>
            <span className="text-[#D4AF37]">·</span>
            <span>A Virtual Celebrity Market Simulation</span>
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
            <span className="text-[#FFFAF1]/40">© 2026 POP Market · Beta</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
