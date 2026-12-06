import React from 'react';
import { createRoot } from 'react-dom/client';
import site from './site.json';
import Shell from './Shell.jsx';
import Home from './Home.jsx';
import Page from './Page.jsx';
import Listing from './Listing.jsx';
import './styles.css';

const root = document.getElementById('root');
const slug = root.dataset.page || '';
const r = document.documentElement.style;
Object.entries(site.colors).forEach(([k, v]) => r.setProperty(`--${k}`, v));
r.setProperty('--serif', site.fonts.serif);
r.setProperty('--sans', site.fonts.sans);

let view;
let current = slug;
if (slug.startsWith('listing:')) {
  const l = (site.listings || []).find((x) => x.slug === slug.slice(8));
  current = site.listingsPage || '';
  document.title = `${l.title} · ${site.name}`;
  view = <Listing site={site} listing={l} />;
} else if (slug) {
  const page = site.pages.find((p) => p.slug === slug);
  document.title = `${page.label} · ${site.name}`;
  view = <Page site={site} page={page} />;
} else {
  document.title = `${site.name} · ${site.tagline}`;
  view = <Home site={site} />;
}

const onS = () => document.body.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onS, { passive: true }); onS();

createRoot(root).render(<Shell site={site} current={current}>{view}</Shell>);
