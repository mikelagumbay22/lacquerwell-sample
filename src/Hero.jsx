import React, { useEffect, useRef, useState } from 'react';
import { asset } from './util.js';

// Scroll-scrubbed hero: frames extracted from the 8s one-take video are drawn to a canvas.
// Desktop uses the 16:9 set; portrait phones use the 9:16 set.
export default function Hero({ hero }) {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const portrait = window.matchMedia('(max-aspect-ratio: 4/5)').matches;
    const set = portrait ? hero.mobile : hero.desktop;
    const imgs = [];
    let loaded = 0;
    let raf = 0;
    let current = -1;
    const ctx = canvas.current.getContext('2d');

    const draw = (i) => {
      const img = imgs[i];
      if (!img || !img.complete || !img.naturalWidth) return;
      const c = canvas.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth * dpr, h = c.clientHeight * dpr;
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      current = i;
    };

    for (let i = 1; i <= set.count; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = asset(`${set.dir}/${String(i).padStart(3, '0')}.webp`);
      img.onload = () => {
        loaded++;
        if (i === 1) { draw(0); setReady(true); }
      };
      imgs.push(img);
    }

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrap.current;
        const total = el.offsetHeight - window.innerHeight;
        const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
        setProgress(p);
        let i = Math.round(p * (set.count - 1));
        // fall back to nearest loaded frame
        while (i > 0 && !(imgs[i] && imgs[i].complete)) i--;
        if (i !== current) draw(i);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { current = -1; onScroll(); });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [hero]);

  const beats = hero.beats;
  const opacityFor = (b) => {
    const fade = 0.06;
    if (progress < b.from - fade || progress > b.to + fade) return 0;
    if (progress < b.from) return (progress - (b.from - fade)) / fade;
    if (progress > b.to) return 1 - (progress - b.to) / fade;
    return 1;
  };

  return (
    <section className="hero" ref={wrap} style={{ height: hero.scrollHeight || '420vh' }}>
      <div className="hero-sticky">
        <img className="hero-poster" src={asset(hero.poster)} alt="" style={{ opacity: ready ? 0 : 1 }} />
        <canvas ref={canvas} className="hero-canvas" aria-hidden="true" />
        <div className="hero-shade" />
        {beats.map((b, i) => (
          <div key={i} className={`beat beat-${b.pos || 'center'}`} style={{ opacity: opacityFor(b), transform: `translateY(${(1 - opacityFor(b)) * 24}px)` }}>
            {b.kicker && <p className="kicker">{b.kicker}</p>}
            <h1 className="headline">{b.text}</h1>
            {b.sub && <p className="sub">{b.sub}</p>}
          </div>
        ))}
        <div className="scroll-hint" style={{ opacity: progress < 0.03 ? 1 : 0 }}>Scroll</div>
      </div>
    </section>
  );
}
