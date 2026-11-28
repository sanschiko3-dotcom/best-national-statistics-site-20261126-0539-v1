import { WB } from './data.js';
import { overview, economy, people, compare, explore, sources } from './views.js';
import { drawCharts } from './charts.js';

const app = document.getElementById('app');
const pages = {
  '/': { title: 'Overview', view: () => overview() },
  '/economy': { title: 'Economy', view: () => economy() },
  '/people': { title: 'People & Society', view: () => people() },
  '/compare': { title: 'Compare ASEAN', view: () => compare() },
  '/explore': { title: 'Indicator Explorer', view: params => explore(params.get('q') ?? '', params.get('indicator') ?? '') },
  '/sources': { title: 'Sources & Methods', view: () => sources() },
};
function route() {
  const raw = location.hash.slice(1) || '/';
  const [path, query = ''] = raw.split('?');
  return { path: pages[path] ? path : '/', params: new URLSearchParams(query) };
}
function render({ scroll = true } = {}) {
  window.__shotReady = false;
  const { path, params } = route();
  const page = pages[path];
  document.title = `${page.title} | Nusantara Stats`;
  app.innerHTML = page.view(params);
  document.querySelectorAll('nav a').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${path}`));
  drawCharts(app);
  window.__shotReady = true;
  if (scroll) window.scrollTo(0, 0);
}
function updateQuery(q, indicator = '') {
  const params = new URLSearchParams(); if (q) params.set('q', q); if (indicator) params.set('indicator', indicator);
  const suffix = params.toString(); const next = `#/explore${suffix ? `?${suffix}` : ''}`;
  if (location.hash !== next) history.replaceState(null, '', next);
}
app.addEventListener('input', event => {
  if (event.target.id !== 'indicator-search') return;
  const query = event.target.value;
  updateQuery(query);
  render({ scroll: false });
  const input = app.querySelector('#indicator-search'); input?.focus(); input?.setSelectionRange(query.length, query.length);
});
app.addEventListener('click', event => {
  const option = event.target.closest('.indicator-option');
  if (option) {
    const href = option.getAttribute('href'); location.hash = href.slice(1); return;
  }
  const button = event.target.closest('#download-csv');
  if (button) {
    const key = button.dataset.indicator, item = WB.indicators[key]; if (!item) return;
    const rows = [['year', 'value', 'indicator_code', 'indicator_name'], ...WB.years.map((year, i) => [year, item.values[i] ?? '', item.code, item.name])];
    const csv = rows.map(row => row.map(cell => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' }), url = URL.createObjectURL(blob), anchor = document.createElement('a');
    anchor.href = url; anchor.download = `${key}-indonesia-2015-2024.csv`; anchor.click(); URL.revokeObjectURL(url);
  }
});
window.addEventListener('hashchange', () => render());
window.addEventListener('keydown', event => { if (event.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { const input=app.querySelector('#indicator-search'); if(input){event.preventDefault();input.focus();} } });
render();
