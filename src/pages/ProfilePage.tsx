import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { UserProfile } from '../types';
import {
  User,
  CreditCard,
  Lock,
  Bell,
  Shield,
  Building,
  Check,
  Save,
  Crown,
} from 'lucide-react';

interface ProfilePageProps {
  userProfile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => Promise<void>;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  userProfile,
  onUpdateProfile,
}) => {
  const [form, setForm] = useState<UserProfile>(userProfile);
  const [traderId, setTraderId] = useState('');
  useEffect(() => { void supabase?.auth.getUser().then(({data})=>setTraderId(data.user?.id||'')); }, []);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true); setSaved(false); setSaveError('');
    try { await onUpdateProfile(form); setSaved(true); }
    catch (error) { setSaveError(error instanceof Error ? error.message : 'Could not save account settings.'); }
    finally { setSaving(false); }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8 bg-[#11070D] text-[#FFFAF1]">
      {/* Header */}
      <div className="border-b border-[#7C1D5C]/40 pb-6 space-y-2">
        <div className="flex items-center gap-2">
          <Crown className="w-5 h-5 text-[#F5C451]" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#FFFAF1] tracking-tight">
            Trader Account & Settings
          </h1>
          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#7C1D5C]/50 text-[#F5C451] border border-[#D4AF37]/40">
            Hollywood Elite Tier
          </span>
        </div>
        <p className="text-xs text-[#FFFAF1]/70">
          Manage your demo nickname, privacy preferences, and price alerts.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="p-3 rounded-xl border border-[#D4AF37]/35 bg-[#1A0D17] text-xs"><span className="text-[#D4AF37] block mb-1">Your Demo Trader ID (not a bank account)</span><span className="break-all font-mono text-[#FFFAF1]">{traderId||'Loading account ID…'}</span></div>
        {/* Profile Identity Card */}
        <div className="p-6 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 text-sm font-bold text-[#FFFAF1] border-b border-[#7C1D5C]/30 pb-3">
            <User className="w-4 h-4 text-[#D4AF37]" />
            <span>Public Identity & Trader Nickname</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                Trader Nickname
              </label>
              <input
                type="text"
                required
                value={form.nickname}
                onChange={(e) => setForm({ ...form, nickname: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#11070D] border border-[#7C1D5C]/50 rounded-xl text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
              />
              <span className="text-[10px] text-[#D4AF37] mt-1 block font-mono">
                Displayed in the public trading floor chat and leaderboards.
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                Account Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                readOnly
                className="w-full px-3.5 py-2.5 bg-[#11070D] border border-[#7C1D5C]/50 rounded-xl text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>
        </div>

        <p className="text-xs text-[#F5C451]">Your account ID is associated with your Supabase login; no bank account number exists. This is virtual trading only.</p>

        {/* Privacy & Alerts Preferences */}
        <div className="p-6 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 text-sm font-bold text-[#FFFAF1] border-b border-[#7C1D5C]/30 pb-3">
            <Lock className="w-4 h-4 text-[#2DD4BF]" />
            <span>Privacy & Notification Settings</span>
          </div>

          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#11070D] border border-[#7C1D5C]/40">
              <div>
                <div className="font-semibold text-[#FFFAF1]">Public or Private Setting</div>
                <div className="text-[#FFFAF1]/60 text-[11px]">
                  When set to Public, your nickname and portfolio return rate are visible on trading leaderboards.
                </div>
              </div>
              <div className="flex items-center gap-1 bg-[#1A0D17] p-1 rounded-lg border border-[#7C1D5C]/40">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, privacy: 'public' })}
                  className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                    form.privacy === 'public'
                      ? 'bg-[#7C1D5C] text-[#2DD4BF] border border-[#2DD4BF]/40'
                      : 'text-[#FFFAF1]/60 hover:text-[#FFFAF1]'
                  }`}
                >
                  Public
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, privacy: 'private' })}
                  className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                    form.privacy === 'private'
                      ? 'bg-[#7C1D5C] text-[#F5C451] border border-[#F5C451]/40'
                      : 'text-[#FFFAF1]/60 hover:text-[#FFFAF1]'
                  }`}
                >
                  Private
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#11070D] border border-[#7C1D5C]/40">
              <div>
                <div className="font-semibold text-[#FFFAF1]">Candle & Breaking News Trade Alerts</div>
                <div className="text-[#FFFAF1]/60 text-[11px]">
                  Receive notifications when breaking events impact your held figures by &gt; 3.0%.
                </div>
              </div>
              <input
                type="checkbox"
                checked={form.tradeAlerts}
                onChange={(e) => setForm({ ...form, tradeAlerts: e.target.checked })}
                className="w-5 h-5 rounded bg-[#1A0D17] border-[#7C1D5C] accent-[#E21D48] cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Submit Bar */}
        <div className="flex items-center justify-between pt-2">
          {saved ? (
            <div className="flex items-center gap-1.5 text-xs text-[#2DD4BF] font-mono">
              <Check className="w-4 h-4 stroke-[3]" />
              <span>Hollywood Profile Settings Saved Successfully!</span>
            </div>
          ) : (
            <div className="text-xs text-[#FFFAF1]/60">
              Changes reflect immediately on your vault and exchange account.
            </div>
          )}

          <button
            type="submit"
            className="px-6 py-2.5 text-xs font-bold btn-hollywood-primary rounded-xl flex items-center gap-2 shadow-lg"
          >
            <Save className="w-4 h-4 text-[#F5C451]" />
            <span>Save Profile Updates</span>
          </button>
        </div>
      </form>
    </div>
  );
};
