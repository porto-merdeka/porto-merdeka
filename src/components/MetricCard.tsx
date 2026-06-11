import type { ReactNode } from 'react';

type MetricCardProps = {
  label: string;
  value: string;
  helper?: string;
  icon?: ReactNode;
  tone?: 'default' | 'positive' | 'negative' | 'cyan';
};

const toneClass = {
  default: 'text-slate-50',
  positive: 'text-emerald-300',
  negative: 'text-rose-300',
  cyan: 'text-cyan-300',
};

export const MetricCard = ({ label, value, helper, icon, tone = 'default' }: MetricCardProps) => (
  <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-xl backdrop-blur">
    <div className="flex items-center justify-between gap-4">
      <p className="text-sm font-medium text-slate-400">{label}</p>
      {icon ? <div className="rounded-2xl bg-white/10 p-2 text-cyan-300">{icon}</div> : null}
    </div>
    <p className={`mt-4 text-2xl font-bold tracking-tight ${toneClass[tone]}`}>{value}</p>
    {helper ? <p className="mt-2 text-xs leading-5 text-slate-400">{helper}</p> : null}
  </div>
);
