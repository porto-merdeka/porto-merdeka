import { useEffect, useState } from 'react';
import type { Holding, HoldingInput } from '../types/database';

const emptyForm: HoldingInput = {
  stock_code: '',
  company_name: '',
  sector: '',
  category: '',
  lot: 0,
  average_price: 0,
  current_price: 0,
  dividend_per_share: 0,
  notes: '',
};

type HoldingFormProps = {
  editingHolding: Holding | null;
  onCancelEdit: () => void;
  onSubmit: (payload: HoldingInput, editingId?: string) => Promise<void>;
  isSaving: boolean;
};

const numberFields: Array<keyof HoldingInput> = ['lot', 'average_price', 'current_price', 'dividend_per_share'];

export const HoldingForm = ({ editingHolding, onCancelEdit, onSubmit, isSaving }: HoldingFormProps) => {
  const [form, setForm] = useState<HoldingInput>(emptyForm);

  useEffect(() => {
    if (editingHolding) {
      setForm({
        stock_code: editingHolding.stock_code,
        company_name: editingHolding.company_name ?? '',
        sector: editingHolding.sector ?? '',
        category: editingHolding.category ?? '',
        lot: editingHolding.lot,
        average_price: editingHolding.average_price,
        current_price: editingHolding.current_price,
        dividend_per_share: editingHolding.dividend_per_share,
        notes: editingHolding.notes ?? '',
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingHolding]);

  const updateField = (field: keyof HoldingInput, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: numberFields.includes(field) ? Number(value) : value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onSubmit(
      {
        ...form,
        stock_code: form.stock_code.trim().toUpperCase(),
        company_name: form.company_name?.trim() || null,
        sector: form.sector?.trim() || null,
        category: form.category?.trim() || null,
        notes: form.notes?.trim() || null,
      },
      editingHolding?.id,
    );
    if (!editingHolding) setForm(emptyForm);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-xl">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">{editingHolding ? 'Edit holding' : 'Tambah holding'}</h2>
          <p className="mt-1 text-sm text-slate-400">Catat data manual portofolio. Harga bukan real-time.</p>
        </div>
        {editingHolding ? (
          <button type="button" onClick={onCancelEdit} className="rounded-xl border border-white/10 px-3 py-2 text-sm text-slate-300">
            Batal
          </button>
        ) : null}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          Kode saham
          <input required value={form.stock_code} onChange={(event) => updateField('stock_code', event.target.value)} className="input" placeholder="BBCA" />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          Nama perusahaan
          <input value={form.company_name ?? ''} onChange={(event) => updateField('company_name', event.target.value)} className="input" placeholder="Bank Central Asia" />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          Sektor
          <input value={form.sector ?? ''} onChange={(event) => updateField('sector', event.target.value)} className="input" placeholder="Keuangan" />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          Kategori
          <input value={form.category ?? ''} onChange={(event) => updateField('category', event.target.value)} className="input" placeholder="Core dividend" />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          Lot
          <input min="0" type="number" value={form.lot} onChange={(event) => updateField('lot', event.target.value)} className="input" />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          Harga rata-rata
          <input min="0" type="number" value={form.average_price} onChange={(event) => updateField('average_price', event.target.value)} className="input" />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          Harga saat ini
          <input min="0" type="number" value={form.current_price} onChange={(event) => updateField('current_price', event.target.value)} className="input" />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          Dividen per saham / tahun
          <input min="0" type="number" value={form.dividend_per_share} onChange={(event) => updateField('dividend_per_share', event.target.value)} className="input" />
        </label>
        <label className="space-y-2 text-sm text-slate-300 sm:col-span-2">
          Catatan
          <textarea value={form.notes ?? ''} onChange={(event) => updateField('notes', event.target.value)} className="input min-h-24" placeholder="Catatan analisis mandiri, risk flag, atau konteks pribadi." />
        </label>
      </div>

      <button disabled={isSaving} className="mt-5 w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-5 py-3 font-bold text-slate-950 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60">
        {isSaving ? 'Menyimpan...' : editingHolding ? 'Simpan perubahan' : 'Tambah holding'}
      </button>
    </form>
  );
};
