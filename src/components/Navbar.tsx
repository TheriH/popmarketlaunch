import React from 'react';
import { UserProfile } from '../types';
import { Wallet, Bot, User, Search, Calendar, ArrowRightLeft, Newspaper, Users, MessageSquare, Info, Home } from 'lucide-react';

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
  const links = [
    { id: 'home', label: 'Market', icon: Home },
    { id: 'figures', label: 'Celebrities', icon: Users },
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
        <div className="min-h-[72px] flex flex-wrap items-center justify-between gap-3 py-3 border-b border-[#7C1D5C]/30">
          <button onClick={() => setActivePage('home')} className="flex items-center gap-2.5 min-w-0 text-left group" aria-label="POP Market home">
            <span className="flex w-9 h-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C1D5C] to-[#E21D48] border border-[#D4AF37]/50 font-bold text-[#F5C451]">P</span>
            <span className="min-w-0">
              <span className="block text-lg sm:text-xl font-extrabold tracking-tight group-hover:text-[#F5C451]">POP Market</span>
              <span className="block text-[9px] text-[#D4AF37] uppercase tracking-wider">Celebrity Stock Exchange</span>
            </span>
          </button>
          <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2 min-w-0">
            <button onClick={() => setActivePage('wallet')} className="flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#1A0D17] px-2.5 sm:px-3 py-2 hover:border-[#F5C451]" title="Open your wallet and portfolio">
              <Wallet className="w-4 h-4 text-[#F5C451] shrink-0" />
              <span className="text-left leading-tight"><span className="block text-[9px] text-[#FFFAF1]/60">My Wallet</span><span className="block text-xs font-bold font-mono text-[#F5C451]">Ᵽ {userProfile.popCurrencyBalance.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}</span></span>
            </button>
            <button onClick={onSearchClick} className="p-2.5 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/50 hover:border-[#D4AF37]" aria-label="Search celebrities" title="Search celebrities"><Search className="w-4 h-4" /></button>
            <button onClick={onOpenCompare} className="hidden sm:flex items-center gap-1 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/50 hover:border-[#D4AF37] px-2.5 py-2.5 text-xs" title="Compare celebrities"><ArrowRightLeft className="w-4 h-4 text-[#D4AF37]" /><span className="hidden xl:inline">Compare</span></button>
            <button onClick={onOpenAiBot} className="flex items-center gap-1.5 rounded-xl btn-hollywood-primary px-2.5 sm:px-3 py-2.5 text-xs font-bold" title="AI assistant"><Bot className="w-4 h-4" /><span className="hidden lg:inline">AI Assistant</span></button>
            <button onClick={onOpenProfile} className="flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-[#1A0D17] px-2.5 sm:px-3 py-2.5 hover:border-[#F5C451] text-xs font-semibold" title="My profile and settings" aria-label="My profile and settings"><User className="w-4 h-4 text-[#F5C451]" /><span>Profile</span></button>
          </div>
        </div>
        <nav aria-label="Main navigation" className="grid grid-cols-4 lg:grid-cols-7 gap-1.5 py-2">
          {links.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActivePage(id)}
              aria-current={activePage === id ? 'page' : undefined}
              className={`min-w-0 flex items-center justify-center gap-1.5 rounded-lg px-1.5 sm:px-2 py-2.5 text-[11px] sm:text-xs font-semibold transition-colors ${activePage === id ? 'bg-[#7C1D5C]/55 text-[#F5C451] border border-[#D4AF37]/35' : 'text-[#FFFAF1]/75 hover:text-[#F5C451] hover:bg-[#1A0D17] border border-transparent'}`}>
              <Icon className="w-3.5 h-3.5 shrink-0" /><span className="truncate">{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};
