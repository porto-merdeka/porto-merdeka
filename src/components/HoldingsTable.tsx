import type { HoldingMetrics } from '../utils/calculations';
import { formatCurrency, formatNumber, formatPercent } from '../utils/format';

type HoldingsTableProps = {
  holdings: HoldingMetrics[];
  currency: string;
  onEdit: (holding: HoldingMetrics) => void;
  onDelete: (id: string) => Promise<void>;
};

export const HoldingsTable = ({ holdings, currency, onEdit, onDelete }: HoldingsTableProps) => (
  <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-xl">
    <div className="border-b border-white/10 p-5">
      <h2 className="text-xl font-bold text-white">Holdings</h2>
      <p className="mt-1 text-sm text-slate-400">Data hanya menampilkan holding milik akun yang sedang login.</p>
    </div>
    <div className="overflow-x-auto">
      <table className="min-w-[980px] w-full text-left text-sm">
        <thead className="bg-white/5 text-xs uppercase tracking-wider text-slate-400">
          <tr>
            <th className="px-5 py-4">Kode</th>
            <th className="px-5 py-4">Lot</th>
            <th className="px-5 py-4">Nilai pasar</th>
            <th className="px-5 py-4">Modal</th>
            <th className="px-5 py-4">Gain/Loss</th>
            <th className="px-5 py-4">Dividen/bln</th>
            <th className="px-5 py-4">Yield cost</th>
            <th className="px-5 py-4">Bobot</th>
            <th className="px-5 py-4">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {holdings.length === 0 ? (
            <tr>
              <td colSpan={9} className="px-5 py-10 text-center text-slate-400">
                Belum ada holding. Tambahkan data pertama untuk melihat ringkasan portofolio.
              </td>
            </tr>
          ) : (
            holdings.map((holding) => (
              <tr key={holding.id} className="text-slate-200">
                <td className="px-5 py-4">
                  <div className="font-bold text-white">{holding.stock_code}</div>
                  <div className="text-xs text-slate-400">{holding.company_name || holding.sector || '-'}</div>
                </td>
                <td className="px-5 py-4">{formatNumber(holding.lot)}</td>
                <td className="px-5 py-4">{formatCurrency(holding.market_value, currency)}</td>
                <td className="px-5 py-4">{formatCurrency(holding.invested_value, currency)}</td>
                <td className={`px-5 py-4 ${holding.unrealized_gain_loss >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
                  {formatCurrency(holding.unrealized_gain_loss, currency)}
                </td>
                <td className="px-5 py-4 text-cyan-200">{formatCurrency(holding.monthly_dividend, currency)}</td>
                <td className="px-5 py-4">{formatPercent(holding.dividend_yield_on_cost)}</td>
                <td className="px-5 py-4">{formatPercent(holding.portfolio_weight)}</td>
                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    <button onClick={() => onEdit(holding)} className="rounded-xl border border-cyan-300/30 px-3 py-2 text-xs font-semibold text-cyan-200">
                      Edit
                    </button>
                    <button onClick={() => onDelete(holding.id)} className="rounded-xl border border-rose-300/30 px-3 py-2 text-xs font-semibold text-rose-200">
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
);
