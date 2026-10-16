import React, { useState } from 'react';
import { ChatPost, PublicFigure } from '../types';
import {
  MessageSquare,
  TrendingUp,
  TrendingDown,
  Send,
  Heart,
  Shield,
  Tag,
  AlertCircle,
  Users,
  Crown,
} from 'lucide-react';

interface ChatPageProps {
  posts: ChatPost[];
  onAddPost: (post: Omit<ChatPost, 'id' | 'timestamp' | 'likes'>) => void;
  figures: PublicFigure[];
  onOpenTrade: (figure: PublicFigure) => void;
}

export const ChatPage: React.FC<ChatPageProps> = ({
  posts,
  onAddPost,
  figures,
  onOpenTrade,
}) => {
  const [newMsg, setNewMsg] = useState('');
  const [selectedTicker, setSelectedTicker] = useState('TSWFT');
  const [sentiment, setSentiment] = useState<'BULLISH' | 'BEARISH' | 'NEUTRAL'>('BULLISH');
  const [filterTicker, setFilterTicker] = useState<string>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMsg.trim()) return;

    onAddPost({
      author: 'You (Hollywood Trader)',
      avatarLetter: 'Y',
      tickerTag: selectedTicker,
      message: newMsg.trim(),
      sentiment,
    });
    setNewMsg('');
  };

  const filteredPosts = posts.filter(
    (p) => filterTicker === 'all' || p.tickerTag === filterTicker
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8 bg-[#11070D] text-[#FFFAF1]">
      {/* Page Header */}
      <div className="border-b border-[#7C1D5C]/40 pb-6 space-y-2">
        <div className="flex items-center gap-2">
          <Crown className="w-5 h-5 text-[#F5C451]" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#FFFAF1] tracking-tight">
            Hollywood Trading Floor & Rumor Mill
          </h1>
          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#7C1D5C]/60 text-[#D4AF37] border border-[#D4AF37]/30">
            Open Sentiment Floor
          </span>
        </div>
        <p className="text-xs text-[#FFFAF1]/70 max-w-2xl leading-relaxed">
          Allows both sellers and buyers to chat, debate cultural valuations, and share technical 30/20/15/35 analysis.
        </p>

        {/* Regulatory Banner (PDF Spec Requirement: No private chat abilities) */}
        <div className="p-3 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/50 flex items-center gap-2.5 text-xs text-[#FFFAF1]/80">
          <Shield className="w-4 h-4 text-[#2DD4BF] shrink-0" />
          <span>
            <strong>Market Integrity Rule:</strong> All messages are broadcast publicly to the entire Hollywood trading floor. Private direct messaging is prohibited to prevent insider coordination.
          </span>
        </div>
      </div>

      {/* New Post Form */}
      <form
        onSubmit={handleSubmit}
        className="p-5 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 space-y-4 shadow-xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#FFFAF1]">
            <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
            <span>Broadcast Analysis to Hollywood Floor</span>
          </div>

          {/* Ticker Tag selector & Sentiment buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 bg-[#11070D] px-2.5 py-1 rounded-lg border border-[#7C1D5C]/40">
              <Tag className="w-3.5 h-3.5 text-[#D4AF37]" />
              <select
                value={selectedTicker}
                onChange={(e) => setSelectedTicker(e.target.value)}
                className="bg-transparent text-xs text-[#FFFAF1] font-mono font-bold focus:outline-none"
              >
                {figures.map((f) => (
                  <option key={f.ticker} value={f.ticker} className="bg-[#1A0D17]">
                    ${f.ticker} ({f.name})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1 bg-[#11070D] p-1 rounded-lg border border-[#7C1D5C]/40 text-xs">
              <button
                type="button"
                onClick={() => setSentiment('BULLISH')}
                className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${
                  sentiment === 'BULLISH'
                    ? 'bg-[#2DD4BF] text-[#11070D]'
                    : 'text-[#FFFAF1]/60 hover:text-[#FFFAF1]'
                }`}
              >
                ▲ Bullish
              </button>
              <button
                type="button"
                onClick={() => setSentiment('BEARISH')}
                className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${
                  sentiment === 'BEARISH'
                    ? 'bg-[#FF6B6B] text-[#11070D]'
                    : 'text-[#FFFAF1]/60 hover:text-[#FFFAF1]'
                }`}
              >
                ▼ Bearish
              </button>
              <button
                type="button"
                onClick={() => setSentiment('NEUTRAL')}
                className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${
                  sentiment === 'NEUTRAL'
                    ? 'bg-[#7C1D5C] text-[#FFFAF1]'
                    : 'text-[#FFFAF1]/60 hover:text-[#FFFAF1]'
                }`}
              >
                ● Neutral
              </button>
            </div>
          </div>
        </div>

        <textarea
          rows={3}
          required
          placeholder="Share your Hollywood valuation rationale, parameter analysis, or red-carpet observation..."
          value={newMsg}
          onChange={(e) => setNewMsg(e.target.value)}
          className="w-full px-4 py-3 bg-[#11070D] border border-[#7C1D5C]/50 rounded-xl text-xs text-[#FFFAF1] placeholder-[#FFFAF1]/40 focus:outline-none focus:border-[#D4AF37] resize-none leading-relaxed"
        />

        <div className="flex items-center justify-between pt-1">
          <div className="text-[11px] text-[#FFFAF1]/50 font-mono">
            Publishing as VIP trader <span className="text-[#D4AF37] font-mono">@You</span>
          </div>

          <button
            type="submit"
            className="px-5 py-2 text-xs font-bold btn-hollywood-primary rounded-xl flex items-center gap-1.5 shadow-md"
          >
            <span>Post to Floor</span>
            <Send className="w-3.5 h-3.5 text-[#F5C451]" />
          </button>
        </div>
      </form>

      {/* Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#FFFAF1]/60 border-b border-[#7C1D5C]/30 pb-3">
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto">
          <span className="font-mono text-[#D4AF37]">Filter:</span>
          <button
            onClick={() => setFilterTicker('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors ${
              filterTicker === 'all'
                ? 'bg-[#7C1D5C] text-[#F5C451] font-bold border border-[#D4AF37]/40'
                : 'text-[#FFFAF1]/70 hover:text-[#FFFAF1]'
            }`}
          >
            All 20 Figures
          </button>
          {figures.slice(0, 10).map((f) => (
            <button
              key={f.ticker}
              onClick={() => setFilterTicker(f.ticker)}
              className={`px-2 py-1 rounded-lg font-mono text-[11px] transition-colors ${
                filterTicker === f.ticker
                  ? 'bg-[#7C1D5C] text-[#F5C451] font-bold border border-[#D4AF37]/40'
                  : 'text-[#FFFAF1]/60 hover:text-[#FFFAF1]'
              }`}
            >
              ${f.ticker}
            </button>
          ))}
        </div>

        <span className="font-mono text-[#D4AF37]">{filteredPosts.length} Public Broadcasts</span>
      </div>

      {/* Posts Stream */}
      <div className="space-y-4">
        {filteredPosts.map((post) => {
          const taggedFig = figures.find((f) => f.ticker === post.tickerTag);

          return (
            <div
              key={post.id}
              className="p-5 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/40 space-y-3 hover:border-[#D4AF37]/50 transition-colors shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7C1D5C] to-[#E21D48] border border-[#D4AF37]/40 flex items-center justify-center font-bold text-xs text-[#F5C451]">
                    {post.avatarLetter}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#FFFAF1]">{post.author}</span>
                      {post.tickerTag && (
                        <span className="text-[11px] font-mono font-bold px-2 py-0.2 rounded bg-[#11070D] text-[#D4AF37] border border-[#7C1D5C]/40">
                          ${post.tickerTag}
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-[#FFFAF1]/40 font-mono">
                      {post.timestamp}
                    </div>
                  </div>
                </div>

                {/* Sentiment Pill */}
                <div
                  className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold ${
                    post.sentiment === 'BULLISH'
                      ? 'bg-[#2DD4BF]/15 text-[#2DD4BF] border border-[#2DD4BF]/30'
                      : post.sentiment === 'BEARISH'
                      ? 'bg-[#FF6B6B]/15 text-[#FF6B6B] border border-[#FF6B6B]/30'
                      : 'bg-[#7C1D5C]/40 text-[#D4AF37] border border-[#D4AF37]/30'
                  }`}
                >
                  {post.sentiment}
                </div>
              </div>

              <p className="text-xs text-[#FFFAF1]/90 leading-relaxed pl-10">
                {post.message}
              </p>

              {/* Post Footer Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-[#7C1D5C]/30 pl-10 text-xs text-[#FFFAF1]/60">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1.5 hover:text-[#E21D48] transition-colors">
                    <Heart className="w-3.5 h-3.5" />
                    <span>{post.likes}</span>
                  </button>
                  <span className="text-[#7C1D5C]">·</span>
                  <span className="text-[11px] font-mono">Floor Verified</span>
                </div>

                {taggedFig && (
                  <button
                    onClick={() => onOpenTrade(taggedFig)}
                    className="text-xs text-[#F5C451] hover:underline flex items-center gap-1 font-semibold"
                  >
                    <span>Trade ${taggedFig.ticker}</span>
                    <TrendingUp className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
