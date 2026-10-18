import React, { useState } from 'react';
import { supabase } from '../lib/supabase';

export function AuthGate() {
  const [register, setRegister] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true); setMessage('');
    const result = register
      ? await supabase.auth.signUp({ email, password, options: { data: { nickname: nickname.trim().slice(0, 40) }, emailRedirectTo: window.location.origin } })
      : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    setMessage(result.error?.message || (register ? 'Check your email to confirm your account, then sign in.' : 'Signed in.'));
  };
  const resetPassword = async () => {
    if (!supabase || !email) { setMessage('Enter your email first.'); return; }
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/?recovery=1` });
    setBusy(false);
    setMessage(error?.message || 'If this address is registered, a reset email has been sent.');
  };
  return <main className="min-h-screen bg-[#11070D] flex items-center justify-center p-6 text-[#FFFAF1]">
    <form onSubmit={submit} className="w-full max-w-md bg-[#1A0D17] border border-[#D4AF37]/40 rounded-2xl p-8 space-y-5">
      <h1 className="text-3xl font-extrabold text-[#F5C451]">POP Market</h1>
      <p className="text-sm text-[#FFFAF1]/70">{register ? 'Create your own demo trader account and receive Ᵽ125,000 virtual credits.' : 'Sign in to your saved demo portfolio.'}</p>
      {register && <input required maxLength={40} placeholder="Trader nickname" value={nickname} onChange={e => setNickname(e.target.value)} className="w-full bg-[#11070D] border border-[#7C1D5C] rounded-lg p-3" />}
      <input required type="email" autoComplete="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-[#11070D] border border-[#7C1D5C] rounded-lg p-3" />
      <input required type="password" minLength={8} autoComplete={register ? 'new-password' : 'current-password'} placeholder="Password (8+ characters)" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-[#11070D] border border-[#7C1D5C] rounded-lg p-3" />
      <button disabled={busy} className="w-full rounded-lg bg-[#7C1D5C] py-3 font-bold disabled:opacity-50">{busy ? 'Please wait…' : register ? 'Create free demo account' : 'Sign in'}</button>
      <button type="button" onClick={() => { setRegister(!register); setMessage(''); }} className="text-[#F5C451] text-sm">{register ? 'Already registered? Sign in' : 'New here? Create an account'}</button>
      {!register && <button type="button" disabled={busy} onClick={resetPassword} className="block text-sm text-[#FFFAF1]/70">Forgot password?</button>}
      {message && <p role="status" className="text-sm text-[#F5C451]">{message}</p>}
      <p className="text-xs text-[#FFFAF1]/60">Simulation only. No real shares, deposits, or bank transfers.</p>
    </form>
  </main>;
}
