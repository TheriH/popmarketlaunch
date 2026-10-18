import React, { useState } from 'react';

const email = 'moitherihanese19@gmail.com';
const policy = [
['Who operates this beta','POP Market is an independent experimental entertainment and virtual-trading application. For privacy questions or requests, write to '+email+'.'],
['Information collected','When you create an account, Supabase Authentication processes your email address and credentials. POP Market stores your trader nickname, privacy and alert settings, simulated wallet balance, simulated holdings and transaction history, watchlists and portfolio snapshots.'],
['How information is used','This information supports login, virtual trading, account settings, rankings and beta troubleshooting. Passwords are managed by the authentication provider; POP Market does not need your banking details.'],
['Who can see what','Your holdings, balance and watchlists are designed to be account-specific. If you choose a public leaderboard profile, other signed-in users may see your nickname and calculated simulated performance. New accounts default to private after the launch privacy migration.'],
['Service providers and records','The application uses Supabase for authentication/database services and Vercel for hosting; these providers may process technical connection records under their own service terms. Do not enter sensitive details into feedback emails.'],
['Choices and requests','You can change your leaderboard privacy preference in Profile. For account deletion or data questions, contact '+email+'. Deletion is handled manually during beta and will be confirmed by email.'],
['Retention and protection','Account records persist while your account is active; beta retention periods and automated deletion are not yet finalized. Access controls exist but no online service guarantees perfect security. This is a draft notice pending operator/legal review.']
];
const terms = [
['What POP Market is','POP Market is an experimental, fictional market simulation about public figures. All Ᵽ credits, shares, balances, scenarios and forecasts are virtual; they have no cash value.'],
['Not an investment product','No real financial products are offered, no funds are accepted, and no withdrawal, redemption, or payout is available. Simulated prices and projections are illustrative, not real securities quotes or investment recommendations.'],
['Beta limitations','The experience can change, reset, be interrupted or be withdrawn. Sample history, headlines, metrics and scenario outputs are not guaranteed accurate, complete or current.'],
['Community features','Trading Floor posts are currently local to your browser and are not shared with other users. Price alerts are checked within the app; no email or push alert delivery is promised.'],
['Fair use and behavior','Use only your own account; do not disrupt the service, impersonate others, or submit unlawful or abusive material. Do not share credentials.'],
['Public figures and IP','Celebrity names and likenesses are used as references for entertainment simulation. No endorsement, affiliation, ownership in a person, or transferable personal equity is implied.'],
['Changes and support','Beta functionality and these draft terms may change. Send questions, privacy concerns or bug reports to '+email+'. This draft requires legal review before broad public availability.']
];
export function BetaLaunchPage({section}:{section:'privacy'|'terms'|'feedback'}) {
 const [type,setType]=useState('Bug report'),[subject,setSubject]=useState(''),[details,setDetails]=useState(''),[reply,setReply]=useState('');
 const items=section==='privacy'?policy:terms;
 const title=section==='privacy'?'Privacy Notice':section==='terms'?'Beta Terms of Use':'Report an Issue';
 const send=(event:React.FormEvent)=>{event.preventDefault();const headline=encodeURIComponent('[POP Market Beta] '+type+' - '+subject);const body=encodeURIComponent('Reply email: '+reply+'\n\n'+details+'\n\nPage: '+window.location.pathname+'\nBrowser: '+navigator.userAgent);window.location.href='mailto:'+email+'?subject='+headline+'&body='+body;};
 return <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 text-[#FFFAF1] space-y-6">
 <div><p className="text-xs font-mono text-[#F5C451] uppercase">POP Market · Beta</p><h1 className="text-3xl font-extrabold">{title}</h1><p className="text-xs text-[#FFFAF1]/65 mt-2">Draft published for beta review · October 2026 · Contact: <a className="underline text-[#F5C451] break-all" href={'mailto:'+email}>{email}</a></p></div>
 {section==='feedback'? <form onSubmit={send} className="space-y-4 p-5 bg-[#1A0D17] border border-[#7C1D5C]/50 rounded-xl">
 <p className="text-sm text-[#FFFAF1]/75">This form opens your email app with a prepared message. It does not submit to POP Market automatically. Please send the email to complete your report, and don't include passwords or other secrets.</p>
 <label className="block text-sm">Report type<select className="block w-full mt-1 p-3 bg-[#11070D] border border-[#7C1D5C] rounded-lg" value={type} onChange={e=>setType(e.target.value)}><option>Bug report</option><option>Feature feedback</option><option>Privacy or account deletion request</option><option>Other feedback</option></select></label>
 <label className="block text-sm">Short summary<input required maxLength={120} value={subject} onChange={e=>setSubject(e.target.value)} className="block w-full mt-1 p-3 bg-[#11070D] border border-[#7C1D5C] rounded-lg"/></label>
 <label className="block text-sm">Your reply email<input type="email" required value={reply} onChange={e=>setReply(e.target.value)} className="block w-full mt-1 p-3 bg-[#11070D] border border-[#7C1D5C] rounded-lg"/></label>
 <label className="block text-sm">What happened? What did you expect?<textarea required rows={5} value={details} onChange={e=>setDetails(e.target.value)} className="block w-full mt-1 p-3 bg-[#11070D] border border-[#7C1D5C] rounded-lg"/></label>
 <button type="submit" className="btn-hollywood-primary rounded-lg py-3 px-5 font-bold">Open email app to send report</button>
 </form>:
 <div className="space-y-3">{items.map(([heading,body])=><section key={heading} className="p-5 bg-[#1A0D17] border border-[#7C1D5C]/40 rounded-xl"><h2 className="font-bold text-[#F5C451]">{heading}</h2><p className="text-sm leading-6 text-[#FFFAF1]/80 mt-2">{body}</p></section>)}</div>}
 </div>;
}
