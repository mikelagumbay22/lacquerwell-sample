import React from 'react';
import Hero from './Hero.jsx';
import Sections from './Sections.jsx';
export default function Home({ site }) {
  return (<><Hero hero={site.hero} /><Sections site={site} sections={site.home.sections} /></>);
}
