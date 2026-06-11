import { useEffect, useState } from 'react';
import type { AppSettings, AppSettingsInput } from '../types/database';

const fields: Array<{ key: keyof AppSettingsInput; label: string; suffix?: string }> = [
  { key: 'monthly_dividend_target', label: 'Target dividen bulanan' },
  { key: 'target_age', label: 'Target usia merdeka' },
  { key: 'current_age', label: 'Usia saat ini' },
  { key: 'monthly_investment', label: 'Investasi bulanan saat ini' },
  { key: 'assumed_dividend_yield', label: 'Asumsi dividend yield', suffix: '%' },
];

type SettingsPanelProps = {
  settings: AppSettings;
  onSave: (payload: AppSettingsInput) => Promise<void>;
  isSaving: boolean;
};

export const SettingsPanel = ({ settings, onSave, isSaving }: SettingsPanelProps) => {
  const [form, setForm] = useState<AppSettingsInput>({
    monthly_dividend_target: settings.monthly_dividend_target,
    target_age: settings.target_age,
    current_age: settings.current_age,
    monthly_investment: settings.monthly_investment,
    assumed_dividend_yield: settings.assumed_dividend_yield,
  });

  useEffect(() => {
    setForm({
      monthly_dividend_target: settings.monthly_dividend_target,
      target_age: settings.target_age,
      current_age: settings.current_age,
      monthly_investment: settings.monthly_investment,
      assumed_dividend_yield: settings.assumed_dividend_yield,
    });
  }, [settings]);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        await onSave(form);
      }}
      className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-xl"
    >
      <h2 className="text-xl font-bold text-white">Pengaturan target</h2>
      <p className="mt-1 text-sm text-slate-400">Sesuaikan asumsi agar estimasi lebih relevan untuk rencana pribadi.</p>
      <div className="mt-5 grid gap-4">
        {fields.map((field) => (
          <label key={field.key} className="space-y-2 text-sm text-slate-300">
            {field.label}
            <div className="relative">
              <input
                min="0"
                type="number"
                step={field.key === 'assumed_dividend_yield' ? '0.1' : '1'}
                value={form[field.key]}
                onChange={(event) => setForm((current) => ({ ...current, [field.key]: Number(event.target.value) }))}
                className="input pr-10"
              />
              {field.suffix ? <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">{field.suffix}</span> : null}
            </div>
          </label>
        ))}
      </div>
      <button disabled={isSaving} className="mt-5 w-full rounded-2xl border border-emerald-300/30 bg-emerald-400/10 px-5 py-3 font-bold text-emerald-200 transition hover:bg-emerald-400/20 disabled:opacity-60">
        {isSaving ? 'Menyimpan...' : 'Simpan target'}
      </button>
    </form>
  );
};
