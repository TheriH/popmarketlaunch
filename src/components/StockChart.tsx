import React, { useState } from 'react';
import { PublicFigure } from '../types';
type Props={figure:PublicFigure;height?:number;showCandles?:boolean};
export const StockChart:React.FC<Props>=({figure,height=280,showCandles=false})=>{
 const [view,setView]=useState<'1W'|'1M'|'3M'|'ALL'>('ALL');
 const [mode,setMode]=useState<'line'|'candles'>(showCandles?'candles':'line');
 const [hover,setHover]=useState<number|null>(null);
 const [scenario,setScenario]=useState<'off'|'bear'|'base'|'bull'>('off');
 const [horizon,setHorizon]=useState(7);
 const [investment,setInvestment]=useState(1);
 const original=figure.historicalPrices.length?figure.historicalPrices:[figure.currentPrice];
 const count=view==='1W'?7:view==='1M'?30:view==='3M'?90:original.length;
 const prices=original.slice(-count);
 const current=figure.currentPrice;
 const momentum=prices.length>1 ? (prices[prices.length-1]-prices[0])/Math.max(prices[0],1) : 0;
 // Deliberately capped scenario assumptions, not statistical forecasts or live data.
 const daily=scenario==='bear'?-0.004:scenario==='bull'?0.004:Math.max(-0.002,Math.min(0.002,momentum/Math.max(prices.length,1)));
 const projected=Array.from({length:horizon},(_,i)=>current*Math.pow(1+daily,i+1));
 const values=scenario==='off'?prices:[...prices,...projected];
 const width=700,plotLeft=54,plotRight=20,top=26,bottom=38;
 const lo=Math.min(...values)*0.985,hi=Math.max(...values)*1.015,span=Math.max(hi-lo,1);
 const x=(i:number)=>plotLeft+(i/Math.max(values.length-1,1))*(width-plotLeft-plotRight);
 const y=(v:number)=>top+(hi-v)/span*(height-top-bottom);
 const line=(arr:number[],offset=0)=>arr.map((v,i)=>(i===0?'M':'L')+x(i+offset).toFixed(1)+' '+y(v).toFixed(1)).join(' ');
 const active=hover===null?prices.length-1:Math.max(0,Math.min(hover,values.length-1));
 const showFuture=active>=prices.length;
 const displayValue=values[active]??current;
 return <div className="w-full min-w-0 bg-[#1A0D17] border border-[#7C1D5C]/50 rounded-2xl p-3 sm:p-5 space-y-3 text-[#FFFAF1]">
  <div className="flex flex-wrap gap-3 items-center justify-between">
   <div className="flex gap-2 items-center"><img src={figure.avatar} className="w-10 h-10 rounded-full object-cover" alt=""/><div><p className="font-bold">{figure.name} · {figure.ticker}</p><p className="font-mono text-xl text-[#F5C451]">Ᵽ{displayValue.toFixed(2)} <span className="text-[10px] text-[#FFFAF1]/60">{showFuture?'hypothetical':'sample history'}</span></p></div></div>
   <div className="flex flex-wrap gap-1">{(['1W','1M','3M','ALL'] as const).map(v=><button key={v} onClick={()=>{setView(v);setHover(null)}} className={'px-2.5 py-1.5 text-xs rounded-lg '+(view===v?'bg-[#7C1D5C] text-[#F5C451]':'bg-[#11070D]')}>{v}</button>)}</div>
  </div>
  <div className="flex flex-wrap gap-2 items-center justify-between">
   <div className="flex gap-1">{(['line','candles'] as const).map(v=><button key={v} onClick={()=>setMode(v)} className={'text-xs rounded-lg px-3 py-1.5 '+(mode===v?'bg-[#7C1D5C]':'bg-[#11070D]')}>{v==='line'?'Line':'Candles'}</button>)}</div>
   <div className="flex items-center gap-2"><label htmlFor={'scenario-'+figure.id} className="text-xs text-[#D4AF37]">Projection</label><select id={'scenario-'+figure.id} value={scenario} onChange={e=>{setScenario(e.target.value as typeof scenario);setHover(null)}} className="bg-[#11070D] rounded-lg text-xs p-2 border border-[#7C1D5C]"><option value="off">Off</option><option value="bear">Bear case</option><option value="base">Base case</option><option value="bull">Bull case</option></select><select aria-label="Projection horizon" value={horizon} onChange={e=>setHorizon(Number(e.target.value))} className="bg-[#11070D] rounded-lg text-xs p-2 border border-[#7C1D5C]"><option value={7}>7 days</option><option value={30}>30 days</option></select></div>
  </div>
  <div className="w-full touch-pan-y" style={{height}}>
   <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full" role="img" aria-label={`Interactive sample price history for ${figure.name}`} onPointerLeave={()=>setHover(null)} onPointerMove={e=>{const rect=e.currentTarget.getBoundingClientRect();const fraction=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width));setHover(Math.round((fraction*width-plotLeft)/(width-plotLeft-plotRight)*(values.length-1)))}}>
    {[0,.25,.5,.75,1].map(t=><g key={t}><line x1={plotLeft} x2={width-plotRight} y1={top+t*(height-top-bottom)} y2={top+t*(height-top-bottom)} stroke="#7C1D5C" strokeOpacity=".5" strokeDasharray="4 5"/><text x={plotLeft-5} y={top+t*(height-top-bottom)+4} fill="#D4AF37" fontSize="10" textAnchor="end">{(hi-t*span).toFixed(0)}</text></g>)}
    {mode==='line'?<path d={line(prices)} fill="none" stroke="#2DD4BF" strokeWidth="3" strokeLinejoin="round"/>:prices.map((p,i)=>{const previous=i?prices[i-1]:p;const up=p>=previous;return <g key={i}><line x1={x(i)} x2={x(i)} y1={y(Math.max(p,previous)*1.001)} y2={y(Math.min(p,previous)*.999)} stroke={up?'#2DD4BF':'#FF6B6B'} strokeWidth="1.5"/><rect x={x(i)-Math.max(1,250/prices.length)/2} y={Math.min(y(p),y(previous))} width={Math.max(1,250/prices.length)} height={Math.max(2,Math.abs(y(p)-y(previous)))} fill={up?'#2DD4BF':'#FF6B6B'}/></g>})}
    {scenario!=='off'&&<><line x1={x(prices.length-1)} x2={x(prices.length-1)} y1={top} y2={height-bottom} stroke="#F5C451" strokeDasharray="3 5"/><path d={line([current,...projected],prices.length-1)} fill="none" stroke="#F5C451" strokeWidth="2.5" strokeDasharray="6 5"/></>}
    {hover!==null&&<><line x1={x(active)} x2={x(active)} y1={top} y2={height-bottom} stroke="#FFFAF1" strokeOpacity=".6" strokeDasharray="4 4"/><circle cx={x(active)} cy={y(displayValue)} r="5" fill="#F5C451"/></>}
   </svg>
  </div>
  {scenario!=='off'&&<div className="border border-[#D4AF37]/30 bg-[#11070D] p-3 rounded-xl text-xs space-y-1"><p className="font-bold text-[#F5C451]">{scenario.toUpperCase()} scenario after {horizon} days: Ᵽ{projected[projected.length-1].toFixed(2)} per share</p><p>For {investment} virtual share{investment!==1?'s':''}: Ᵽ{(investment*projected[projected.length-1]).toFixed(2)} (change Ᵽ{((projected[projected.length-1]-current)*investment).toFixed(2)})</p><label className="flex items-center gap-2">Shares <input min={1} max={10000} value={investment} type="number" onChange={e=>setInvestment(Math.max(1,Number(e.target.value)||1))} className="w-24 bg-[#1A0D17] border border-[#7C1D5C] rounded p-1"/></label><p className="text-[#FFFAF1]/60">Illustrative arithmetic scenarios, NOT predictions or financial advice. No future data or confidence interval is available.</p></div>}
  <p className="text-[11px] text-[#FFFAF1]/55">Move your pointer or finger across the chart to inspect sample values. Time ranges slice sample observations, not verified calendar data.</p>
 </div>;
};
