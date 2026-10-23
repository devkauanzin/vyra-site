import { clinic, contactLink } from '../config.js';
import { WhatsAppIcon, ImplantIcon, PinIcon } from './Icons.jsx';

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="dot" /> {clinic.focus}</p>
          <h1>
            Seu sorriso,<br />
            <em>reconstruído</em> com<br />
            cuidado e precisão.
          </h1>
          <p className="lead">
            Na Praça Dom Joaquim, no coração de Diamantina, a {clinic.name} transforma vidas por meio da
            reabilitação oral — com planejamento individual e atendimento em todas as especialidades odontológicas.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href={contactLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Agendar pelo WhatsApp
            </a>
            <a className="btn btn-ghost btn-lg" href="#tratamentos">Conhecer tratamentos</a>
          </div>
          <ul className="hero-facts">
            <li><strong>Implantes</strong><span>e reabilitação oral</span></li>
            <li><strong>Todas</strong><span>as especialidades</span></li>
            <li><strong>Centro</strong><span>Histórico de Diamantina</span></li>
          </ul>
        </div>

        <div className="hero-media">
          <div className="hero-arch">
            <img
              src="./img/dra-samia-retrato.jpg"
              srcSet="./img/dra-samia-retrato-600.jpg 600w, ./img/dra-samia-retrato.jpg 1170w"
              sizes="(max-width: 900px) 90vw, 480px"
              alt={`${clinic.name}, cirurgiã-dentista em Diamantina, de jaleco branco no consultório`}
              width="1170"
              height="1178"
              fetchpriority="high"
            />
          </div>
          <div className="float-card float-card-top">
            <span className="float-icon"><ImplantIcon /></span>
            <span><strong>Implantes dentários</strong><small>Devolva função e estética</small></span>
          </div>
          <div className="float-card float-card-bottom">
            <span className="float-icon"><PinIcon /></span>
            <span><strong>{clinic.city} · {clinic.state}</strong><small>{clinic.address}</small></span>
          </div>
          <span className="hero-ring" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
