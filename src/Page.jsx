import React from 'react';
import Sections from './Sections.jsx';
export default function Page({ site, page }) {
  return <Sections site={site} sections={page.sections} />;
}
