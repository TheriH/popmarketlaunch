import React, { useState } from 'react';
import { PublicFigure } from '../types';
import {
  Bot,
  X,
  Send,
  Sparkles,
  HelpCircle,
  Mail,
  Compass,
  ArrowRight,
  Check,
  Crown,
} from 'lucide-react';

interface AiBotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  figures: PublicFigure[];
  onNavigatePage: (page: string) => void;
}

export const AiBotDrawer: React.FC<AiBotDrawerProps> = ({
  isOpen,
  onClose,
  figures,
  onNavigatePage,
}) => {
  const [messages, setMessages] = useState<
    Array<{ sender: 'bot' | 'user'; text: string; action?: { label: string; page?: string; isContact?: boolean } }>
  >([
    {
      sender: 'bot',
      text: 'Welcome to POP Market! I am your POP Market Guide. I can guide you through the celebrity stock exchange, explain our 30/20/15/35 valuation parameters, provide intelligence on all 20 listed icons, or connect you directly with the team.',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  if (!isOpen) return null;

  const quickPrompts = [
    'How is a person’s stock price calculated?',
    'Show me the highest valued figure',
    'How do breaking news events affect prices?',
    'Take me to the Trading Floor Chat',
    'Contact POP Market Team',
  ];

  const handleSendPrompt = (prompt: string) => {
    const userMsg = prompt;
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInputText('');

    setTimeout(() => {
      let botResponse = '';
      let action: { label: string; page?: string; isContact?: boolean } | undefined = undefined;

      const lower = userMsg.toLowerCase();
      const mentioned = figures.find(f => lower.includes(f.name.toLowerCase()) || lower.includes(f.ticker.toLowerCase()));

      if (mentioned && /price|value|worth|stock|share|about|compare|predict/.test(lower)) {
        botResponse = `${mentioned.name} (${mentioned.ticker}) is currently listed at Ᵽ${mentioned.currentPrice.toFixed(2)} in the sample market. The model weights net worth, reported reputation, public sentiment and career achievements. Future prices are uncertain; the chart scenarios are illustrative.`;
        action = {label:'Open celebrity profiles',page:'figures'};
      } else if (lower.includes('calculated') || lower.includes('parameter') || lower.includes('formula') || lower.includes('how')) {
        botResponse =
          'POP Market evaluates every public figure against four deterministic parameters:\n\n' +
          '• 1st: Net Worth (30% weight) — Assets minus liabilities; monetary foundation.\n' +
          '• 2nd: Social Opinion (20% weight) — Verified reports from tier-1 entertainment & business press.\n' +
          '• 3rd: Public Sentiment (15% weight) — Social media devotion and mass public approval.\n' +
          '• 4th: Comparable Achievements (35% weight) — Irreplaceable milestones (Oscars, Grammys, World Cups, box office records).\n\n' +
          'The displayed market prices are simulated; model inputs do not update live trading prices automatically.';
        action = { label: 'Explore About Page', page: 'about' };
      } else if (lower.includes('highest') || lower.includes('top') || lower.includes('musk') || lower.includes('swift')) {
        const sorted = [...figures].sort((a, b) => b.currentPrice - a.currentPrice);
        const top = sorted[0];
        botResponse = `Currently, the highest valued stock is ${top.name} ($${top.ticker}) trading at Ᵽ${top.currentPrice.toFixed(2)} with a market cap of Ᵽ${(top.marketCap / 1e9).toFixed(1)}B, based on the current sample data.`;
        action = { label: 'View All 20 Figures', page: 'figures' };
      } else if (lower.includes('news') || lower.includes('candle') || lower.includes('react')) {
        botResponse =
          'News scenarios on POP Market are illustrative, and cannot change actual demo trading prices. You can explore sample sentiment and view the stock chart.';
        action = { label: 'Go to News Hub', page: 'news' };
      } else if (lower.includes('chat') || lower.includes('floor') || lower.includes('community')) {
        botResponse = 'Connecting you to the demo Trading Floor where traders discuss celebrities and debate celebrity trajectories.';
        action = { label: 'Enter Trading Floor', page: 'chat' };
      } else if (lower.includes('contact') || lower.includes('team') || lower.includes('apply')) {
        setShowContactForm(true);
        botResponse = 'You can send an inquiry directly to the POP Market executive team below, or visit the About Us section.';
        action = { label: 'View Team & Vision', page: 'about' };
      } else {
        botResponse = `Understood! With 20 world-famous figures across Music, Cinema, Athletics, Business, and Digital Media listed, POP Market provides a transparent stock exchange for culture. What would you like to explore next?`;
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: botResponse,
          action,
        },
      ]);
    }, 450);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
    const subject = encodeURIComponent('POP Market: ' + contactSubject);
    const body = encodeURIComponent('Reply to: ' + contactEmail + '\n\n' + contactMessage);
    window.location.href = 'mailto:moitherihanese19@gmail.com?subject=' + subject + '&body=' + body;
    setTimeout(() => {
      setShowContactForm(false);
      setContactSent(false);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: `Thank you! Your inquiry regarding "${contactSubject}" has opened in your email app. Please send it there to contact POP Market.`,
        },
      ]);
    }, 1200);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[420px] bg-[#1A0D17] border-l border-[#7C1D5C]/60 shadow-2xl flex flex-col text-[#FFFAF1] animate-in slide-in-from-right duration-200">
      {/* Bot Header */}
      <div className="p-4 bg-[#11070D] border-b border-[#7C1D5C]/40 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7C1D5C] to-[#E21D48] text-[#F5C451] flex items-center justify-center shadow-md border border-[#D4AF37]/40">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#FFFAF1] flex items-center gap-2">
              <span>POP Market Guide</span>
              <span className="text-[10px] bg-[#7C1D5C] text-[#D4AF37] border border-[#D4AF37]/30 font-bold px-1.5 py-0.2 rounded font-mono">
                Guide
              </span>
            </div>
            <div className="text-[11px] text-[#D4AF37] font-mono">
              Cultural Intel & Market Guidance
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 text-[#FFFAF1]/60 hover:text-[#FFFAF1] rounded-lg hover:bg-[#7C1D5C]/30 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${
              msg.sender === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`p-3.5 rounded-2xl max-w-[90%] leading-relaxed whitespace-pre-line ${
                msg.sender === 'user'
                  ? 'bg-[#7C1D5C] text-[#FFFAF1] font-medium rounded-tr-none border border-[#D4AF37]/30'
                  : 'bg-[#11070D] border border-[#7C1D5C]/40 text-[#FFFAF1]/90 rounded-tl-none shadow-sm'
              }`}
            >
              {msg.text}
            </div>

            {msg.action && (
              <button
                onClick={() => {
                  if (msg.action?.page) {
                    onNavigatePage(msg.action.page);
                    onClose();
                  }
                }}
                className="mt-2 px-3 py-1.5 rounded-lg bg-[#7C1D5C]/60 hover:bg-[#7C1D5C] text-[#F5C451] border border-[#D4AF37]/40 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <span>{msg.action.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
              </button>
            )}
          </div>
        ))}

        {/* Contact Form embedded in bot */}
        {showContactForm && (
          <form
            onSubmit={handleContactSubmit}
            className="p-4 rounded-xl bg-[#11070D] border border-[#7C1D5C]/60 space-y-3"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-[#F5C451]">
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Contact POP Market Team</span>
            </div>

            <div>
              <label className="block text-[10px] text-[#FFFAF1]/60 mb-1">Your Email</label>
              <input
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="investor@example.com"
                className="w-full px-3 py-1.5 bg-[#1A0D17] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="block text-[10px] text-[#FFFAF1]/60 mb-1">Subject</label>
              <input
                type="text"
                required
                value={contactSubject}
                onChange={(e) => setContactSubject(e.target.value)}
                placeholder="IPO Inquiry / Partnership"
                className="w-full px-3 py-1.5 bg-[#1A0D17] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="block text-[10px] text-[#FFFAF1]/60 mb-1">Message</label>
              <textarea
                required
                rows={3}
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                placeholder="Tell us about your proposal or inquiry..."
                className="w-full px-3 py-1.5 bg-[#1A0D17] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <button
              type="submit"
              disabled={contactSent}
              className="w-full py-2 bg-[#E21D48] hover:bg-[#7C1D5C] text-[#FFFAF1] font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 border border-[#D4AF37]/30"
            >
              {contactSent ? (
                <>
                  <Check className="w-4 h-4 text-[#2DD4BF]" />
                  <span>Transmitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Open Email App</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>

      {/* Suggested Quick Prompts */}
      <div className="p-3 border-t border-[#7C1D5C]/30 bg-[#11070D]">
        <div className="text-[10px] text-[#D4AF37] uppercase tracking-wider font-mono mb-2 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#F5C451]" />
          <span>Quick Hollywood Topics</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSendPrompt(prompt)}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-[#1A0D17] hover:bg-[#7C1D5C]/60 text-[#FFFAF1]/80 hover:text-[#FFFAF1] border border-[#7C1D5C]/40 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Input Bar */}
      <div className="p-3 bg-[#11070D] border-t border-[#7C1D5C]/40 flex items-center gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && inputText && handleSendPrompt(inputText)}
          placeholder="Ask about valuations, parameters, or icons..."
          className="flex-1 px-3.5 py-2 bg-[#1A0D17] border border-[#7C1D5C]/50 rounded-xl text-xs text-[#FFFAF1] placeholder-[#FFFAF1]/40 focus:outline-none focus:border-[#D4AF37]"
        />
        <button
          onClick={() => inputText && handleSendPrompt(inputText)}
          className="p-2 rounded-xl bg-[#E21D48] hover:bg-[#7C1D5C] text-[#FFFAF1] transition-colors border border-[#D4AF37]/30"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
