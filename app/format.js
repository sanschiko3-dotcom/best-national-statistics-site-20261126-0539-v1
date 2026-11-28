const comma = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });

export function number(value) { return value == null ? '—' : comma.format(value); }
export function millions(value) { return value == null ? '—' : `${(value / 1e6).toFixed(2)} million`; }
export function billions(value) { return value == null ? '—' : `$${(value / 1e9).toFixed(2)} billion`; }
export function trillions(value) { return value == null ? '—' : `$${(value / 1e12).toFixed(2)} trillion`; }
export function percent(value) { return value == null ? '—' : `${comma.format(value)}%`; }
export function years(value) { return value == null ? '—' : `${comma.format(value)} years`; }
export function unitValue(indicator, value) {
  if (value == null) return '—';
  if (indicator.unit === 'US$') return `$${number(value)}`;
  if (indicator.unit === 'people') return number(value);
  if (indicator.unit === 'years') return `${number(value)} years`;
  if (indicator.unit === 'per 1,000') return `${number(value)} per 1,000`;
  return `${number(value)}${indicator.unit === '%' ? '%' : ` ${indicator.unit}`}`;
}
export const yearLabel = (year) => String(year);
