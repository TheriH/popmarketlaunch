export type FigureCategory =
  | 'All'
  | 'Musician'
  | 'Actor'
  | 'Athlete'
  | 'Businessman'
  | 'Politician'
  | 'Creator'
  | 'Director';

export interface ParameterBreakdown {
  netWorth: {
    score: number; // 0-100
    valueString: string; // e.g. "$1.1 Billion"
    details: string;
    weight: 30; // 30% contribution as per PDF spec
  };
  socialOpinion: {
    score: number; // 0-100
    sentimentLabel: 'Very High' | 'Favorable' | 'Neutral' | 'Controversial' | 'Critical';
    verifiedReportsCount: number;
    details: string;
    weight: 20; // 20% contribution
  };
  publicOpinion: {
    score: number; // 0-100
    totalFollowers: string; // e.g. "284M"
    approvalRate: number; // percentage
    details: string;
    weight: 15; // 15% contribution
  };
  achievements: {
    score: number; // 0-100
    headline: string;
    metrics: string[];
    weight: 35; // 35% contribution
  };
}

export interface InfluenceLocation {
  name: string;
  region: string;
  lat: number;
  lng: number;
  strength: 'Global Marquee' | 'Dominant' | 'Emerging Focus';
  description: string;
}

export interface FigureNewsItem {
  id: string;
  headline: string;
  source: string;
  timeAgo: string;
  impactPercent: number; // e.g. +4.2 or -3.5
  impactType: 'positive' | 'negative' | 'neutral';
}

export interface PublicFigure {
  id: string;
  ticker: string; // e.g. TSWFT
  name: string;
  category: FigureCategory;
  avatar: string;
  bio: string;
  currentPrice: number; // in POP currency (Ᵽ)
  previousClose: number;
  change24h: number; // percent
  marketCap: number; // in POP currency
  volume24h: number;
  allTimeHigh: number;
  allTimeLow: number;
  historicalPrices: number[]; // data points for price line
  candleData: Array<{
    timestamp: string;
    open: number;
    high: number;
    low: number;
    close: number;
  }>;
  parameters: ParameterBreakdown;
  quickFacts: string[];
  spheresOfInfluence: InfluenceLocation[];
  recentNews: FigureNewsItem[];
  careerMilestones: Array<{ year: string; event: string }>;
}

export interface PortfolioPosition {
  figureId: string;
  ticker: string;
  name: string;
  category: FigureCategory;
  avatar: string;
  shares: number;
  averageBuyPrice: number;
  currentPrice: number;
  totalValue: number;
  pnl: number;
  pnlPercent: number;
}

export interface Transaction {
  id: string;
  type: 'BUY' | 'SELL' | 'DEPOSIT' | 'WITHDRAW';
  ticker?: string;
  name?: string;
  shares?: number;
  price?: number;
  totalAmount: number; // in POP currency
  timestamp: string;
  status: 'Completed' | 'Pending';
}

export interface ChatPost {
  id: string;
  author: string;
  avatarLetter: string;
  tickerTag?: string;
  message: string;
  sentiment: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  likes: number;
  userLiked?: boolean;
  timestamp: string;
}

export interface UserProfile {
  nickname: string;
  email: string;
  cardLast4: string;
  cardBrand: string;
  bankConnected: boolean;
  bankName: string;
  privacy: 'public' | 'private';
  tradeAlerts: boolean;
  popCurrencyBalance: number; // in Ᵽ
}

export interface TeamBlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  content: string;
}

export interface EventCatalyst {
  id: string;
  title: string;
  date: string;
  figureId: string;
  figureName: string;
  ticker: string;
  type: 'Premiere' | 'Awards' | 'Tournament' | 'Product Drop' | 'Keynote';
  expectedVolatility: string;
  consensusSentiment: 'Bullish' | 'High Risk' | 'Volatile';
  description: string;
}

export interface CelebrityBasket {
  id: string;
  name: string;
  ticker: string;
  description: string;
  components: string[]; // figure tickers
  price: number;
  change24h: number;
}
