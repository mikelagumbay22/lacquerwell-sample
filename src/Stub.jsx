import React from 'react';
import { href } from './util.js';
export default function Stub({ site, page }) {
  return (
    <section className="stub wrap">
      <p className="kicker">{site.name}</p>
      <h1 className="display">{page.label}</h1>
      <p className="lede">{page.blurb}</p>
      <p className="muted">This page is a placeholder in the draft. The full page comes after the home page is approved.</p>
      <a className="button ghost" href={href('')}>Back to home</a>
    </section>
  );
}
