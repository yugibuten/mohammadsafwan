'use client';

import { useEffect, useState } from 'react';

const links = [
  { label: 'Home', id: 'home' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Stack', id: 'stack' },
];

export default function Navigation() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    function syncHash() {
      const id = window.location.hash.slice(1);
      setActive(links.some((link) => link.id === id) ? id : 'home');
    }
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  return (
    <nav className="site-nav" aria-label="Main navigation">
      {links.map(({ label, id }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setActive(id)}>
          {label}
        </a>
      ))}
    </nav>
  );
}
