import { useState } from 'react';

const links = [
  { id: 'hero', label: 'Beranda' },
  { id: 'letter-section', label: 'Surat' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'guestbook', label: 'Kesan' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setOpen(false);
  };

  return (
    <nav className="navbar">
      <button className="navbar-brand" onClick={() => scrollTo('hero')} type="button">
        🤍 Untuk Vira
      </button>

      <button
        className="navbar-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-label="Buka menu"
        aria-expanded={open}
        type="button"
      >
        <span />
        <span />
        <span />
      </button>

      <div className={`navbar-links${open ? ' open' : ''}`}>
        {links.map((l) => (
          <button key={l.id} onClick={() => scrollTo(l.id)} type="button">
            {l.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
