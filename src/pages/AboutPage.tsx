import React, { useState } from 'react';
import { TEAM_BLOG_POSTS } from '../data/mockData';
import {
  Send,
  Mail,
  Globe,
  Share2,
  CheckCircle,
  BookOpen,
  Award,
  Users,
  Compass,
  Crown,
  Sparkles,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Public Figure Valuation Onboarding');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [expandedBlog, setExpandedBlog] = useState<string | null>(null);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) return;

    const subject = encodeURIComponent('POP Market: ' + inquiryType);
    const body = encodeURIComponent('From: ' + inquiryName + ' (' + inquiryEmail + ')\n\n' + inquiryMessage);
    window.location.href = 'mailto:moitherihanese19@gmail.com?subject=' + subject + '&body=' + body;
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-12 bg-[#11070D] text-[#FFFAF1]">
      {/* Manifesto / Founding Overview */}
      <section className="space-y-4 border-b border-[#7C1D5C]/40 pb-10">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#D4AF37]">
          <Crown className="w-4 h-4 text-[#F5C451]" />
          <span>FOUNDING MANIFESTO · POP MARKET HOLLYWOOD APPLICATION</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#FFFAF1] tracking-tight leading-tight">
          Where Culture Meets the Market.
        </h1>
        <p className="text-sm text-[#FFFAF1]/80 leading-relaxed max-w-3xl">
          POP Market was founded on a simple question: "What if their stocks could react based on their current fame level, just like how politicians have their ratings?" On this platform, people who follow current media can finally interact with a market they understand: a market based on current affairs, pop culture and most of all, people.
        </p>

        <div className="p-6 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 space-y-3 mt-6 shadow-xl">
          <h2 className="text-base font-bold text-[#FFFAF1] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>The Market of Stock Markets</span>
          </h2>
          <p className="text-xs text-[#FFFAF1]/80 leading-relaxed">
            Currently, stock markets are restricted to companies, not the figures behind them. The POP Market provides a new take on stocks by placing value on the people themselves. This is a combination of social media power, talent, public value and net worth to determine who truly is worth investing in and for how long. Before, Wall Street ruled the stock market. In order to invest or trade, it took years of financial education, training and intuition. Now, common people, guided by cultural intuition and general knowledge, have an unassailable space to participate.
          </p>
        </div>
      </section>

      {/* The 4 Parameter Contribution Table (From PDF Page 3) */}
      <section className="space-y-4 border-b border-[#7C1D5C]/40 pb-10">
        <h2 className="text-xl font-bold text-[#FFFAF1] tracking-tight">
          The 4 Valuation Parameters & Contribution Table
        </h2>
        <div className="rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 shadow-xl p-3 sm:p-5">
          <table className="w-full table-fixed text-left text-xs break-words">
            <thead className="bg-[#11070D] text-[#D4AF37] uppercase font-mono border-b border-[#7C1D5C]/40 text-[10px]">
              <tr>
                <th className="py-3.5 px-2 sm:px-4">Valuation Parameter</th>
                <th className="py-3.5 px-6 font-mono text-center">% Contribution</th>
                <th className="py-3.5 px-6">Evaluation Criteria & Primary Sources</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#7C1D5C]/30">
              <tr>
                <td className="py-4 px-2 sm:px-4 font-bold text-[#FFFAF1]">1st: Net Worth</td>
                <td className="py-4 px-6 font-mono font-bold text-[#D4AF37] text-center text-sm">30%</td>
                <td className="py-4 px-6 text-[#FFFAF1]/80">Total Assets minus Total Liabilities; audited financial filings, master catalogs, real estate, and enterprise equity.</td>
              </tr>
              <tr>
                <td className="py-4 px-6 font-bold text-[#FFFAF1]">2nd: Social Opinion</td>
                <td className="py-4 px-6 font-mono font-bold text-[#F5C451] text-center text-sm">20%</td>
                <td className="py-4 px-6 text-[#FFFAF1]/80">Current affairs; verified journalistic reports and frequency of coverage providing global objective sentiment.</td>
              </tr>
              <tr>
                <td className="py-4 px-6 font-bold text-[#FFFAF1]">3rd: Public Sentiment</td>
                <td className="py-4 px-6 font-mono font-bold text-[#2DD4BF] text-center text-sm">15%</td>
                <td className="py-4 px-6 text-[#FFFAF1]/80">Social media following, public perception, organic engagement, and polling approval depth.</td>
              </tr>
              <tr>
                <td className="py-4 px-6 font-bold text-[#FFFAF1]">4th: Comparable Achievements</td>
                <td className="py-4 px-6 font-mono font-bold text-[#E21D48] text-center text-sm">35%</td>
                <td className="py-4 px-6 text-[#FFFAF1]/80">Irreplaceable domain milestones: Billboard No. 1s/Grammys for musicians; Oscars/box office for actors; World Cups/championships for athletes.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Team Blog Posts */}
      <section className="space-y-4 border-b border-[#7C1D5C]/40 pb-10">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#D4AF37]" />
          <h2 className="text-xl font-bold text-[#FFFAF1] tracking-tight">
            POP Market Research & Team Blog Posts
          </h2>
        </div>

        <div className="space-y-4">
          {TEAM_BLOG_POSTS.map((blog) => {
            const isExpanded = expandedBlog === blog.id;
            return (
              <div
                key={blog.id}
                className="p-6 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 space-y-3 hover:border-[#D4AF37]/60 transition-colors shadow-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#FFFAF1]/50">
                  <span>{blog.date} · {blog.readTime}</span>
                  <span className="text-[#D4AF37] font-semibold">{blog.author}</span>
                </div>

                <h3 className="text-base font-bold text-[#FFFAF1]">{blog.title}</h3>

                <p className="text-xs text-[#FFFAF1]/80 leading-relaxed">
                  {blog.excerpt}
                </p>

                {isExpanded && (
                  <div className="pt-3 border-t border-[#7C1D5C]/30 text-xs text-[#FFFAF1]/80 leading-relaxed whitespace-pre-line space-y-2">
                    {blog.content}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setExpandedBlog(isExpanded ? null : blog.id)}
                  className="text-xs font-semibold text-[#F5C451] hover:underline block pt-1"
                >
                  {isExpanded ? 'Collapse Essay ↑' : 'Read Full Blog Post ↓'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Overview Information of POP Market Team & Contact Form */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Team & Contact Details (5 cols) */}
        <div className="md:col-span-5 space-y-4">
          <h3 className="text-base font-bold text-[#FFFAF1]">POP Market Headquarters</h3>
          <p className="text-xs text-[#FFFAF1]/70 leading-relaxed">
            Engineered by quantitative analysts, media economists, and social data engineers dedicated to democratizing cultural equity trading.
          </p>

          <div className="space-y-3 pt-2 text-xs text-[#FFFAF1]/80">
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span><a href="mailto:moitherihanese19@gmail.com" className="text-[#F5C451] underline break-all">moitherihanese19@gmail.com</a></span>
            </div>
            <div className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-[#2DD4BF]" />
              <span>Online-first project · Contact by email</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Share2 className="w-4 h-4 text-[#F5C451]" />
              <span>Official social accounts will be announced here</span>
            </div>
          </div>
        </div>

        {/* Form for Inquiries (7 cols) */}
        <div className="md:col-span-7">
          <form
            onSubmit={handleInquirySubmit}
            className="p-6 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 space-y-4 shadow-xl"
          >
            <div className="border-b border-[#7C1D5C]/30 pb-3">
              <h3 className="text-sm font-bold text-[#FFFAF1]">Inquiries & Valuation Requests</h3>
              <p className="text-xs text-[#FFFAF1]/60 mt-0.5">
                Submit questions, partnership proposals, or celebrity stock audit requests.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-xl bg-[#2DD4BF]/15 border border-[#2DD4BF]/30 text-center space-y-2">
                <CheckCircle className="w-8 h-8 text-[#2DD4BF] mx-auto" />
                <h4 className="text-sm font-bold text-[#FFFAF1]">Your Email App Was Opened</h4>
                <p className="text-xs text-[#FFFAF1]/80">
                  Please send the prepared email from your mail application. Nothing is transmitted automatically.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs text-[#F5C451] hover:underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jordan Reed"
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      className="w-full px-3 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jordan@domain.com"
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                    Inquiry Nature
                  </label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full px-3 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="Public Figure Valuation Onboarding">Public Figure Valuation Onboarding</option>
                    <option value="Institutional Investor Desk">Institutional Investor Desk</option>
                    <option value="Media & Press Inquiry">Media & Press Inquiry</option>
                    <option value="Algorithm & Parameter Feedback">Algorithm & Parameter Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                    Message / Proposal
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Details regarding your inquiry..."
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    className="w-full px-3 py-2 bg-[#11070D] border border-[#7C1D5C]/50 rounded-lg text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl font-bold text-xs btn-hollywood-primary flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Send className="w-3.5 h-3.5 text-[#F5C451]" />
                  <span>Compose Email to POP Market</span>
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
