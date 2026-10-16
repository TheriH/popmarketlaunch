import React, { useState } from 'react';
import { supabase } from '../lib/supabase';

export function PasswordRecovery({ onComplete }: { onComplete: () => void }) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    if (password.length < 8 || password !== confirm) {
      setError('Passwords must match and contain at least 8 characters.');
      return;
    }
    if (!supabase) return;
    setBusy(true);
    const { error: resultError } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (resultError) { setError(resultError.message); return; }
    onComplete();
  };
  return <main className="min-h-screen bg-[#11070D] flex items-center justify-center p-6 text-[#FFFAF1]">
    <form onSubmit={submit} className="w-full max-w-md bg-[#1A0D17] border border-[#D4AF37]/40 rounded-2xl p-8 space-y-5">
      <h1 className="text-2xl font-bold text-[#F5C451]">Set a new password</h1>
      <input type="password" required minLength={8} autoComplete="new-password" placeholder="New password" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-[#11070D] border border-[#7C1D5C] rounded-lg p-3" />
      <input type="password" required minLength={8} autoComplete="new-password" placeholder="Confirm new password" value={confirm} onChange={e => setConfirm(e.target.value)} className="w-full bg-[#11070D] border border-[#7C1D5C] rounded-lg p-3" />
      {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
      <button disabled={busy} className="w-full rounded-lg bg-[#7C1D5C] py-3 font-bold disabled:opacity-50">{busy ? 'Saving…' : 'Save new password'}</button>
    </form>
  </main>;
}
