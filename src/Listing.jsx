import React, { useState } from 'react';
import Reveal from './Reveal.jsx';
import { SampleForm, ListingCard } from './Sections.jsx';
import { href, img, money } from './util.js';

export default function Listing({ site, listing: l }) {
  const [i, setI] = useState(0);
  const agent = site.agents.find((a) => a.name === l.agent) || site.agents[0];
  const others = site.listings.filter((x) => x.slug !== l.slug && x.status !== 'Sold').slice(0, 3);
  const facts = [['Price', money(l.price)], ['Bedrooms', l.beds], ['Bathrooms', l.baths], ['Interior', `${l.sqft.toLocaleString('en-CA')} sq ft`], ['Lot', l.lot], ['Built', l.built], ['Parking', l.parking], ['Taxes (sample)', l.taxes]];
  return (
    <>
      <section className="ld-top wrap">
        <p className="crumbs"><a href={href('')}>Home</a> / <a href={href(site.listingsPage)}>Residences</a> / {l.title}</p>
        <div className="ld-head">
          <div><p className="kicker">{l.area} · {l.status || 'For sale'}</p><h1 className="display left">{l.title}</h1><p className="muted">{l.address}</p></div>
          <div className="ld-price"><span>{money(l.price)}</span><span className="muted small">{l.beds} bed · {l.baths} bath · {l.sqft.toLocaleString('en-CA')} sq ft</span></div>
        </div>
        <div className="ld-gallery">
          <div className="ld-main"><img src={img(l.images[i])} alt={`${l.title}, photo ${i + 1} of ${l.images.length}`} />
            <button className="ld-nav prev" aria-label="Previous photo" onClick={() => setI((i - 1 + l.images.length) % l.images.length)}>‹</button>
            <button className="ld-nav next" aria-label="Next photo" onClick={() => setI((i + 1) % l.images.length)}>›</button>
            <span className="ld-count">{i + 1} / {l.images.length}</span>
          </div>
          <div className="ld-thumbs">{l.images.map((m, k) => <button key={m + k} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Show photo ${k + 1}`}><img src={img(m)} alt="" loading="lazy" /></button>)}</div>
        </div>
      </section>
      <section className="wrap ld-body">
        <div className="ld-main-col">
          <Reveal><h2 className="display left sm">{l.headline}</h2>{l.description.map((p, k) => <p key={k} className="body">{p}</p>)}</Reveal>
          <Reveal><h3 className="ld-h">At a glance</h3><dl className="ld-facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></Reveal>
          <Reveal><h3 className="ld-h">Features we love</h3><ul className="ticks two">{l.features.map((f) => <li key={f}>{f}</li>)}</ul></Reveal>
          <Reveal><h3 className="ld-h">Rooms</h3><table className="rooms"><tbody>{l.rooms.map(([r, d]) => <tr key={r}><td>{r}</td><td>{d}</td></tr>)}</tbody></table></Reveal>
          <p className="muted small">This home, its address, price and details are fictional, for a design sample. Photos are stock images.</p>
        </div>
        <aside className="ld-side">
          <div className="agent-card">
            <img src={img(agent.image)} alt={`${agent.name} (stock photo)`} loading="lazy" />
            <div><p className="meta">Listing agent</p><h3>{agent.name}</h3><p className="muted small">{agent.phone}<br />{agent.email}</p></div>
          </div>
          <div className="form-card"><h3>Book a private showing</h3>
            <SampleForm form={{ submit: 'Request a showing', fields: [
              { name: 'name', label: 'Your name', required: true, full: true },
              { name: 'email', label: 'Email', type: 'email', required: true, full: true },
              { name: 'phone', label: 'Phone', type: 'tel', full: true },
              { name: 'when', label: 'Preferred time', type: 'select', options: ['Weekday morning', 'Weekday evening', 'Saturday', 'Sunday'], full: true },
              { name: 'msg', label: 'Anything we should know?', type: 'textarea', rows: 3, full: true, placeholder: `I'd like to see ${l.title}.` } ] }} />
          </div>
        </aside>
      </section>
      <section className="sec wrap"><div className="sec-head"><p className="kicker">Keep looking</p><h2 className="display">More residences</h2></div>
        <div className="lgrid">{others.map((o) => <ListingCard key={o.slug} l={o} />)}</div>
      </section>
    </>
  );
}
