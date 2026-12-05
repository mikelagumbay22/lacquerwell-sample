import React from 'react';
import { createRoot } from 'react-dom/client';
import site from './site.json';
import Shell from './Shell.jsx';
import Home from './Home.jsx';
import Stub from './Stub.jsx';
import './styles.css';

const root = document.getElementById('root');
const slug = root.dataset.page || '';
const page = site.pages.find((p) => p.slug === slug) || site.pages[0];
const r = document.documentElement.style;
Object.entries(site.colors).forEach(([k, v]) => r.setProperty(`--${k}`, v));
r.setProperty('--serif', site.fonts.serif);
r.setProperty('--sans', site.fonts.sans);
document.title = slug ? `${page.label} · ${site.name}` : `${site.name} · ${site.tagline}`;

createRoot(root).render(
  <Shell site={site} current={slug}>
    {slug ? <Stub site={site} page={page} /> : <Home site={site} />}
  </Shell>
);
