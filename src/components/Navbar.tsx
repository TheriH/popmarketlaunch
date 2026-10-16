import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { UserProfile } from '../types';
import { Wallet, Bot, User, Search, Calendar, ArrowRightLeft, Newspaper, Users, MessageSquare, Info, Home, Menu, X, Star } from 'lucide-react';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  userProfile: UserProfile;
  onOpenAiBot: () => void;
  onOpenProfile: () => void;
  onSearchClick: () => void;
  onOpenCompare: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage, setActivePage, userProfile, onOpenAiBot, onOpenProfile, onSearchClick, onOpenCompare,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = (page: string) => { setActivePage(page); setMobileOpen(false); };
  useEffect(() => {
    if (!mobileOpen) return;
    const prior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => { document.body.style.overflow = prior; window.removeEventListener('keydown', closeOnEscape); };
  }, [mobileOpen]);
  const links = [
    { id: 'home', label: 'Market', icon: Home },
    { id: 'figures', label: 'Celebrities', icon: Users },
    { id: 'explore', label: 'Discover', icon: Star },
    { id: 'catalysts', label: 'Catalysts', icon: Calendar },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'chat', label: 'Trading Floor', icon: MessageSquare },
    { id: 'wallet', label: 'Portfolio', icon: Wallet },
    { id: 'about', label: 'About', icon: Info },
  ];
  return (
    <header className="sticky top-0 z-40 w-full min-w-0 bg-[#11070D]/95 backdrop-blur-md border-b border-[#7C1D5C]/50 text-[#FFFAF1]">
      <div className="border-b border-[#7C1D5C]/30 bg-[#1A0D17] px-4 py-1.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[10px] sm:text-xs">
          <span className="font-mono text-[#F5C451] font-semibold">POP 100 · Ᵽ 8,490.20 <span className="text-[#2DD4BF]">+2.64%</span></span>
          <span className="text-[#FFFAF1]/55">20 demo celebrities · Simulated market data</span>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">
        <div className="min-h-[72px] flex items-center justify-between gap-3 py-3 border-b border-[#7C1D5C]/30">
          <button onClick={() => navigate('home')} className="flex items-center gap-2.5 min-w-0 text-left group" aria-label="POP Market home">
            <span className="flex w-9 h-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C1D5C] to-[#E21D48] border border-[#D4AF37]/50 font-bold text-[#F5C451]">P</span>
            <span className="min-w-0">
              <span className="block text-lg sm:text-xl font-extrabold tracking-tight group-hover:text-[#F5C451]">POP Market</span>
              <span className="hidden sm:block text-[9px] text-[#D4AF37] uppercase tracking-wider">Celebrity Stock Exchange</span>
            </span>
          </button>
          <div className="flex items-center justify-end gap-1.5 sm:gap-2 min-w-0">
            <button onClick={() => setActivePage('wallet')} className="hidden sm:flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#1A0D17] px-2.5 sm:px-3 py-2 hover:border-[#F5C451]" title="Open your wallet and portfolio">
              <Wallet className="w-4 h-4 text-[#F5C451] shrink-0" />
              <span className="text-left leading-tight"><span className="block text-[9px] text-[#FFFAF1]/60">My Wallet</span><span className="block text-xs font-bold font-mono text-[#F5C451]">Ᵽ {userProfile.popCurrencyBalance.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}</span></span>
            </button>
            <button onClick={onSearchClick} className="hidden sm:flex p-2.5 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/50 hover:border-[#D4AF37]" aria-label="Search celebrities" title="Search celebrities"><Search className="w-4 h-4" /></button>
            <button onClick={onOpenCompare} className="hidden sm:flex items-center gap-1 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/50 hover:border-[#D4AF37] px-2.5 py-2.5 text-xs" title="Compare celebrities"><ArrowRightLeft className="w-4 h-4 text-[#D4AF37]" /><span className="hidden xl:inline">Compare</span></button>
            <button onClick={onOpenAiBot} className="hidden sm:flex items-center gap-1.5 rounded-xl btn-hollywood-primary px-2.5 sm:px-3 py-2.5 text-xs font-bold" title="AI assistant"><Bot className="w-4 h-4" /><span className="hidden lg:inline">AI Assistant</span></button>
            <button onClick={onOpenProfile} className="hidden sm:flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-[#1A0D17] px-2.5 sm:px-3 py-2.5 hover:border-[#F5C451] text-xs font-semibold" title="My profile and settings" aria-label="My profile and settings"><User className="w-4 h-4 text-[#F5C451]" /><span>Profile</span></button>
          </div>
          <button type="button" onClick={() => setMobileOpen(true)} aria-label="Open navigation menu" aria-expanded={mobileOpen} aria-controls="mobile-pop-navigation" className="md:hidden p-2.5 rounded-xl border border-[#D4AF37]/50 text-[#F5C451] bg-[#1A0D17]"><Menu className="w-5 h-5" /></button>
        </div>
        <nav aria-label="Main navigation" className="hidden md:grid grid-cols-8 gap-1.5 py-2">
          {links.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActivePage(id)}
              aria-current={activePage === id ? 'page' : undefined}
              className={`min-w-0 flex items-center justify-center gap-1.5 rounded-lg px-1.5 sm:px-2 py-2.5 text-[11px] sm:text-xs font-semibold transition-colors ${activePage === id ? 'bg-[#7C1D5C]/55 text-[#F5C451] border border-[#D4AF37]/35' : 'text-[#FFFAF1]/75 hover:text-[#F5C451] hover:bg-[#1A0D17] border border-transparent'}`}>
              <Icon className="w-3.5 h-3.5 shrink-0" /><span className="truncate">{label}</span>
            </button>
          ))}
        </nav>
      </div>
      {mobileOpen && createPortal(
        <div role="dialog" aria-modal="true" aria-label="POP Market navigation" id="mobile-pop-navigation"
          className="md:hidden fixed inset-0 z-[9999] bg-[#11070D] text-[#FFFAF1] flex flex-col"
          style={{ height: '100dvh' }}>
          <div className="flex items-center justify-between px-6 pt-7 pb-5 border-b border-[#D4AF37]/25">
            <div>
              <div className="font-extrabold tracking-tight text-2xl">POP <span className="text-[#F5C451]">Market</span></div>
              <div className="text-[10px] uppercase tracking-[0.24em] text-[#D4AF37] mt-1">Celebrity Stock Exchange</div>
            </div>
            <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close navigation"
              className="w-11 h-11 flex items-center justify-center border border-[#D4AF37]/50 rounded-full">
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="flex-1 min-h-0 overflow-y-auto px-6 pt-7 pb-5">
            <p className="text-[10px] text-[#D4AF37] font-semibold tracking-[0.3em] uppercase mb-5">Explore</p>
            <div className="flex flex-col">
              {links.map(({id,label},index) => (
                <button key={id} type="button" onClick={() => navigate(id)}
                  aria-current={activePage === id ? 'page' : undefined}
                  className={'flex items-center justify-between text-left border-b border-[#7C1D5C]/40 py-3.5 min-h-[56px] group ' + (activePage === id ? 'text-[#F5C451]' : 'text-[#FFFAF1]')}>
                  <span className="text-[clamp(1.45rem,6vw,2.1rem)] font-semibold tracking-tight">{label}</span>
                  <span className="text-xs text-[#D4AF37]/80 font-mono">{String(index+1).padStart(2,'0')}</span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 mt-7">
              <button onClick={() => navigate('wallet')} className="text-left border border-[#D4AF37]/35 rounded-xl bg-[#1A0D17] p-3">
                <span className="text-[11px] text-[#D4AF37] block mb-1">My Wallet</span>
                <span className="font-bold text-sm">Ᵽ {userProfile.popCurrencyBalance.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</span>
              </button>
              <button onClick={() => {setMobileOpen(false); onOpenProfile();}} className="text-left border border-[#D4AF37]/35 rounded-xl bg-[#1A0D17] p-3">
                <span className="text-[11px] text-[#D4AF37] block mb-1">My Account</span>
                <span className="font-bold text-sm">View Profile ↗</span>
              </button>
            </div>
          </nav>
          <div className="px-6 pt-3 pb-7 border-t border-[#D4AF37]/25 flex items-center justify-between">
            <span className="text-[10px] text-[#FFFAF1]/50 tracking-wide">SIMULATED TRADING ONLY</span>
            <button onClick={() => {setMobileOpen(false);onSearchClick();}} className="flex items-center gap-2 text-sm font-semibold text-[#F5C451]"><Search className="w-4 h-4"/> Search</button>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
};
