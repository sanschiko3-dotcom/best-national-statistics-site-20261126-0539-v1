import { WB } from './data.js';
import { number } from './format.js';

const ink = '#263b52', muted = '#718096', grid = '#e9eef2', teal = '#0e7c7b', blue = '#3567a8', orange = '#d58243';

function paint(canvas, draw) {
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(300, rect.width || 640), height = Math.max(220, rect.height || 270);
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext('2d'); ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  draw(ctx, width, height);
}
function lineChart(canvas, { years, values, label, format = number, color = teal }) {
  paint(canvas, (ctx, width, height) => {
    const valid = values.map((v, i) => v == null ? null : { v, i }).filter(Boolean);
    const pad = { l: 58, r: 27, t: 28, b: 40 }, pw = width - pad.l - pad.r, ph = height - pad.t - pad.b;
    if (!valid.length) { ctx.fillStyle = muted; ctx.fillText('No published values', pad.l, pad.t + 20); return; }
    let lo = Math.min(...valid.map(p => p.v)), hi = Math.max(...valid.map(p => p.v));
    const span = hi - lo || Math.max(Math.abs(hi) * .12, 1); lo -= span * .16; hi += span * .18;
    const x = i => pad.l + (years.length <= 1 ? .5 : i / (years.length - 1)) * pw;
    const y = v => pad.t + (hi - v) / (hi - lo) * ph;
    ctx.font = '11px system-ui, sans-serif'; ctx.textBaseline = 'middle';
    for (let t = 0; t <= 4; t++) {
      const val = lo + (hi - lo) * t / 4, yy = y(val);
      ctx.strokeStyle = grid; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pad.l, yy); ctx.lineTo(width - pad.r, yy); ctx.stroke();
      ctx.fillStyle = muted; ctx.textAlign = 'right';
    }
    years.forEach((year, i) => { if (i % 2 === 0 || i === years.length - 1) { ctx.fillStyle = muted; ctx.textAlign = 'center'; ctx.fillText(year, x(i), height - 15); } });
    ctx.strokeStyle = color; ctx.lineWidth = 2.7; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
    let active = false;
    values.forEach((v, i) => { if (v == null) { active = false; return; } if (!active) { ctx.moveTo(x(i), y(v)); active = true; } else ctx.lineTo(x(i), y(v)); }); ctx.stroke();
    const min = valid.reduce((a, b) => a.v <= b.v ? a : b), max = valid.reduce((a, b) => a.v >= b.v ? a : b);
    valid.forEach(({ v, i }) => { ctx.fillStyle = '#fff'; ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x(i), y(v), 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
    [min, max].forEach((p, ix) => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x(p.i), y(p.v), 4.5, 0, Math.PI * 2); ctx.fill(); ctx.font = '600 11px system-ui, sans-serif'; ctx.textAlign = p.i === 0 ? 'left' : p.i === years.length - 1 ? 'right' : 'center'; ctx.textBaseline = ix ? 'bottom' : 'top'; ctx.fillText(format(p.v), x(p.i), y(p.v) + (ix ? -8 : 8)); });
  });
  canvas.setAttribute('aria-label', `${label}: ${values.map((v, i) => `${years[i]} ${v == null ? 'not published' : format(v)}`).join(', ')}`);
}
function barChart(canvas, { labels, values, format = number, color = blue }) {
  paint(canvas, (ctx, width, height) => {
    const pad = { l: 58, r: 26, t: 28, b: 44 }, pw = width - pad.l - pad.r, ph = height - pad.t - pad.b;
    const valid = values.filter(v => v != null); if (!valid.length) return;
    let lo = Math.min(0, ...valid), hi = Math.max(0, ...valid); const span = hi - lo || 1; lo -= span * .12; hi += span * .2;
    const y = v => pad.t + (hi - v) / (hi - lo) * ph, slot = pw / labels.length, bw = Math.min(34, slot * .56), zero = y(0);
    ctx.font = '11px system-ui, sans-serif'; ctx.textBaseline = 'middle';
    for (let t = 0; t <= 4; t++) { const val = lo + (hi - lo) * t / 4, yy = y(val); ctx.strokeStyle = grid; ctx.beginPath(); ctx.moveTo(pad.l, yy); ctx.lineTo(width - pad.r, yy); ctx.stroke(); }
    const min = valid.reduce((a, b) => a <= b ? a : b), max = valid.reduce((a, b) => a >= b ? a : b);
    values.forEach((v, i) => { const cx = pad.l + slot * i + slot / 2; ctx.textAlign = 'center'; ctx.fillStyle = muted; ctx.fillText(labels[i], cx, height - 15); if (v == null) return; const yy = y(v), top = Math.min(yy, zero), h = Math.max(1, Math.abs(zero - yy)); ctx.fillStyle = v === max ? teal : v === min ? orange : color; ctx.beginPath(); ctx.roundRect(cx - bw / 2, top, bw, h, [4, 4, 0, 0]); ctx.fill(); ctx.fillStyle = ink; ctx.font = '600 10px system-ui, sans-serif'; ctx.fillText(format(v), cx, v >= 0 ? top - 9 : top + h + 10); });
  });
  canvas.setAttribute('aria-label', labels.map((label, i) => `${label} ${values[i] == null ? 'not published' : format(values[i])}`).join(', '));
}
function multiLine(canvas, series, years) {
  paint(canvas, (ctx, width, height) => {
    const all = series.flatMap(s => s.values.filter(v => v != null)); if (!all.length) return;
    const pad={l:58,r:27,t:26,b:40}, pw=width-pad.l-pad.r, ph=height-pad.t-pad.b;
    let lo=Math.min(...all), hi=Math.max(...all); const span=hi-lo||1; lo-=span*.15; hi+=span*.18;
    const x=i=>pad.l+i/(years.length-1)*pw, y=v=>pad.t+(hi-v)/(hi-lo)*ph;
    ctx.font='11px system-ui,sans-serif'; ctx.textBaseline='middle';
    for(let t=0;t<=4;t++){const v=lo+(hi-lo)*t/4, yy=y(v);ctx.strokeStyle=grid;ctx.beginPath();ctx.moveTo(pad.l,yy);ctx.lineTo(width-pad.r,yy);ctx.stroke();}
    years.forEach((year,i)=>{if(i%2===0||i===years.length-1){ctx.fillStyle=muted;ctx.textAlign='center';ctx.fillText(year,x(i),height-15);}});
    series.forEach(s=>{ctx.strokeStyle=s.color;ctx.lineWidth=2.7;ctx.beginPath();let active=false;s.values.forEach((v,i)=>{if(v==null){active=false;return;}if(!active){ctx.moveTo(x(i),y(v));active=true;}else ctx.lineTo(x(i),y(v));});ctx.stroke();s.values.forEach((v,i)=>{if(v==null)return;ctx.fillStyle=s.color;ctx.beginPath();ctx.arc(x(i),y(v),3,0,Math.PI*2);ctx.fill();});});
  });
  canvas.setAttribute('aria-label', series.map(s=>`${s.label}: ${s.values.map((v,i)=>`${years[i]} ${v==null?'not published':number(v)}`).join(', ')}`).join('; '));
}
export { lineChart, barChart };

export function drawCharts(root) {
  root.querySelectorAll('canvas[data-chart]').forEach(canvas => {
    const key = canvas.dataset.chart;
    if (key === 'exports-imports') return multiLine(canvas, [
      { label: 'Exports (% GDP)', values: WB.indicators.exports_pct_gdp.values, color: teal },
      { label: 'Imports (% GDP)', values: WB.indicators.imports_pct_gdp.values, color: orange },
    ], WB.years);
    if (key.startsWith('compare-')) {
      const metric = key === 'compare-gdp' ? 'gdp_per_capita' : 'population';
      const latest = entry => {
        const raw = entry?.indicators?.[metric] ?? entry?.[metric];
        if (typeof raw === 'number') return raw;
        if (Array.isArray(raw)) return raw.at(-1) ?? null;
        if (raw && Array.isArray(raw.values)) return raw.values.at(-1) ?? null;
        return null;
      };
      const countries = [{ name: 'Indonesia', values: WB.indicators[metric].values[8] }, ...Object.entries(WB.neighbours).map(([name, entry]) => ({ name: entry?.name ?? entry?.country?.name ?? name, values: latest(entry) }))];
      barChart(canvas, { labels: countries.map(c=>c.name), values: countries.map(c=>c.values), format: metric === 'population' ? number : v => `$${number(v)}`, color: blue }); return;
    }
    const indicator = WB.indicators[key]; if (!indicator) return;
    if (key === 'gdp_growth') barChart(canvas, { labels: WB.years, values: indicator.values, format: v => `${number(v)}%` });
    else lineChart(canvas, { years: WB.years, values: indicator.values, label: indicator.name, format: v => number(v), color: key === 'inflation' ? orange : teal });
  });
}
