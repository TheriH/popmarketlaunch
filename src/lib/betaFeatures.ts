import { supabase } from './supabase';
export type PriceAlert = { id: string; figure_id: string; target_price: number; direction: 'above'|'below' };
export type TraderRank = { nickname: string; return_percent: number; holdings_count: number };
export async function loadBetaFeatures() {
 if (!supabase) throw new Error('Supabase is not configured');
 const [watch,alerts,ranks,snaps] = await Promise.all([
  supabase.from('watchlists').select('figure_id'),
  supabase.from('market_alerts').select('id,figure_id,target_price,direction'),
  supabase.rpc('beta_leaderboard'),
  supabase.from('portfolio_snapshots').select('recorded_on,total_value').order('recorded_on',{ascending:true}).limit(90),
 ]);
 for (const r of [watch,alerts,ranks,snaps]) if (r.error) throw r.error;
 return {
  watchlist: (watch.data||[]).map(x=>x.figure_id as string),
  alerts: (alerts.data||[]) as PriceAlert[],
  leaderboard: (ranks.data||[]) as TraderRank[],
  snapshots: (snaps.data||[]).map(x=>({date:x.recorded_on as string,value:Number(x.total_value)})),
 };
}
export async function setWatched(figureId: string, watched: boolean) {
 if (!supabase) throw new Error('Supabase unavailable');
 const {data:{user},error:authError} = await supabase.auth.getUser();
 if (authError || !user) throw new Error('Sign in to update your watchlist');
 const result = watched ? await supabase.from('watchlists').insert({user_id:user.id,figure_id:figureId}) : await supabase.from('watchlists').delete().eq('user_id',user.id).eq('figure_id',figureId);
 if (result.error) throw result.error;
}
export async function createPriceAlert(figureId: string, direction: 'above'|'below', price: number) {
 if (!supabase) throw new Error('Supabase unavailable');
 const {data:{user}} = await supabase.auth.getUser();
 if (!user) throw new Error('Sign in to create an alert');
 const result = await supabase.from('market_alerts').insert({user_id:user.id,figure_id:figureId,direction,target_price:price});
 if (result.error) throw result.error;
}
export async function removePriceAlert(alertId: string) {
 if (!supabase) throw new Error('Supabase unavailable');
 const {error} = await supabase.from('market_alerts').delete().eq('id',alertId);
 if (error) throw error;
}
export async function captureSnapshot() {
 if (!supabase) return;
 const {error} = await supabase.rpc('capture_portfolio_snapshot');
 if (error) throw error;
}
