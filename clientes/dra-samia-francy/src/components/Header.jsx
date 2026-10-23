import { useEffect, useState } from 'react';
import { clinic, contactLink } from '../config.js';
import Monogram from './Monogram.jsx';
import { WhatsAppIcon } from './Icons.jsx';

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#tratamentos', label: 'Tratamentos' },
  { href: '#implantes', label: 'Implantes' },
  { href: '#duvidas', label: 'Dúvidas' },
  { href: '#agendar', label: 'Contato' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a className="brand" href="#inicio" onClick={() => setOpen(false)}>
          <Monogram />
          <span className="brand-text">
            <strong>{clinic.name}</strong>
            <small>Odontologia · {clinic.city}</small>
          </span>
        </a>

        <nav id="menu" className={`nav${open ? ' is-open' : ''}`} aria-label="Navegação principal">
          {links.map(link => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
          ))}
          <a className="btn btn-primary nav-cta" href={contactLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Agendar avaliação
          </a>
        </nav>

        <button
          className={`menu-toggle${open ? ' is-open' : ''}`}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen(v => !v)}
        >
          <span /><span />
        </button>
      </div>
    </header>
  );
}
