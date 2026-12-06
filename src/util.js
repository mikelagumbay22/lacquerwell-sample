const base = import.meta.env.BASE_URL; // e.g. '/honemere-sample/' on GitHub Pages
export const href = (slug) => base + (slug ? `${String(slug).replace(/^\/|\/$/g, '')}/` : '');
export const asset = (p) => (/^https?:/.test(p) ? p : base + String(p).replace(/^\//, ''));
export const img = (name) => asset(`img/${name}.webp`);
export const money = (n) => '$' + Number(n).toLocaleString('en-CA');
let toastTimer;
export function toast(msg) {
  let el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 4200);
}
