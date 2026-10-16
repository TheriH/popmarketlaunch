import React, { useState } from 'react';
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
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  userProfile,
  onUpdateProfile,
}) => {
  const [form, setForm] = useState<UserProfile>(userProfile);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8 bg-[#11070D] text-[#FFFAF1]">
      {/* Header */}
      <div className="border-b border-[#7C1D5C]/40 pb-6 space-y-2">
        <div className="flex items-center gap-2">
          <Crown className="w-5 h-5 text-[#F5C451]" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#FFFAF1] tracking-tight">
            VIP Trader Profile & Financial Settings
          </h1>
          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#7C1D5C]/50 text-[#F5C451] border border-[#D4AF37]/40">
            Hollywood Elite Tier
          </span>
        </div>
        <p className="text-xs text-[#FFFAF1]/70">
          Manage your verified nickname, linked payment methods, privacy disclosures, and alert subscriptions.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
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
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#11070D] border border-[#7C1D5C]/50 rounded-xl text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>
        </div>

        {/* Card & Financial Institution Settings */}
        <div className="p-6 rounded-2xl bg-[#1A0D17] border border-[#7C1D5C]/50 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 text-sm font-bold text-[#FFFAF1] border-b border-[#7C1D5C]/30 pb-3">
            <CreditCard className="w-4 h-4 text-[#F5C451]" />
            <span>Card Information & Banking Gateway</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                Card Brand & Type
              </label>
              <input
                type="text"
                value={form.cardBrand}
                onChange={(e) => setForm({ ...form, cardBrand: e.target.value })}
                placeholder="e.g. Visa Infinite, Mastercard Black"
                className="w-full px-3.5 py-2.5 bg-[#11070D] border border-[#7C1D5C]/50 rounded-xl text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                Card Last 4 Digits
              </label>
              <input
                type="text"
                maxLength={4}
                value={form.cardLast4}
                onChange={(e) => setForm({ ...form, cardLast4: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#11070D] border border-[#7C1D5C]/50 rounded-xl text-xs font-mono text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#FFFAF1]/80 mb-1">
                Connected Bank Name
              </label>
              <input
                type="text"
                value={form.bankName}
                onChange={(e) => setForm({ ...form, bankName: e.target.value })}
                placeholder="City National Bank (Bank of the Stars)"
                className="w-full px-3.5 py-2.5 bg-[#11070D] border border-[#7C1D5C]/50 rounded-xl text-xs text-[#FFFAF1] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>
        </div>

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
