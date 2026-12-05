const base = import.meta.env.BASE_URL; // e.g. '/honemere-sample/' on GitHub Pages
export const href = (slug) => base + (slug ? `${slug}/` : '');
export const asset = (p) => base + String(p).replace(/^\//, '');
