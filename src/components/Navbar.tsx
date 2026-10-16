import React from 'react';
import { UserProfile } from '../types';
import {
  TrendingUp,
  Wallet,
  Bot,
  User,
  Search,
  Calendar,
  Layers,
  Sparkles,
  ArrowRightLeft,
} from 'lucide-react';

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
  activePage,
  setActivePage,
  userProfile,
  onOpenAiBot,
  onOpenProfile,
  onSearchClick,
  onOpenCompare,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#11070D]/95 backdrop-blur-md border-b border-[#7C1D5C]/40 text-[#FFFAF1]">
      {/* Top Ticker Tape Strip - Hollywood Sentiment */}
      <div className="bg-[#1A0D17] border-b border-[#7C1D5C]/30 px-4 py-1 text-[11px] font-mono text-[#FFFAF1]/70 flex items-center justify-between overflow-x-auto whitespace-nowrap gap-6">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-[#D4AF37]">POP 100 HOLLYWOOD:</span>
            <span className="text-[#FFFAF1] font-bold">Ᵽ 8,490.20</span>
            <span className="text-[#2DD4BF] font-semibold">+2.64%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-[#FFFAF1]">BEYON:</span>
            <span>Ᵽ875.00</span>
            <span className="text-[#2DD4BF]">+2.7%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-[#FFFAF1]">TSWFT:</span>
            <span>Ᵽ842.50</span>
            <span className="text-[#2DD4BF]">+3.5%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-[#FFFAF1]">CR7:</span>
            <span>Ᵽ790.00</span>
            <span className="text-[#2DD4BF]">+3.2%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-[#FFFAF1]">NOLAN:</span>
            <span>Ᵽ680.00</span>
            <span className="text-[#2DD4BF]">+3.0%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-[#FFFAF1]">MUSK:</span>
            <span>Ᵽ915.20</span>
            <span className="text-[#FF6B6B]">-2.4%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-[#FFFAF1]">ZNDA:</span>
            <span>Ᵽ460.00</span>
            <span className="text-[#2DD4BF]">+4.1%</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-4 text-xs font-mono text-[#D4AF37]">
          <span>20 Public Figures Listed</span>
          <span>·</span>
          <span>Live Hollywood Sentiment Feed</span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => setActivePage('home')}
          className="text-left flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7C1D5C] to-[#E21D48] border border-[#D4AF37]/50 flex items-center justify-center font-bold text-base text-[#F5C451] shadow-lg group-hover:border-[#F5C451] transition-all">
            P
          </div>
          <div>
            <div className="text-xl font-bold tracking-tight text-[#FFFAF1] group-hover:text-[#F5C451] transition-colors flex items-center gap-1.5">
              <span>POP Market</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#7C1D5C]/60 text-[#D4AF37] font-mono border border-[#D4AF37]/30">
                VIP
              </span>
            </div>
            <div className="text-[10px] text-[#D4AF37] font-mono tracking-wider uppercase">
              Hollywood Stock Exchange
            </div>
          </div>
        </button>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-[#FFFAF1]/80">
          <button
            onClick={() => setActivePage('home')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#F5C451] ${
              activePage === 'home'
                ? 'text-[#F5C451] font-bold border-b-2 border-[#E21D48] pb-1'
                : ''
            }`}
          >
            Market Home
          </button>

          <button
            onClick={() => setActivePage('figures')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#F5C451] ${
              activePage === 'figures'
                ? 'text-[#F5C451] font-bold border-b-2 border-[#E21D48] pb-1'
                : ''
            }`}
          >
            20 Icons & Stars
          </button>

          <button
            onClick={() => setActivePage('catalysts')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#F5C451] flex items-center gap-1 ${
              activePage === 'catalysts'
                ? 'text-[#F5C451] font-bold border-b-2 border-[#E21D48] pb-1'
                : ''
            }`}
          >
            <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Catalysts & Baskets</span>
          </button>

          <button
            onClick={() => setActivePage('news')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#F5C451] ${
              activePage === 'news'
                ? 'text-[#F5C451] font-bold border-b-2 border-[#E21D48] pb-1'
                : ''
            }`}
          >
            Paparazzi & News
          </button>

          <button
            onClick={() => setActivePage('chat')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#F5C451] ${
              activePage === 'chat'
                ? 'text-[#F5C451] font-bold border-b-2 border-[#E21D48] pb-1'
                : ''
            }`}
          >
            Trading Floor
          </button>

          <button
            onClick={() => setActivePage('wallet')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#F5C451] ${
              activePage === 'wallet'
                ? 'text-[#F5C451] font-bold border-b-2 border-[#E21D48] pb-1'
                : ''
            }`}
          >
            Vault & Portfolio
          </button>

          <button
            onClick={() => setActivePage('about')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#F5C451] ${
              activePage === 'about'
                ? 'text-[#F5C451] font-bold border-b-2 border-[#E21D48] pb-1'
                : ''
            }`}
          >
            About & Formula
          </button>
        </nav>

        {/* Zone 3: Balance, Compare Duel, AI Assistant, Profile */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Quick Search */}
          <button
            onClick={onSearchClick}
            className="p-2 rounded-xl bg-[#1A0D17] text-[#FFFAF1] hover:text-[#F5C451] border border-[#7C1D5C]/50 hover:border-[#D4AF37] transition-all"
            title="Search public figures"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Celebrity Compare Duel Tool */}
          <button
            onClick={onOpenCompare}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/50 text-[#D4AF37] hover:border-[#D4AF37] hover:text-[#F5C451] transition-all text-xs font-semibold"
            title="Compare two public figures"
          >
            <ArrowRightLeft className="w-3.5 h-3.5 text-[#E21D48]" />
            <span>Duel</span>
          </button>

          {/* User Balance */}
          <button
            onClick={() => setActivePage('wallet')}
            className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/60 hover:border-[#D4AF37] transition-all"
            title="View Vault & Balance"
          >
            <Wallet className="w-4 h-4 text-[#D4AF37]" />
            <div className="text-left font-mono">
              <span className="text-[9px] text-[#FFFAF1]/60 block leading-none">POP Vault</span>
              <span className="text-xs font-bold text-[#F5C451] leading-none">
                Ᵽ {userProfile.popCurrencyBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </button>

          {/* AI Bot Button */}
          <button
            onClick={onOpenAiBot}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold btn-hollywood-primary shadow-lg"
          >
            <Bot className="w-4 h-4 text-[#F5C451]" />
            <span className="hidden sm:inline">AI Assistant</span>
          </button>

          {/* Profile Button */}
          <button
            onClick={onOpenProfile}
            className="p-2 rounded-xl bg-[#1A0D17] text-[#FFFAF1] hover:text-[#F5C451] border border-[#7C1D5C]/50 transition-colors"
            title="Account & Settings"
          >
            <User className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
