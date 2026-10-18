import React, { useState } from 'react';
import { Bell, Star, Trophy, TrendingUp, ArrowUpRight, BookOpen } from 'lucide-react';
import type { PublicFigure, PortfolioPosition, UserProfile } from '../types';
import type { PriceAlert, TraderRank } from '../lib/betaFeatures';

type Props = {
 figures: PublicFigure[]; portfolio: PortfolioPosition[]; userProfile: UserProfile;
 watchlist: string[]; alerts: PriceAlert[]; leaderboard: TraderRank[];
 snapshots: {date:string,value:number}[];
 onToggleWatch: (id:string)=>Promise<void>;
 onAddAlert: (id:string,direction:'above'|'below',price:number)=>Promise<void>;
 onRemoveAlert: (id:string)=>Promise<void>;
 onTrade: (figure:PublicFigure)=>void;
 onDetail: (figure:PublicFigure)=>void;
};
export function BetaHub({figures,portfolio,userProfile,watchlist,alerts,leaderboard,snapshots,onToggleWatch,onAddAlert,onRemoveAlert,onTrade,onDetail}:Props) {
 const [tab,setTab] = useState<'discover'|'watchlist'|'portfolio'|'rankings'>('discover');
 const [filter,setFilter] = useState('Trending');
 const [query,setQuery] = useState('');
 const [alertFigure,setAlertFigure] = useState('');
 const [target,setTarget] = useState('');
 const [direction,setDirection] = useState<'above'|'below'>('above');
 const [busy,setBusy] = useState(false);
 const [error,setError] = useState('');
 const [feedback,setFeedback] = useState('');
 const [onboard,setOnboard] = useState(()=>!localStorage.getItem('pop-beta-welcome'));
 const filters = ['Trending','Most Valuable','Rising Stars','Biggest Decliners','Most Traded'];
 let ordered = [...figures];
 if(filter==='Most Valuable') ordered.sort((a,b)=>b.currentPrice-a.currentPrice);
 else if(filter==='Biggest Decliners') ordered.sort((a,b)=>a.change24h-b.change24h);
 else if(filter==='Most Traded') ordered.sort((a,b)=>b.volume24h-a.volume24h);
 else if(filter==='Rising Stars') ordered.sort((a,b)=>b.change24h-a.change24h);
 else ordered.sort((a,b)=>b.change24h-a.change24h);
 const displayed = ordered.filter(f=>(tab!=='watchlist'||watchlist.includes(f.id))&&(f.name+' '+f.ticker).toLowerCase().includes(query.toLowerCase()));
 const money=(value:number)=>'Ᵽ '+value.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
 const holdingsValue=portfolio.reduce((n,p)=>n+p.totalValue,0);
 const pnl=portfolio.reduce((n,p)=>n+p.pnl,0);
 const allocation=Object.entries(portfolio.reduce<Record<string,number>>((a,p)=>{a[p.category]=(a[p.category]||0)+p.totalValue;return a;},{})).sort((a,b)=>b[1]-a[1]);
 const showError=(e:unknown)=>setError(e instanceof Error?e.message:'Something went wrong.');
 const run=async(fn:()=>Promise<void>, success='Saved successfully')=>{setBusy(true);setError('');setFeedback('');try{await fn();setFeedback(success)}catch(e){showError(e)}finally{setBusy(false)}};
 const monitored=alerts.filter(a=>figures.some(f=>f.id===a.figure_id&&(a.direction==='above'?f.currentPrice>=Number(a.target_price):f.currentPrice<=Number(a.target_price))));
 return <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-[#FFFAF1] space-y-6">
  <div className="space-y-2"><div className="text-xs tracking-widest text-[#D4AF37] uppercase">Your POP Market</div><h1 className="text-3xl font-extrabold">Discover, Watch & Compete</h1><p className="text-sm text-[#FFFAF1]/65">Build your simulated celebrity portfolio. Market prices and news are demo data, not live securities.</p></div>
  {onboard && <section className="bg-[#1A0D17] border border-[#D4AF37]/50 rounded-2xl p-5 space-y-3">
   <div className="flex items-center gap-2 text-[#F5C451]"><BookOpen className="w-5 h-5"/><b>Start trading in three steps</b></div>
   <div className="grid sm:grid-cols-3 gap-3 text-sm">{['1 · Discover a celebrity and check the demo price','2 · Star them to build your personal watchlist','3 · Choose Trade and buy virtual shares'].map(t=><p className="bg-[#11070D] rounded-lg p-3" key={t}>{t}</p>)}</div>
   <button className="btn-hollywood-primary rounded-lg px-4 py-2 text-sm font-bold" onClick={()=>{localStorage.setItem('pop-beta-welcome','yes');setOnboard(false)}}>Got it · Explore the market</button>
  </section>}
  <nav aria-label="Explore features" className="flex flex-wrap gap-2">{([['discover','Discover'],['watchlist','My Watchlist'],['portfolio','My Performance'],['rankings','Leaderboards']] as const).map(([id,label])=><button key={id} onClick={()=>setTab(id)} className={'px-4 py-2.5 rounded-xl font-semibold text-sm border '+(tab===id?'bg-[#7C1D5C] border-[#D4AF37] text-[#F5C451]':'bg-[#1A0D17] border-[#7C1D5C]/50')}>{label}{id==='watchlist'? ' ('+watchlist.length+')':''}</button>)}</nav>
  {feedback&&<p role="status" className="text-[#2DD4BF] border border-[#2DD4BF]/40 rounded-lg p-3">{feedback}</p>}
  {error&&<p role="alert" className="text-[#FF6B6B] border border-[#FF6B6B]/40 rounded-lg p-3">{error}</p>}
  {(tab==='discover'||tab==='watchlist')&&<div className="space-y-4">
   {tab==='discover'&&<div className="flex flex-wrap gap-2">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} className={'px-3 py-2 text-xs rounded-full border '+(filter===f?'bg-[#D4AF37] text-[#11070D] border-[#D4AF37]':'bg-[#1A0D17] border-[#7C1D5C]')}>{f}</button>)}</div>}
   <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search celebrities or tickers" aria-label="Search celebrities" className="w-full sm:max-w-md bg-[#1A0D17] border border-[#7C1D5C] rounded-xl px-4 py-3"/>
   {!displayed.length&&<div className="rounded-xl border border-[#7C1D5C]/60 p-6 text-center text-[#FFFAF1]/70">{tab==='watchlist'?'No saved celebrities yet. Open Discover and tap the star to follow someone.':'No celebrities match this search.'}</div>}
   <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">{displayed.map(figure=><article key={figure.id} className="bg-[#1A0D17] rounded-2xl border border-[#7C1D5C]/40 p-4 space-y-4 min-w-0">
    <div className="flex items-center gap-3"><img src={figure.avatar} alt="" className="w-14 h-14 object-cover rounded-full border border-[#D4AF37]/40"/><div className="min-w-0 flex-1"><button onClick={()=>onDetail(figure)} className="font-bold text-left hover:text-[#F5C451] truncate max-w-full">{figure.name}</button><p className="text-xs text-[#FFFAF1]/55">{figure.ticker} · {figure.category}</p></div><button disabled={busy} onClick={()=>run(()=>onToggleWatch(figure.id))} aria-label={(watchlist.includes(figure.id)?'Unwatch ':'Watch ')+figure.name} title="Save to watchlist" className="p-2 rounded-full border border-[#7C1D5C]"><Star className={'w-5 h-5 '+(watchlist.includes(figure.id)?'fill-[#F5C451] text-[#F5C451]':'text-[#FFFAF1]/60')}/></button></div>
    <div className="flex justify-between items-end"><p className="text-xl font-mono font-bold text-[#F5C451]">{money(figure.currentPrice)}</p><p className={'text-sm font-bold '+(figure.change24h>=0?'text-[#2DD4BF]':'text-[#FF6B6B]')}>{figure.change24h>=0?'+':''}{figure.change24h.toFixed(1)}%</p></div>
    <div className="flex gap-2"><button onClick={()=>onTrade(figure)} className="flex-1 rounded-lg py-2.5 btn-hollywood-primary font-bold text-sm">Trade <ArrowUpRight className="inline w-4 h-4"/></button><button onClick={()=>{setTab('discover');setAlertFigure(figure.id);setTarget(String(figure.currentPrice));setFeedback('Set a price threshold in My Price Alerts below. Alerts are checked inside the app, not pushed to your device.');}} className="rounded-lg border border-[#D4AF37]/40 px-3" aria-label={'Create price alert for '+figure.name}><Bell className="w-4 h-4"/></button></div>
   </article>)}</div>
   <section className="bg-[#1A0D17] border border-[#7C1D5C]/40 rounded-2xl p-5 space-y-3">
    <h2 className="text-lg font-bold flex items-center gap-2"><Bell className="w-4 h-4 text-[#D4AF37]"/> My Price Alerts</h2><p className="text-xs text-[#FFFAF1]/60">Saved price thresholds are checked against displayed demo prices when this page loads. Automatic background delivery is not enabled.</p>
    {alertFigure&&<div className="flex flex-wrap gap-2 items-center"><select value={alertFigure} onChange={e=>setAlertFigure(e.target.value)} className="bg-[#11070D] p-2 rounded-lg border border-[#7C1D5C]">{figures.map(f=><option key={f.id} value={f.id}>{f.name}</option>)}</select><select value={direction} onChange={e=>setDirection(e.target.value as 'above'|'below')} className="bg-[#11070D] p-2 rounded-lg border border-[#7C1D5C]"><option value="above">At or above</option><option value="below">At or below</option></select><input type="number" min="0.01" step="0.01" value={target} onChange={e=>setTarget(e.target.value)} className="w-32 bg-[#11070D] p-2 rounded-lg border border-[#7C1D5C]"/><button disabled={busy||!(Number(target)>0)} onClick={()=>run(async()=>{await onAddAlert(alertFigure,direction,Number(target));setAlertFigure('')},'Price alert saved. It will appear below; push/email notifications are not available yet.') } className="btn-hollywood-primary px-3 py-2 rounded-lg">Save alert</button></div>}
    {monitored.length>0&&<p className="text-[#2DD4BF] text-sm">{monitored.length} price alert threshold(s) currently met.</p>}
    {alerts.map(a=><div key={a.id} className="flex items-center justify-between gap-2 text-xs border-t border-[#7C1D5C]/40 py-2"><span>{figures.find(f=>f.id===a.figure_id)?.name||a.figure_id} · {a.direction} {money(Number(a.target_price))}</span><button disabled={busy} onClick={()=>run(()=>onRemoveAlert(a.id))} className="text-[#F5C451] underline">Remove</button></div>)}
    {!alerts.length&&<p className="text-sm text-[#FFFAF1]/50">No price alerts set yet. Use the bell icon beside a celebrity.</p>}
   </section>
  </div>}
  {tab==='portfolio'&&<div className="space-y-5">
   <div className="grid sm:grid-cols-3 gap-3">{[['Total virtual value',money(holdingsValue+userProfile.popCurrencyBalance)],['Unrealized gain / loss',money(pnl)],['Celebrity holdings',String(portfolio.length)]].map(([label,value])=><div key={label} className="p-5 rounded-xl bg-[#1A0D17] border border-[#7C1D5C]/50"><p className="text-xs text-[#FFFAF1]/60">{label}</p><p className="mt-2 font-bold text-xl text-[#F5C451]">{value}</p></div>)}</div>
   <div className="bg-[#1A0D17] rounded-xl p-5 border border-[#7C1D5C]/50"><h2 className="font-bold mb-3">Allocation by category</h2>{allocation.map(([cat,value])=><div key={cat} className="mb-3"><div className="flex justify-between text-xs mb-1"><span>{cat}</span><span>{money(value)}</span></div><div className="h-2 bg-[#11070D] rounded-full overflow-hidden"><div className="h-full bg-[#D4AF37]" style={{width:holdingsValue?((value/holdingsValue)*100)+'%':'0%'}}/></div></div>)}{!allocation.length&&<p className="text-sm text-[#FFFAF1]/60">No holdings yet. Buy your first virtual share to see your allocation.</p>}</div>
   <div className="bg-[#1A0D17] rounded-xl p-5 border border-[#7C1D5C]/50"><h2 className="font-bold mb-2">Saved portfolio snapshots</h2><p className="text-xs text-[#FFFAF1]/60 mb-3">Daily values are saved when your account is loaded. This is not an intraday live chart.</p><div className="flex flex-wrap gap-2">{snapshots.map(s=><div key={s.date} className="border border-[#7C1D5C]/50 rounded-lg p-2 text-xs"><span className="block text-[#D4AF37]">{s.date}</span>{money(s.value)}</div>)}</div>{!snapshots.length&&<p className="text-xs text-[#FFFAF1]/60">No snapshots collected yet.</p>}</div>
  </div>}
  {tab==='rankings'&&<section className="bg-[#1A0D17] border border-[#7C1D5C]/50 rounded-2xl p-5 space-y-3">
   <h2 className="text-xl font-bold flex items-center gap-2"><Trophy className="w-5 h-5 text-[#F5C451]"/> POP Beta Leaderboard</h2><p className="text-xs text-[#FFFAF1]/60">Public profiles only. Ranked by virtual net return relative to the same Ᵽ125,000 starting balance. Private profiles are excluded.</p>
   {leaderboard.map((row,i)=><div key={i} className="flex justify-between items-center border-b border-[#7C1D5C]/40 py-3 text-sm"><span><span className="text-[#F5C451] mr-3">#{i+1}</span>{row.nickname}</span><span className="font-mono">{Number(row.return_percent)>=0?'+':''}{Number(row.return_percent).toFixed(2)}%</span></div>)}
   {!leaderboard.length&&<p className="text-sm text-[#FFFAF1]/60">No public traders yet. Set your profile visibility to public to participate.</p>}
   <div className="border-t border-[#7C1D5C]/50 pt-3 text-xs text-[#FFFAF1]/65">Beta Challenge: build a virtual portfolio during the next 30 days. No prizes or real money; rankings are for fun.</div>
  </section>}
 </div>;
}
