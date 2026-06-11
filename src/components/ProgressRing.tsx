import { clamp } from '../utils/format';

type ProgressRingProps = {
  progress: number;
  label: string;
  value: string;
};

export const ProgressRing = ({ progress, label, value }: ProgressRingProps) => {
  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  const pct = clamp(progress * 100, 0, 100);
  const dashOffset = circumference - (pct / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.06] p-6 shadow-glow">
      <div className="relative h-56 w-56">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 220 220" aria-label={label}>
          <circle cx="110" cy="110" r={radius} stroke="rgba(148,163,184,0.18)" strokeWidth="18" fill="none" />
          <circle
            cx="110"
            cy="110"
            r={radius}
            stroke="url(#progressGradient)"
            strokeWidth="18"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
          <defs>
            <linearGradient id="progressGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-4xl font-black text-white">{pct.toFixed(0)}%</span>
          <span className="mt-2 px-5 text-sm text-slate-300">{label}</span>
        </div>
      </div>
      <p className="mt-2 text-center text-lg font-semibold text-emerald-200">{value}</p>
    </div>
  );
};
