import React, { useState, useRef, useEffect } from 'react';
import Reveal from './Reveal.jsx';
import { href, img, money, toast } from './util.js';

const Img = ({ name, alt = '', className = '', eager }) => (
  <img className={className} src={img(name)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
);
const Head = ({ s, center }) => (s.kicker || s.title || s.body) ? (
  <div className={center === false ? 'sec-head left' : 'sec-head'}>
    {s.kicker && <Reveal as="p" className="kicker">{s.kicker}</Reveal>}
    {s.title && <Reveal as="h2" className="display">{s.title}</Reveal>}
    {s.body && <Reveal as="p" className="lede">{s.body}</Reveal>}
  </div>
) : null;
const Btn = ({ c, ghost }) => c ? <a className={ghost ? 'button ghost' : 'button'} href={href(c.slug)}>{c.label}</a> : null;

function PageHero({ s }) {
  return (
    <section className={s.image ? 'page-hero has-img' : 'page-hero'}>
      {s.image && <Img name={s.image} className="ph-img" eager />}
      <div className="ph-shade" />
      <div className="ph-copy wrap">
        {s.kicker && <p className="kicker">{s.kicker}</p>}
        <h1 className="headline sm">{s.title}</h1>
        {s.body && <p className="sub">{s.body}</p>}
      </div>
    </section>
  );
}
const Intro = ({ s }) => <section className="intro wrap"><Head s={s} />{s.cta && <Reveal><Btn c={s.cta} /></Reveal>}</section>;

function Split({ s }) {
  return (
    <section className={`split wrap ${s.reverse ? 'rev' : ''}`}>
      <Reveal className="split-img"><Img name={s.image} alt={s.alt || ''} /></Reveal>
      <Reveal className="split-copy">
        {s.kicker && <p className="kicker">{s.kicker}</p>}
        <h2 className="display left">{s.title}</h2>
        {(Array.isArray(s.body) ? s.body : [s.body]).filter(Boolean).map((p, i) => <p key={i} className="body">{p}</p>)}
        {s.bullets && <ul className="ticks">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
        {s.cta && <Btn c={s.cta} />}
      </Reveal>
    </section>
  );
}
function Cards({ s }) {
  return (
    <section className="sec wrap"><Head s={s} />
      <div className={`cards c${s.cols || 3}`}>
        {s.items.map((c) => (
          <Reveal key={c.title} className={c.image ? 'card has-img' : 'card'}>
            {c.image && <Img name={c.image} className="card-img" />}
            {c.meta && <p className="meta">{c.meta}</p>}
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            {c.link && <a className="more" href={href(c.link.slug)}>{c.link.label} →</a>}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
function Menu({ s }) {
  return (
    <section className="sec wrap"><Head s={s} />
      <div className="menu">
        {s.groups.map((g) => (
          <Reveal key={g.name} className="menu-group">
            <h3>{g.name}</h3>{g.note && <p className="muted small">{g.note}</p>}
            {g.items.map((it) => (
              <div className="menu-row" key={it.name}>
                <div className="mr-top"><span className="mr-name">{it.name}</span><span className="mr-dots" /><span className="mr-price">{it.price}</span></div>
                <div className="mr-sub"><span>{it.desc}</span>{it.time && <span className="mr-time">{it.time}</span>}</div>
              </div>
            ))}
          </Reveal>
        ))}
      </div>
      {s.note && <p className="muted small center">{s.note}</p>}
    </section>
  );
}
function Tiers({ s }) {
  return (
    <section className="sec wrap"><Head s={s} />
      <div className={`tiers t${s.items.length}`}>
        {s.items.map((t) => (
          <Reveal key={t.name} className={t.featured ? 'tier featured' : 'tier'}>
            {t.featured && <span className="badge">{t.featured}</span>}
            {t.image && <Img name={t.image} className="tier-img" />}
            <p className="meta">{t.meta}</p>
            <h3>{t.name}</h3>
            <p className="price">{t.price}<span>{t.unit}</span></p>
            <p className="muted">{t.body}</p>
            <ul className="ticks">{t.features.map((f) => <li key={f}>{f}</li>)}</ul>
            {s.cta && <Btn c={s.cta} ghost={!t.featured} />}
          </Reveal>
        ))}
      </div>
      {s.note && <p className="muted small center">{s.note}</p>}
    </section>
  );
}
function Team({ s }) {
  return (
    <section className="sec wrap"><Head s={s} />
      <div className={`team c${s.cols || s.people.length}`}>
        {s.people.map((p) => (
          <Reveal key={p.name} className="person">
            <Img name={p.image} alt={`Portrait of ${p.name} (stock photo)`} className="person-img" />
            <h3>{p.name}</h3>
            <p className="meta">{p.role}</p>
            <p className="muted">{p.bio}</p>
            {p.tags && <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>}
            {p.contact && <p className="small muted">{p.contact}</p>}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
function Gallery({ s }) {
  const [open, setOpen] = useState(-1);
  useEffect(() => {
    const k = (e) => { if (open < 0) return; if (e.key === 'Escape') setOpen(-1); if (e.key === 'ArrowRight') setOpen((open + 1) % s.images.length); if (e.key === 'ArrowLeft') setOpen((open - 1 + s.images.length) % s.images.length); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [open]);
  return (
    <section className="sec wrap"><Head s={s} />
      <div className="gallery">
        {s.images.map((g, i) => (
          <Reveal key={g.src + i} className={`g-item ${g.wide ? 'wide' : ''} ${g.tall ? 'tall' : ''}`}>
            <button onClick={() => setOpen(i)} aria-label={`Open photo: ${g.caption || ''}`}><Img name={g.src} alt={g.caption || ''} /></button>
            {g.caption && <span className="g-cap">{g.caption}</span>}
          </Reveal>
        ))}
      </div>
      {open >= 0 && (
        <div className="lightbox" onClick={() => setOpen(-1)} role="dialog" aria-modal="true">
          <img src={img(s.images[open].src)} alt={s.images[open].caption || ''} />
          {s.images[open].caption && <p>{s.images[open].caption}</p>}
          <button className="lb-close" aria-label="Close">×</button>
        </div>
      )}
    </section>
  );
}
function BeforeAfter({ s }) {
  return (
    <section className="sec wrap"><Head s={s} />
      <div className="ba-grid">{s.items.map((it) => <BA key={it.src} it={it} />)}</div>
      {s.note && <p className="muted small center">{s.note}</p>}
    </section>
  );
}
function BA({ it }) {
  const [v, setV] = useState(50);
  return (
    <Reveal className="ba">
      <div className="ba-frame">
        <Img name={it.src} alt={`${it.caption} after`} />
        <div className="ba-before" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}><Img name={it.src} alt="" /></div>
        <div className="ba-line" style={{ left: `${v}%` }}><span>⇆</span></div>
        <span className="ba-tag l">Before</span><span className="ba-tag r">After</span>
        <input type="range" min="0" max="100" value={v} onChange={(e) => setV(+e.target.value)} aria-label={`Before and after slider: ${it.caption}`} />
      </div>
      <h3>{it.caption}</h3>
      <p className="muted">{it.body}</p>
    </Reveal>
  );
}
function Steps({ s }) {
  return (
    <section className="sec wrap"><Head s={s} />
      <ol className="steps">
        {s.items.map((st, i) => (
          <Reveal as="li" key={st.title} className="step">
            <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
            <div><h3>{st.title}</h3>{st.time && <p className="meta">{st.time}</p>}<p className="muted">{st.body}</p></div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
const Stars = ({ n = 5 }) => <span className="stars" aria-label={`${n} out of 5`}>{'★'.repeat(n)}{'☆'.repeat(5 - n)}</span>;
function Reviews({ s }) {
  return (
    <section className="sec wrap"><Head s={s} />
      {s.summary && <Reveal className="rev-summary"><span className="rev-score">{s.summary.score}</span><Stars n={5} /><span className="muted">{s.summary.text}</span></Reveal>}
      <div className="reviews">
        {s.items.map((r) => (
          <Reveal key={r.name + r.text.slice(0, 10)} className="review">
            <Stars n={r.stars || 5} />
            <p>“{r.text}”</p>
            <p className="small"><strong>{r.name}</strong> <span className="muted">· {r.meta}</span></p>
          </Reveal>
        ))}
      </div>
      <p className="muted small center">Sample reviews written for this design. They are not from real customers.</p>
    </section>
  );
}
function Faq({ s }) {
  return (
    <section className="sec wrap narrow"><Head s={s} />
      <div className="faq">
        {s.items.map((f, i) => (
          <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
      </div>
    </section>
  );
}
function MapBox({ label, sub }) {
  return (
    <div className="mapbox" role="img" aria-label={`Map placeholder for ${label}`}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g stroke="currentColor" strokeOpacity=".16" fill="none">
          <path d="M-10 70 L410 40" strokeWidth="10" /><path d="M-10 190 L410 170" strokeWidth="6" />
          <path d="M120 -10 L150 270" strokeWidth="8" /><path d="M290 -10 L270 270" strokeWidth="5" />
          <path d="M-10 130 Q200 110 410 125" strokeWidth="3" /><path d="M60 -10 L40 270" strokeWidth="3" /><path d="M210 -10 L215 270" strokeWidth="3" />
        </g>
        <path d="M0 230 Q120 205 220 238 T400 226 L400 260 L0 260Z" fill="currentColor" fillOpacity=".08" />
      </svg>
      <div className="pin"><span /></div>
      <div className="map-label"><strong>{label}</strong><span>{sub || 'Map preview · sample location'}</span></div>
    </div>
  );
}
function Visit({ s }) {
  return (
    <section className="sec wrap"><Head s={s} />
      <div className="visit">
        <Reveal className="visit-map"><MapBox label={s.mapLabel} sub={s.mapSub} /></Reveal>
        <Reveal className="visit-info">
          <h3>Address</h3>{s.address.map((a) => <p key={a} className="muted">{a}</p>)}
          <h3>Hours</h3>
          <table className="hours"><tbody>{s.hours.map(([d, t]) => <tr key={d}><td>{d}</td><td>{t}</td></tr>)}</tbody></table>
          {s.contact && <><h3>Contact</h3>{s.contact.map((c) => <p key={c} className="muted">{c}</p>)}</>}
          {s.notes && <><h3>Getting here</h3>{s.notes.map((c) => <p key={c} className="muted">{c}</p>)}</>}
        </Reveal>
      </div>
    </section>
  );
}
function Field({ f }) {
  const id = 'f-' + f.name;
  const common = { id, name: f.name, required: f.required, placeholder: f.placeholder || '' };
  let input;
  if (f.type === 'select') input = <select {...common} defaultValue=""><option value="" disabled>{f.placeholder || 'Choose one'}</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>;
  else if (f.type === 'textarea') input = <textarea rows={f.rows || 4} {...common} />;
  else if (f.type === 'chips') input = <div className="chips">{f.options.map((o) => <label key={o}><input type="checkbox" name={f.name} value={o} /> <span>{o}</span></label>)}</div>;
  else input = <input type={f.type || 'text'} {...common} />;
  return <div className={f.full ? 'field full' : 'field'}><label htmlFor={id}>{f.label}{f.required && <em> *</em>}</label>{input}</div>;
}
export function SampleForm({ form }) {
  const ref = useRef(null);
  const onSubmit = (e) => {
    e.preventDefault();
    toast(form.toast || 'This is a sample site, so nothing was sent. On a real site, this is where your request would go through.');
    ref.current.reset();
  };
  return (
    <form ref={ref} className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="fields">{form.fields.map((f) => <Field key={f.name} f={f} />)}</div>
      <button type="submit" className="button">{form.submit}</button>
      <p className="muted small">Sample form. Nothing you type here is sent or stored.</p>
    </form>
  );
}
function FormSec({ s }) {
  return (
    <section className="sec wrap form-sec" id={s.id}>
      <div className="form-grid">
        <div className="form-side">
          {s.kicker && <p className="kicker">{s.kicker}</p>}
          <h2 className="display left">{s.title}</h2>
          {s.body && <p className="body">{s.body}</p>}
          {s.side && <ul className="ticks">{s.side.map((b) => <li key={b}>{b}</li>)}</ul>}
          {s.image && <Img name={s.image} className="form-img" />}
        </div>
        <Reveal className="form-card"><SampleForm form={s} /></Reveal>
      </div>
    </section>
  );
}
function GiftCards({ s }) {
  return (
    <section className="sec wrap"><Head s={s} />
      <div className="gifts">
        {s.items.map((g) => (
          <Reveal key={g.amount} className="gift">
            <div className="gift-card"><span className="gc-brand">{s.brand}</span><span className="gc-amt">{g.amount}</span><span className="gc-note">Gift card</span></div>
            <h3>{g.title}</h3><p className="muted">{g.body}</p>
            <button className="button ghost" onClick={() => toast('This is a sample site, so there is no real checkout. On a real site, this would open a secure payment page.')}>Buy this card</button>
          </Reveal>
        ))}
      </div>
      {s.note && <p className="muted small center">{s.note}</p>}
    </section>
  );
}
function Stats({ s }) {
  return (
    <section className="sec wrap"><Head s={s} />
      <div className="stats">
        {s.items.map((it) => (
          <Reveal key={it.label} className="stat"><span className="stat-v">{it.value}</span><span className="stat-l">{it.label}</span>{it.note && <span className="muted small">{it.note}</span>}</Reveal>
        ))}
      </div>
      <p className="muted small center fict">{s.disclaimer || 'Fictional figures for a design sample. Not real market data.'}</p>
    </section>
  );
}
export function ListingCard({ l }) {
  return (
    <Reveal className="lcard">
      <a href={href(`residences/${l.slug}`)}>
        <div className="lc-img"><Img name={l.images[0]} alt={l.title} />{l.status && <span className="lc-status">{l.status}</span>}</div>
        <div className="lc-body">
          <p className="meta">{l.area}</p>
          <h3>{l.title}</h3>
          <p className="lc-price">{money(l.price)}</p>
          <p className="lc-facts">{l.beds} bed · {l.baths} bath · {l.sqft.toLocaleString('en-CA')} sq ft</p>
        </div>
      </a>
    </Reveal>
  );
}
function Listings({ s, site }) {
  const all = site.listings.filter((l) => (s.status ? l.status === s.status : l.status !== 'Sold'));
  const areas = ['All', ...new Set(all.map((l) => l.area))];
  const [area, setArea] = useState('All');
  const shown = (s.limit ? all.slice(0, s.limit) : all).filter((l) => area === 'All' || l.area === area);
  return (
    <section className="sec wrap"><Head s={s} />
      {s.filter && <div className="filters">{areas.map((a) => <button key={a} className={a === area ? 'on' : ''} onClick={() => setArea(a)}>{a}</button>)}</div>}
      <div className="lgrid">{shown.map((l) => <ListingCard key={l.slug} l={l} />)}</div>
      {s.cta && <div className="center"><Btn c={s.cta} ghost /></div>}
    </section>
  );
}
function Sold({ s }) {
  return (
    <section className="sec wrap"><Head s={s} />
      <div className="sold">
        {s.items.map((it) => (
          <Reveal key={it.title} className="sold-item">
            <Img name={it.image} alt={it.title} />
            <div><p className="meta">{it.area} · {it.when}</p><h3>{it.title}</h3><p className="lc-price">Sold {it.price}</p><p className="muted small">{it.detail}</p></div>
          </Reveal>
        ))}
      </div>
      <p className="muted small center">Fictional sales for a design sample.</p>
    </section>
  );
}
function Areas({ s }) {
  return (
    <section className="sec wrap"><Head s={s} />
      <div className="areas">
        {s.items.map((a, i) => (
          <Reveal key={a.name} className={`area ${i % 2 ? 'rev' : ''}`} id={a.id}>
            <Img name={a.image} alt={a.name} />
            <div className="area-copy">
              <p className="meta">{a.kicker}</p><h3 className="display left">{a.name}</h3>
              <p className="body">{a.body}</p>
              <dl className="area-facts">{a.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              {a.love && <p className="small muted"><strong>Locals love:</strong> {a.love}</p>}
            </div>
          </Reveal>
        ))}
      </div>
      <p className="muted small center">Price figures are fictional, for a design sample.</p>
    </section>
  );
}
const Quote = ({ s }) => (
  <section className="quote wrap"><Reveal as="blockquote" className="display">{s.text}</Reveal><Reveal as="p" className="muted">{s.by}</Reveal></section>
);
const CtaBand = ({ s, site }) => (
  <section className={s.image ? 'cta-band img' : 'cta-band'}>
    {s.image && <Img name={s.image} className="cb-img" />}<div className="cb-shade" />
    <div className="wrap cb-copy">
      <Reveal as="h2" className="display">{s.title}</Reveal>
      {s.body && <Reveal as="p" className="lede">{s.body}</Reveal>}
      <Reveal><Btn c={s.cta || site.cta} />{s.cta2 && <> <Btn c={s.cta2} ghost /></>}</Reveal>
    </div>
  </section>
);
function Strip({ s }) {
  return <section className="strip">{s.items.map((t) => <span key={t}>{t}</span>)}</section>;
}
function Columns({ s }) {
  return (
    <section className="sec wrap"><Head s={s} />
      <div className={`cols c${s.items.length}`}>
        {s.items.map((c) => (
          <Reveal key={c.title} className="col">
            {c.image && <Img name={c.image} className="card-img" />}
            <h3>{c.title}</h3>{c.body && <p className="muted">{c.body}</p>}
            {c.list && <ul className="ticks">{c.list.map((b) => <li key={b}>{b}</li>)}</ul>}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const MAP = { pageHero: PageHero, intro: Intro, split: Split, cards: Cards, menu: Menu, tiers: Tiers, team: Team, gallery: Gallery,
  beforeAfter: BeforeAfter, steps: Steps, reviews: Reviews, faq: Faq, visit: Visit, form: FormSec, giftcards: GiftCards, stats: Stats,
  listings: Listings, sold: Sold, areas: Areas, quote: Quote, ctaBand: CtaBand, strip: Strip, columns: Columns };

export default function Sections({ site, sections }) {
  return sections.map((s, i) => {
    const C = MAP[s.type];
    if (!C) throw new Error('Unknown section ' + s.type);
    return <C key={i} s={s} site={site} />;
  });
}
