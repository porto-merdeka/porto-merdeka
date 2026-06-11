export const formatCurrency = (value: number, currency = 'IDR') =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

export const formatNumber = (value: number) =>
  new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(Number.isFinite(value) ? value : 0);

export const formatPercent = (value: number) =>
  new Intl.NumberFormat('id-ID', { style: 'percent', maximumFractionDigits: 2 }).format(
    Number.isFinite(value) ? value : 0,
  );

export const clamp = (value: number, min = 0, max = 100) => Math.min(Math.max(value, min), max);
