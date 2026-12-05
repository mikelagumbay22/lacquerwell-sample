import React, { useState } from 'react';
import { href } from './util.js';

export default function Shell({ site, current, children }) {
  const [open, setOpen] = useState(false);
  const nav = site.pages.filter((p) => p.slug);
  return (
    <>
      <header className="nav">
        <a className="brand" href={href('')}>{site.name}</a>
        <button className="menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav className={open ? 'links open' : 'links'}>
          {nav.map((p) => (
            <a key={p.slug} href={href(p.slug)} className={p.slug === current ? 'active' : ''}>{p.label}</a>
          ))}
          <a className="cta" href={href(site.cta.slug)}>{site.cta.label}</a>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="foot">
        <div className="foot-grid">
          <div>
            <div className="brand big">{site.name}</div>
            <p className="muted">{site.footer.line}</p>
          </div>
          <div>
            <h4>Find us</h4>
            {site.footer.address.map((l) => <p key={l} className="muted">{l}</p>)}
          </div>
          <div>
            <h4>Hours</h4>
            {site.footer.hours.map((l) => <p key={l} className="muted">{l}</p>)}
          </div>
          <div>
            <h4>Pages</h4>
            {nav.map((p) => <p key={p.slug}><a href={href(p.slug)}>{p.label}</a></p>)}
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 {site.name}. A made-up business for a design sample.</span>
          <span className="sample">Sample design by <a href="https://northpage.ca" rel="noopener">Northpage</a></span>
        </div>
      </footer>
    </>
  );
}
