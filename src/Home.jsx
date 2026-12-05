import React from 'react';
import Hero from './Hero.jsx';
import Reveal from './Reveal.jsx';
import { href } from './util.js';

export default function Home({ site }) {
  const h = site.home;
  return (
    <>
      <Hero hero={site.hero} />
      <section className="intro wrap">
        <Reveal as="p" className="kicker">{h.intro.kicker}</Reveal>
        <Reveal as="h2" className="display">{h.intro.title}</Reveal>
        <Reveal as="p" className="lede">{h.intro.body}</Reveal>
      </section>
      <section className="cards wrap">
        {h.cards.map((c) => (
          <Reveal key={c.title} className="card">
            {c.meta && <p className="meta">{c.meta}</p>}
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </Reveal>
        ))}
      </section>
      {h.quote && (
        <section className="quote wrap">
          <Reveal as="blockquote" className="display">{h.quote.text}</Reveal>
          <Reveal as="p" className="muted">{h.quote.by}</Reveal>
        </section>
      )}
      <section className="cta-band wrap">
        <Reveal as="h2" className="display">{h.cta.title}</Reveal>
        <Reveal as="p" className="lede">{h.cta.body}</Reveal>
        <Reveal><a className="button" href={href(site.cta.slug)}>{site.cta.label}</a></Reveal>
      </section>
    </>
  );
}
