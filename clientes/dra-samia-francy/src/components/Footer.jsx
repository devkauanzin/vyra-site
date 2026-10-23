import { clinic, contactLink, instagramUrl } from '../config.js';
import Monogram from './Monogram.jsx';
import { WhatsAppIcon } from './Icons.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta">
          <h2>Seu novo sorriso começa com <em>uma conversa.</em></h2>
          <a className="btn btn-light btn-lg" href={contactLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Falar com a Dra. Sâmia
          </a>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <Monogram size={52} />
            <div>
              <strong>{clinic.name}</strong>
              <span>{clinic.role} · {clinic.focus}</span>
            </div>
          </div>
          <nav className="footer-nav" aria-label="Links do rodapé">
            <a href="#sobre">Sobre</a>
            <a href="#tratamentos">Tratamentos</a>
            <a href="#implantes">Implantes</a>
            <a href="#duvidas">Dúvidas</a>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
          </nav>
          <p className="footer-address">{clinic.address}<br />{clinic.city} · {clinic.state}</p>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {clinic.name}. Todos os direitos reservados.</span>
          <span>Responsável técnica: {clinic.name}{clinic.cro ? ` · ${clinic.cro}` : ''}</span>
        </div>
      </div>
    </footer>
  );
}
