import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { HoldingMetrics } from '../utils/calculations';
import { formatCurrency } from '../utils/format';

const colors = ['#22d3ee', '#34d399', '#818cf8', '#fbbf24', '#fb7185', '#a78bfa', '#2dd4bf', '#f472b6'];

type PortfolioChartsProps = {
  holdings: HoldingMetrics[];
  currency: string;
};

export const PortfolioCharts = ({ holdings, currency }: PortfolioChartsProps) => {
  const pieData = holdings.map((holding) => ({ name: holding.stock_code, value: holding.market_value }));
  const barData = holdings.map((holding) => ({ name: holding.stock_code, dividen: Math.round(holding.monthly_dividend) }));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-xl">
        <h2 className="text-xl font-bold text-white">Komposisi portofolio</h2>
        <p className="mt-1 text-sm text-slate-400">Berdasarkan nilai pasar manual per kode saham.</p>
        <div className="mt-5 h-72">
          {pieData.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={3}>
                  {pieData.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(Number(value), currency)} contentStyle={{ background: '#020617', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 16, color: '#e2e8f0' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-slate-400">Chart muncul setelah holding ditambahkan.</div>
          )}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-xl">
        <h2 className="text-xl font-bold text-white">Kontribusi dividen</h2>
        <p className="mt-1 text-sm text-slate-400">Estimasi dividen bulanan dari tiap holding.</p>
        <div className="mt-5 h-72">
          {barData.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" tickFormatter={(value) => `${Number(value) / 1000}k`} />
                <Tooltip formatter={(value) => formatCurrency(Number(value), currency)} contentStyle={{ background: '#020617', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 16, color: '#e2e8f0' }} />
                <Bar dataKey="dividen" radius={[10, 10, 0, 0]} fill="#34d399" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-slate-400">Chart muncul setelah holding ditambahkan.</div>
          )}
        </div>
      </div>
    </div>
  );
};
