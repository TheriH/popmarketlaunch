import { supabase } from './supabase';
import type { PublicFigure, PortfolioPosition, Transaction, UserProfile } from '../types';
import { INITIAL_USER_PROFILE } from '../data/mockData';

export async function loadDemoAccount(email: string, figures: PublicFigure[]) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const [profile, wallet, holdings, history, prices] = await Promise.all([
    supabase.from('profiles').select('nickname,privacy,trade_alerts').single(),
    supabase.from('wallets').select('balance').single(),
    supabase.from('positions').select('figure_id,shares,average_buy_price'),
    supabase.from('demo_transactions').select('id,side,figure_id,shares,price,total_amount,created_at').order('created_at', { ascending: false }).limit(200),
    supabase.from('market_figures').select('id,price'),
  ]);
  for (const r of [profile, wallet, holdings, history, prices]) if (r.error) throw r.error;
  const priceMap = new Map((prices.data || []).map(row => [row.id, Number(row.price)]));
  const pricedFigures = figures.map(figure => ({
    ...figure, currentPrice: priceMap.get(figure.id) ?? figure.currentPrice,
  }));
  const account: UserProfile = { ...INITIAL_USER_PROFILE, nickname: profile.data!.nickname, email, privacy: profile.data!.privacy, tradeAlerts: profile.data!.trade_alerts, popCurrencyBalance: Number(wallet.data!.balance), bankConnected: false, bankName: 'Demo wallet only', cardBrand: '', cardLast4: '' };
  const portfolio: PortfolioPosition[] = (holdings.data || []).flatMap(row => {
    const f = pricedFigures.find(fig => fig.id === row.figure_id);
    if (!f) return [];
    const shares = Number(row.shares), averageBuyPrice = Number(row.average_buy_price), currentPrice = f.currentPrice;
    return [{ figureId: f.id, ticker: f.ticker, name: f.name, category: f.category, avatar: f.avatar, shares, averageBuyPrice, currentPrice, totalValue: shares * currentPrice, pnl: shares * (currentPrice - averageBuyPrice), pnlPercent: averageBuyPrice ? (currentPrice - averageBuyPrice) / averageBuyPrice * 100 : 0 }];
  });
  const transactions: Transaction[] = (history.data || []).map(row => {
    const f = figures.find(fig => fig.id === row.figure_id);
    return { id: row.id, type: row.side, ticker: f?.ticker, name: f?.name || row.figure_id, shares: Number(row.shares), price: Number(row.price), totalAmount: Number(row.total_amount), timestamp: new Date(row.created_at).toLocaleString(), status: 'Completed' };
  });
  return { account, portfolio, transactions, pricedFigures };
}
export async function executeDemoTrade(figureId: string, side: 'BUY'|'SELL', shares: number) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { error } = await supabase.rpc('execute_demo_trade', { p_figure_id: figureId, p_side: side, p_shares: shares });
  if (error) throw error;
}
export async function updateDemoPreferences(nickname: string, privacy: 'public'|'private', tradeAlerts: boolean) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) throw new Error('Sign in required.');
  const { data, error } = await supabase.from('profiles').update({ nickname: nickname.trim().slice(0, 40), privacy, trade_alerts: tradeAlerts }).eq('id', auth.user.id).select('id,nickname').maybeSingle();
  if (error) throw error;
  if (!data) throw new Error('Profile was not updated. Please confirm your Supabase account and profile row exist.');
}
