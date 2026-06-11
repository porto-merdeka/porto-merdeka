import { CalendarClock, LogOut, PiggyBank, Target, TrendingUp, Wallet } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { HoldingForm } from '../components/HoldingForm';
import { HoldingsTable } from '../components/HoldingsTable';
import { MetricCard } from '../components/MetricCard';
import { PortfolioCharts } from '../components/PortfolioCharts';
import { ProgressRing } from '../components/ProgressRing';
import { SettingsPanel } from '../components/SettingsPanel';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabase';
import type { AppSettings, AppSettingsInput, Holding, HoldingInput } from '../types/database';
import { calculatePortfolio, defaultSettings } from '../utils/calculations';
import { formatCurrency, formatNumber } from '../utils/format';

export const DashboardPage = () => {
  const { user, signOut } = useAuth();
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [settings, setSettings] = useState<AppSettings>({ ...defaultSettings, user_id: user?.id ?? '' });
  const [editingHolding, setEditingHolding] = useState<Holding | null>(null);
  const [loading, setLoading] = useState(true);
  const [savingHolding, setSavingHolding] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [error, setError] = useState('');

  const currency = settings.currency || 'IDR';
  const { metrics, totals } = useMemo(() => calculatePortfolio(holdings, settings), [holdings, settings]);

  useEffect(() => {
    if (!user) return;

    const loadDashboard = async () => {
      setLoading(true);
      setError('');

      const [{ data: holdingData, error: holdingError }, { data: settingsData, error: settingsError }] = await Promise.all([
        supabase.from('holdings').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('app_settings').select('*').eq('user_id', user.id).maybeSingle(),
      ]);

      if (holdingError) setError(holdingError.message);
      if (settingsError) setError(settingsError.message);

      setHoldings((holdingData ?? []) as Holding[]);

      if (settingsData) {
        setSettings(settingsData as AppSettings);
      } else {
        const newSettings = { ...defaultSettings, user_id: user.id };
        const { data, error: insertError } = await supabase.from('app_settings').insert(newSettings).select('*').single();
        if (insertError) {
          setError(insertError.message);
          setSettings(newSettings);
        } else {
          setSettings(data as AppSettings);
        }
      }

      setLoading(false);
    };

    void loadDashboard();
  }, [user]);

  const handleSaveHolding = async (payload: HoldingInput, editingId?: string) => {
    if (!user) return;
    setSavingHolding(true);
    setError('');

    const sanitizedPayload = {
      ...payload,
      user_id: user.id,
      lot: Number(payload.lot || 0),
      average_price: Number(payload.average_price || 0),
      current_price: Number(payload.current_price || 0),
      dividend_per_share: Number(payload.dividend_per_share || 0),
      updated_at: new Date().toISOString(),
    };

    const response = editingId
      ? await supabase.from('holdings').update(sanitizedPayload).eq('id', editingId).eq('user_id', user.id).select('*').single()
      : await supabase.from('holdings').insert(sanitizedPayload).select('*').single();

    if (response.error) {
      setError(response.error.message);
    } else if (response.data) {
      const saved = response.data as Holding;
      setHoldings((current) => (editingId ? current.map((item) => (item.id === editingId ? saved : item)) : [saved, ...current]));
      setEditingHolding(null);
    }

    setSavingHolding(false);
  };

  const handleDeleteHolding = async (id: string) => {
    if (!user || !window.confirm('Hapus holding ini?')) return;
    setError('');
    const { error: deleteError } = await supabase.from('holdings').delete().eq('id', id).eq('user_id', user.id);
    if (deleteError) {
      setError(deleteError.message);
    } else {
      setHoldings((current) => current.filter((item) => item.id !== id));
    }
  };

  const handleSaveSettings = async (payload: AppSettingsInput) => {
    if (!user) return;
    setSavingSettings(true);
    setError('');
    const nextSettings = { ...settings, ...payload, user_id: user.id, currency: 'IDR' };
    const { data, error: upsertError } = await supabase.from('app_settings').upsert(nextSettings, { onConflict: 'user_id' }).select('*').single();
    if (upsertError) {
      setError(upsertError.message);
    } else if (data) {
      setSettings(data as AppSettings);
    }
    setSavingSettings(false);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950 text-slate-100">
        <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-4 shadow-glow">Memuat dashboard...</div>
      </div>
    );
  }

  const gainTone = totals.totalUnrealizedGainLoss >= 0 ? 'positive' : 'negative';

  return (
    <main className="min-h-screen bg-navy-950 text-slate-100">
      <div className="fixed inset-0 -z-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_32%),radial-gradient(circle_at_85%_10%,rgba(16,185,129,0.10),transparent_28%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-5 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Porto Merdeka</p>
            <h1 className="mt-2 text-3xl font-black text-white md:text-5xl">Bangun financial freedom, satu dividen demi satu dividen.</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
              Dashboard pencatatan portofolio dividen. Bukan sinyal trading dan bukan penasihat investasi; gunakan untuk edukasi dan analisis mandiri.
            </p>
          </div>
          <button onClick={signOut} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 px-5 py-3 font-semibold text-slate-100 hover:bg-white/10">
            <LogOut size={18} /> Logout
          </button>
        </header>

        {error ? <div className="mt-6 rounded-2xl border border-rose-300/20 bg-rose-300/10 p-4 text-sm text-rose-100">{error}</div> : null}

        <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard label="Estimasi dividen bulanan" value={formatCurrency(totals.estimatedMonthlyDividend, currency)} helper="Dihitung dari dividen per saham tahunan / 12." icon={<PiggyBank size={20} />} tone="positive" />
          <MetricCard label="Estimasi dividen tahunan" value={formatCurrency(totals.estimatedAnnualDividend, currency)} helper="Estimasi berbasis input manual, bukan data real-time." icon={<TrendingUp size={20} />} tone="cyan" />
          <MetricCard label="Total nilai pasar" value={formatCurrency(totals.totalMarketValue, currency)} helper="Lot × 100 × harga saat ini." icon={<Wallet size={20} />} />
          <MetricCard label="Total modal investasi" value={formatCurrency(totals.totalInvestedCapital, currency)} helper="Lot × 100 × harga rata-rata." icon={<Target size={20} />} />
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
          <ProgressRing progress={totals.progressToMonthlyTarget} label="menuju target dividen bulanan" value={`${formatCurrency(totals.estimatedMonthlyDividend, currency)} / ${formatCurrency(settings.monthly_dividend_target, currency)}`} />
          <div className="grid gap-5 md:grid-cols-2">
            <MetricCard label="Unrealized gain/loss" value={formatCurrency(totals.totalUnrealizedGainLoss, currency)} helper="Selisih nilai pasar dan modal investasi." icon={<TrendingUp size={20} />} tone={gainTone} />
            <MetricCard label="Countdown target usia" value={`${formatNumber(totals.remainingMonthsToTargetAge)} bulan`} helper={`${Math.max(settings.target_age - settings.current_age, 0)} tahun tersisa menuju usia ${settings.target_age}.`} icon={<CalendarClock size={20} />} tone="cyan" />
            <MetricCard label="Tambahan modal dibutuhkan" value={formatCurrency(totals.requiredAdditionalCapital, currency)} helper={`Berdasarkan gap target dan asumsi yield ${settings.assumed_dividend_yield}%.`} icon={<Wallet size={20} />} />
            <MetricCard label="Estimasi investasi bulanan dibutuhkan" value={formatCurrency(totals.estimatedMonthlyInvestmentNeeded, currency)} helper={`Investasi bulanan saat ini: ${formatCurrency(settings.monthly_investment, currency)}.`} icon={<PiggyBank size={20} />} tone="positive" />
          </div>
        </section>

        <section className="mt-6">
          <PortfolioCharts holdings={metrics} currency={currency} />
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <HoldingForm editingHolding={editingHolding} onCancelEdit={() => setEditingHolding(null)} onSubmit={handleSaveHolding} isSaving={savingHolding} />
          <SettingsPanel settings={settings} onSave={handleSaveSettings} isSaving={savingSettings} />
        </section>

        <section className="mt-6 pb-10">
          <HoldingsTable holdings={metrics} currency={currency} onEdit={setEditingHolding} onDelete={handleDeleteHolding} />
        </section>
      </div>
    </main>
  );
};
